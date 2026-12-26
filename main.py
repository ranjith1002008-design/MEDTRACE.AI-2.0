"""MedTrace AI backend: auth, patients, records, documents (OCR), sharing, AI proxy."""
import hashlib, hmac, io, os, re, secrets, sqlite3, time, uuid
from contextlib import contextmanager
from pathlib import Path
import httpx
from fastapi import Depends, FastAPI, File, Header, HTTPException, UploadFile
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

DATA = Path(os.getenv("DATA_DIR", "data")); (DATA / "uploads").mkdir(parents=True, exist_ok=True)
FRONT = Path(__file__).resolve().parent.parent / "frontend"
SCHEMA = """
create table if not exists users(id integer primary key, email text unique, pw text, role text);
create table if not exists sessions(token text primary key, user_id int, expires real);
create table if not exists patients(id integer primary key, owner int, name text, age int, blood text, allergy text, cond text, meds text, contact text, photo text);
create table if not exists records(id integer primary key, patient_id int, date text, title text, detail text, source text, verified_by text, file text);
create table if not exists shares(patient_id int, doctor int, primary key(patient_id, doctor));
create table if not exists audit(at real, user_id int, action text, target int);
"""

@contextmanager
def db():
    c = sqlite3.connect(DATA / "medtrace.db"); c.row_factory = sqlite3.Row
    try:
        yield c; c.commit()
    finally:
        c.close()

def hash_pw(pw, salt=None):
    salt = salt or secrets.token_bytes(16)
    return salt.hex() + ":" + hashlib.scrypt(pw.encode(), salt=salt, n=2**14, r=8, p=1).hex()

def check_pw(pw, stored):
    return hmac.compare_digest(hash_pw(pw, bytes.fromhex(stored.split(":")[0])), stored)

with db() as c:
    c.executescript(SCHEMA)
    if os.getenv("SEED_DEMO", "1") == "1" and not c.execute("select 1 from users").fetchone():
        for email, role in [("demo@medtrace.test", "patient"), ("doctor@medtrace.test", "doctor")]:
            c.execute("insert into users(email,pw,role) values(?,?,?)", (email, hash_pw("Demo@1234"), role))
        pid = c.execute("insert into patients(owner,name,age,blood,allergy,cond,meds,contact,photo) values(1,'Meena (sample)',42,'B+','Penicillin','Type 2 diabetes','Metformin 500 mg','Sample contact','')").lastrowid
        for d, t, x in [("2026-03-12", "Blood test", "HbA1c 7.4% (sample)"), ("2026-06-02", "Prescription", "Metformin 500 mg (sample)"), ("2026-09-18", "Visit", "Diabetes review (sample)")]:
            c.execute("insert into records(patient_id,date,title,detail,source) values(?,?,?,?,'sample')", (pid, d, t, x))

app = FastAPI(title="MedTrace AI")
FAILS: dict = {}

class Login(BaseModel):
    email: str = Field(pattern=r"^[^@\s]+@[^@\s]+\.[^@\s]+$", max_length=120)
    password: str = Field(min_length=8, max_length=128)

class Patient(BaseModel):
    name: str = Field(min_length=1, max_length=80)
    age: int = Field(ge=0, le=120)
    blood: str = ""; allergy: str = ""; cond: str = ""; meds: str = ""; contact: str = ""
    photo: str = Field("", max_length=3_000_000, pattern=r"^$|^data:image/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$")

class Record(BaseModel):
    title: str = Field(min_length=1, max_length=80)
    detail: str = Field(min_length=1, max_length=8000)
    file: str = Field("", pattern=r"^$|^[a-f0-9]{32}\.(png|jpg|jpeg|pdf)$")

class Share(BaseModel):
    doctor_email: str

class Question(BaseModel):
    question: str = Field(min_length=1, max_length=1000)
    language: str = Field("English", max_length=30)
    notes: str = Field("", max_length=12000)

def token_hash(t): return hashlib.sha256(t.encode()).hexdigest()

def user(authorization: str = Header("")):
    with db() as c:
        u = c.execute("select u.* from users u join sessions s on s.user_id=u.id where s.token=? and s.expires>?",
                      (token_hash(authorization.removeprefix("Bearer ")), time.time())).fetchone()
    if not u: raise HTTPException(401, "Please sign in")
    return dict(u)

