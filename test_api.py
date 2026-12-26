import io, os, tempfile
os.environ["DATA_DIR"] = tempfile.mkdtemp()
from fastapi.testclient import TestClient
from PIL import Image, ImageDraw, ImageFont
from backend.main import app
c = TestClient(app)

def auth(email, path="login"):
    r = c.post(f"/api/{path}", json={"email": email, "password": "Demo@1234"})
    assert r.status_code == 200, r.text
    return {"Authorization": "Bearer " + r.json()["token"]}

def test_flow():
    assert c.get("/api/patients").status_code == 401
    me, doc, other = auth("demo@medtrace.test"), auth("doctor@medtrace.test"), auth("x@y.test", "register")
    p = c.get("/api/patients", headers=me).json()[0]
    assert c.get("/api/patients", headers=other).json() == []
    assert c.post(f"/api/patients/{p['id']}/records", headers=other, json={"title": "a", "detail": "b"}).status_code == 404
    rid = p["records"][0]["id"]
    assert c.post(f"/api/records/{rid}/verify", headers=doc).status_code == 404
    assert c.post(f"/api/patients/{p['id']}/share", headers=me, json={"doctor_email": "doctor@medtrace.test"}).status_code == 200
    assert c.post(f"/api/records/{rid}/verify", headers=doc).status_code == 200
    assert c.post("/api/ai", headers=me, json={"question": "chest pain"}).json()["emergency"]
    img = Image.new("RGB", (900, 200), "white")
    ImageDraw.Draw(img).text((30, 60), "HbA1c 7.4 percent", fill="black", font=ImageFont.load_default(60))
    buf = io.BytesIO(); img.save(buf, "PNG")
    r = c.post(f"/api/patients/{p['id']}/documents", headers=me, files={"file": ("r.png", buf.getvalue(), "image/png")})
    assert r.status_code == 200 and "7.4" in r.json()["text"], r.text
    assert c.delete(f"/api/patients/{p['id']}", headers=doc).status_code == 404
    assert c.delete(f"/api/patients/{p['id']}", headers=me).status_code == 200
    assert c.get("/").status_code == 200