def session(c, uid, role):
    t = secrets.token_urlsafe(32)
    c.execute("insert into sessions values(?,?,?)", (token_hash(t), uid, time.time() + 8 * 3600))
    return {"token": t, "role": role}

def patient(c, pid, u, owner_only=False):
    p = c.execute("select * from patients where id=?", (pid,)).fetchone()
    shared = p and not owner_only and c.execute("select 1 from shares where patient_id=? and doctor=?", (pid, u["id"])).fetchone()
    if not p or (p["owner"] != u["id"] and not shared): raise HTTPException(404, "Patient not found")
    c.execute("insert into audit values(?,?,?,?)", (time.time(), u["id"], "access", pid))
    return dict(p)

@app.post("/api/register")
def register(b: Login):
    with db() as c:
        try: uid = c.execute("insert into users(email,pw,role) values(?,?,'patient')", (b.email.lower(), hash_pw(b.password))).lastrowid
        except sqlite3.IntegrityError: raise HTTPException(409, "That email already has an account")
        return session(c, uid, "patient")

@app.post("/api/login")
def login(b: Login):
    email = b.email.lower()
    recent = [t for t in FAILS.get(email, []) if t > time.time() - 300]
    if len(recent) >= 5: raise HTTPException(429, "Too many attempts. Wait 5 minutes.")
    with db() as c:
        u = c.execute("select * from users where email=?", (email,)).fetchone()
        if not u or not check_pw(b.password, u["pw"]):
            FAILS[email] = recent + [time.time()]
            raise HTTPException(401, "Wrong email or password")
        return session(c, u["id"], u["role"])

@app.post("/api/logout")
def logout(authorization: str = Header(""), u=Depends(user)):
    with db() as c: c.execute("delete from sessions where token=?", (token_hash(authorization.removeprefix("Bearer ")),))
    return {"ok": True}

@app.get("/api/patients")
def patients(u=Depends(user)):
    with db() as c:
        rows = c.execute("select * from patients where owner=? or id in (select patient_id from shares where doctor=?)", (u["id"], u["id"])).fetchall()
        return [dict(p, records=[dict(r) for r in c.execute("select * from records where patient_id=? order by date,id", (p["id"],))]) for p in rows]

@app.post("/api/patients")
def add_patient(b: Patient, u=Depends(user)):
    d = b.model_dump()
    with db() as c:
        pid = c.execute(f"insert into patients(owner,{','.join(d)}) values({','.join('?' * (len(d) + 1))})", (u["id"], *d.values())).lastrowid
        c.execute("insert into records(patient_id,date,title,detail,source) values(?,date('now'),'Registration','Details entered','patient')", (pid,))
    return {"id": pid}

@app.delete("/api/patients/{pid}")
def delete_patient(pid: int, u=Depends(user)):
    with db() as c:
        patient(c, pid, u, owner_only=True)
        for r in c.execute("select file from records where patient_id=? and file!=''", (pid,)): (DATA / "uploads" / r["file"]).unlink(missing_ok=True)
        for table in ("records", "shares"): c.execute(f"delete from {table} where patient_id=?", (pid,))
        c.execute("delete from patients where id=?", (pid,))
    return {"ok": True}

@app.post("/api/patients/{pid}/records")
def add_record(pid: int, b: Record, u=Depends(user)):
    source = "doctor" if u["role"] == "doctor" else "extracted from document" if b.file else "patient"
    with db() as c:
        patient(c, pid, u)
        c.execute("insert into records(patient_id,date,title,detail,source,file) values(?,date('now'),?,?,?,?)", (pid, b.title, b.detail, source, b.file))
    return {"ok": True}

@app.post("/api/records/{rid}/verify")
def verify(rid: int, u=Depends(user)):
    if u["role"] != "doctor": raise HTTPException(403, "Only a doctor can verify")
    with db() as c:
        r = c.execute("select patient_id from records where id=?", (rid,)).fetchone()
        if not r: raise HTTPException(404, "Record not found")
        patient(c, r["patient_id"], u)
        c.execute("update records set verified_by=? where id=?", (u["email"], rid))
    return {"ok": True}

@app.post("/api/patients/{pid}/share")
def share(pid: int, b: Share, u=Depends(user)):
    with db() as c:
        patient(c, pid, u, owner_only=True)
        d = c.execute("select id from users where email=? and role='doctor'", (b.doctor_email.lower(),)).fetchone()
        if not d: raise HTTPException(404, "No doctor with that email")
        c.execute("insert or ignore into shares values(?,?)", (pid, d["id"]))
    return {"ok": True}

def read_text(raw: bytes, ext: str) -> str:
    if ext == "pdf":
        from pypdf import PdfReader
        return "\n".join(p.extract_text() or "" for p in PdfReader(io.BytesIO(raw)).pages[:10])
    import pytesseract
    from PIL import Image
    return pytesseract.image_to_string(Image.open(io.BytesIO(raw)), lang=os.getenv("OCR_LANG", "eng"), timeout=60)

@app.post("/api/patients/{pid}/documents")
def upload(pid: int, file: UploadFile = File(...), u=Depends(user)):
    with db() as c: patient(c, pid, u)
    ext = (file.filename or "").rsplit(".", 1)[-1].lower()
    raw = file.file.read(8_000_001)
    if ext not in ("png", "jpg", "jpeg", "pdf") or len(raw) > 8_000_000: raise HTTPException(400, "Use a PNG, JPG or PDF under 8 MB")
    try: text = read_text(raw, ext).strip()
    except Exception: raise HTTPException(422, "Could not read this file")
    if not text: raise HTTPException(422, "No text found. For a scanned PDF, upload a photo of the page.")
    name = f"{uuid.uuid4().hex}.{ext}"; (DATA / "uploads" / name).write_bytes(raw)
    return {"file": name, "text": text[:8000]}

@app.get("/api/records/{rid}/file")
def original(rid: int, u=Depends(user)):
    with db() as c:
        r = c.execute("select patient_id,file from records where id=?", (rid,)).fetchone()
        if not r or not r["file"]: raise HTTPException(404, "No file")
        patient(c, r["patient_id"], u)
    return FileResponse(DATA / "uploads" / r["file"], filename=r["file"])

DANGER = re.compile("chest|breath|unconscious|faint|chok|seizure|நெஞ்சு|மூச்சு|നെഞ്ച|ശ്വാസം|ఛాతీ|శ్వాస|ಎದೆ|ಉಸಿರ|सीने|सांस|साँस", re.I)

@app.post("/api/ai")
def ai(b: Question, u=Depends(user)):
    if DANGER.search(b.question): return {"emergency": True, "answer": ""}
    key, provider = os.getenv("AI_API_KEY"), os.getenv("AI_PROVIDER", "gemini")
    if not key: raise HTTPException(503, "Add AI_API_KEY to your .env file and restart")
    system = (f"You are a gentle health information assistant. Reply in {b.language}, at most 4 short sentences. "
              "Do not diagnose, prescribe or give doses. For danger signs say call 108. Base first aid only on these notes:\n" + b.notes)
    try:
        if provider == "claude":
            r = httpx.post("https://api.anthropic.com/v1/messages", timeout=60, headers={"x-api-key": key, "anthropic-version": "2023-06-01"},
                           json={"model": os.getenv("AI_MODEL") or "claude-sonnet-5-6", "max_tokens": 1000, "system": system, "messages": [{"role": "user", "content": b.question}]})
            r.raise_for_status(); answer = "".join(x.get("text", "") for x in r.json()["content"])
        else:
            model = os.getenv("AI_MODEL") or "gemini-3.8-flash"
            r = httpx.post(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent", timeout=60, headers={"x-goog-api-key": key},
                           json={"systemInstruction": {"parts": [{"text": system}]}, "contents": [{"role": "user", "parts": [{"text": b.question}]}]})
            r.raise_for_status(); answer = "".join(x.get("text", "") for x in r.json()["candidates"][0]["content"]["parts"])
    except (httpx.HTTPError, KeyError, IndexError):
        raise HTTPException(502, "The AI service did not answer. Check the key, model and internet.")
    return {"emergency": False, "answer": answer}

app.mount("/", StaticFiles(directory=FRONT, html=True))
