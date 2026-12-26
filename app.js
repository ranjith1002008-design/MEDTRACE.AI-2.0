const $=s=>document.querySelector(s);
/* language: [name, code, hello, age, cond, meds, allergy, none, emergency, q1, q2, saved, burn, bleed, help] */
const L=[
['English','en-IN','Hello. Ask me about history, medicines, allergies or first aid.','Age','Conditions','Medicines','Allergies','not recorded','This may be an emergency. Call 108 now.','When did it start?','Is it painful or spreading?','I saved this to the history. Please show it to a doctor.','For a burn, cool it under running water for 20 minutes. Do not apply ice or paste.','For bleeding, press firmly with a clean cloth. If it does not stop, call 108.','Please say history, medicines, allergy, burn, bleeding or pain.'],
['தமிழ்','ta-IN','வணக்கம். வரலாறு, மருந்துகள், ஒவ்வாமை அல்லது முதலுதவி பற்றி கேளுங்கள்.','வயது','உடல்நிலைகள்','மருந்துகள்','ஒவ்வாமை','பதிவு இல்லை','இது அவசரநிலையாக இருக்கலாம். உடனே 108 ஐ அழையுங்கள்.','இது எப்போது தொடங்கியது?','வலி இருக்கிறதா அல்லது பரவுகிறதா?','வரலாற்றில் சேமித்தேன். மருத்துவரிடம் காட்டுங்கள்.','தீக்காயத்தை 20 நிமிடம் ஓடும் நீரில் குளிர்விக்கவும். ஐஸ் அல்லது பேஸ்ட் தடவ வேண்டாம்.','இரத்தம் வந்தால் சுத்தமான துணியால் அழுத்திப் பிடிக்கவும். நிற்கவில்லை என்றால் 108 ஐ அழையுங்கள்.','வரலாறு, மருந்து, ஒவ்வாமை, தீக்காயம், இரத்தம் அல்லது வலி என்று சொல்லுங்கள்.'],
['മലയാളം','ml-IN','നമസ്കാരം. ചരിത്രം, മരുന്നുകൾ, അലർജി അല്ലെങ്കിൽ പ്രഥമശുശ്രൂഷ ചോദിക്കൂ.','പ്രായം','രോഗാവസ്ഥകൾ','മരുന്നുകൾ','അലർജി','രേഖപ്പെടുത്തിയിട്ടില്ല','ഇത് അടിയന്തരാവസ്ഥയാകാം. ഉടൻ 108 വിളിക്കൂ.','ഇത് എപ്പോൾ തുടങ്ങി?','വേദനയുണ്ടോ, പടരുന്നുണ്ടോ?','ചരിത്രത്തിൽ ചേർത്തു. ഡോക്ടറെ കാണിക്കൂ.','പൊള്ളൽ 20 മിനിറ്റ് ഒഴുകുന്ന വെള്ളത്തിൽ തണുപ്പിക്കൂ. ഐസോ പേസ്റ്റോ പുരട്ടരുത്.','രക്തസ്രാവം ഉണ്ടെങ്കിൽ വൃത്തിയുള്ള തുണി കൊണ്ട് അമർത്തിപ്പിടിക്കൂ. നിന്നില്ലെങ്കിൽ 108 വിളിക്കൂ.','ചരിത്രം, മരുന്ന്, അലർജി, പൊള്ളൽ, രക്തം അല്ലെങ്കിൽ വേദന എന്ന് പറയൂ.'],
['తెలుగు','te-IN','నమస్కారం. చరిత్ర, మందులు, అలెర్జీ లేదా ప్రథమ చికిత్స గురించి అడగండి.','వయస్సు','ఆరోగ్య సమస్యలు','మందులు','అలెర్జీ','నమోదు కాలేదు','ఇది అత్యవసర పరిస్థితి కావచ్చు. వెంటనే 108కి కాల్ చేయండి.','ఇది ఎప్పుడు మొదలైంది?','నొప్పి ఉందా లేదా వ్యాపిస్తోందా?','చరిత్రలో సేవ్ చేశాను. డాక్టర్‌కు చూపించండి.','కాలిన గాయాన్ని 20 నిమిషాలు పారే నీటి కింద చల్లబరచండి. ఐస్ లేదా పేస్ట్ పూయకండి.','రక్తం కారుతుంటే శుభ్రమైన గుడ్డతో గట్టిగా అదిమి పట్టండి. ఆగకపోతే 108కి కాల్ చేయండి.','చరిత్ర, మందులు, అలెర్జీ, కాలిన గాయం, రక్తం లేదా నొప్పి అని చెప్పండి.'],
['ಕನ್ನಡ','kn-IN','ನಮಸ್ಕಾರ. ಇತಿಹಾಸ, ಔಷಧಿ, ಅಲರ್ಜಿ ಅಥವಾ ಪ್ರಥಮ ಚಿಕಿತ್ಸೆ ಬಗ್ಗೆ ಕೇಳಿ.','ವಯಸ್ಸು','ಆರೋಗ್ಯ ಸಮಸ್ಯೆಗಳು','ಔಷಧಿಗಳು','ಅಲರ್ಜಿ','ದಾಖಲಾಗಿಲ್ಲ','ಇದು ತುರ್ತು ಪರಿಸ್ಥಿತಿ ಆಗಿರಬಹುದು. ಈಗಲೇ 108ಗೆ ಕರೆ ಮಾಡಿ.','ಇದು ಯಾವಾಗ ಶುರುವಾಯಿತು?','ನೋವಿದೆಯೇ ಅಥವಾ ಹರಡುತ್ತಿದೆಯೇ?','ಇತಿಹಾಸದಲ್ಲಿ ಉಳಿಸಿದ್ದೇನೆ. ವೈದ್ಯರಿಗೆ ತೋರಿಸಿ.','ಸುಟ್ಟ ಗಾಯವನ್ನು 20 ನಿಮಿಷ ಹರಿಯುವ ನೀರಿನಲ್ಲಿ ತಂಪು ಮಾಡಿ. ಐಸ್ ಅಥವಾ ಪೇಸ್ಟ್ ಹಚ್ಚಬೇಡಿ.','ರಕ್ತಸ್ರಾವವಾದರೆ ಸ್ವಚ್ಛ ಬಟ್ಟೆಯಿಂದ ಬಲವಾಗಿ ಒತ್ತಿ ಹಿಡಿಯಿರಿ. ನಿಲ್ಲದಿದ್ದರೆ 108ಗೆ ಕರೆ ಮಾಡಿ.','ಇತಿಹಾಸ, ಔಷಧಿ, ಅಲರ್ಜಿ, ಸುಟ್ಟ ಗಾಯ, ರಕ್ತ ಅಥವಾ ನೋವು ಎಂದು ಹೇಳಿ.'],
['हिन्दी','hi-IN','नमस्ते। इतिहास, दवाइयाँ, एलर्जी या प्राथमिक उपचार के बारे में पूछें।','उम्र','बीमारियाँ','दवाइयाँ','एलर्जी','दर्ज नहीं','यह आपात स्थिति हो सकती है। अभी 108 पर कॉल करें।','यह कब शुरू हुआ?','क्या दर्द है या यह फैल रहा है?','मैंने इसे इतिहास में सहेज दिया है। डॉक्टर को दिखाएँ।','जलने पर 20 मिनट तक बहते पानी से ठंडा करें। बर्फ या पेस्ट न लगाएँ।','खून बहने पर साफ कपड़े से ज़ोर से दबाएँ। न रुके तो 108 पर कॉल करें।','इतिहास, दवा, एलर्जी, जलना, खून या दर्द बोलें।']];
let p=null,flow=null;
const t=i=>L[$('#lang').value||0][i];
L.forEach((l,i)=>$('#lang').add(new Option(l[0],i)));

function show(v){document.querySelectorAll('.view').forEach(s=>s.classList.toggle('on',s.id==v));
 document.documentElement.style.setProperty('--h',{home:192,intake:260,history:28,aid:355}[v]);scrollTo(0,0)}
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>show(b.dataset.v));

function render(){const s=$('#shelf');s.textContent='';if(!p)return;$('#who').textContent=p.name+', '+p.age;
 $('#photo').style.backgroundImage=p.photo?`url("${p.photo}")`:'none';
 p.records.forEach((r,i)=>{const b=document.createElement('button');b.className='book';b.style.setProperty('--c',i*67);b.textContent=r[0]+' '+r[1];
  b.onclick=()=>$('#detail').textContent=r.join(': ');s.append(b)})}
const today=()=>new Date().toISOString().slice(0,10);
function record(title,text){p.records.push([today(),title,text]);render()}
function setPatient(x){p=x;flow=null;$('#hist').classList.remove('open');$('#detail').textContent='Select a book to read that record.';render();show('history')}
const avatar='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#1d2f80"/><circle cx="50" cy="38" r="20" fill="#e8b996"/><path d="M28 40Q30 10 50 12t22 28Q60 22 28 40" fill="#1b1210"/><path d="M14 100q4-38 36-38t36 38" fill="#7fa8ff"/></svg>');
const sample=()=>setPatient({name:'Meena (sample)',age:42,blood:'B+',allergy:'Penicillin',cond:'Type 2 diabetes',meds:'Metformin 500 mg',contact:'Sample contact',photo:avatar,records:[
 ['2025-11-04','Registration','Blood group B+'],['2026-03-12','Blood test','HbA1c 7.4% (sample)'],['2026-06-02','Prescription','Metformin 500 mg (sample)'],['2026-07-20','Eye check','Routine screening (sample)'],['2026-09-18','Visit','Diabetes review (sample)'],['2026-11-30','Symptom','Mild redness on left hand']]});
let photo='';$('#file').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>photo=r.result;r.readAsDataURL(f)};
$('#form').onsubmit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));
 setPatient({...d,photo,records:[[today(),'Registration',`Blood group ${d.blood||'-'}; allergies ${d.allergy||'-'}; conditions ${d.cond||'-'}; medicines ${d.meds||'-'}; contact ${d.contact||'-'}`]]});e.target.reset();photo=''};
$('#door').onclick=()=>p?$('#hist').classList.toggle('open'):show('intake');
$('#add').onclick=()=>{const v=$('#note').value.trim();if(p&&v){record('Note',v);$('#note').value=''}};

[['Burn','Cool under running water for 20 minutes. Do not use ice, butter or toothpaste.',12],['Bleeding','Press firmly with a clean cloth and keep pressing. Call 108 if heavy or not stopping.',13],['Not breathing','Call 108. Push hard and fast in the centre of the chest, about 100 to 120 a minute.',8],['Chest pain','Call 108 now. Sit the person down and keep them calm. Do not let them drive.',8]]
.forEach(([h,x,k])=>{const d=document.createElement('div');d.className='box aid';d.innerHTML=`<h3>${h}</h3><p>${x}</p><button>Hear it</button>`;d.querySelector('button').onclick=()=>bot(t(k));$('#cards').append(d)});

function speak(x){if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(x),c=t(1);u.lang=c;
 const all=speechSynthesis.getVoices().filter(v=>v.lang.replace('_','-').startsWith(c.slice(0,2))),v=all.find(v=>/natural|neural|online|google/i.test(v.name))||all[0];u.rate=.95;if(v)u.voice=v;else if(c!='en-IN')line('(No '+t(0)+' voice found on this device. Add one in your speech settings.)');speechSynthesis.speak(u)}
function line(x,me){const e=document.createElement('p');if(me)e.className='me';e.textContent=x;$('#log').append(e);$('#log').scrollTop=1e6}
function bot(x){$('#chat').hidden=false;line(x);speak(x)}
const has=(q,w)=>w.split('|').some(k=>q.includes(k));
function ask(q){q=q.trim();if(!q)return;line(q,1);const s=q.toLowerCase();
 if(has(s,'chest|breath|unconscious|faint|நெஞ்சு|மூச்சு|നെഞ്ച|ശ്വാസം|ఛాతీ|శ్వాస|ಎದೆ|ಉಸಿರ|सीने|साँस|सांस')){flow=null;return bot(t(8))}
 if(flow){flow.a.push(q);if(flow.a.length<2)return bot(t(10));record('Symptom',[flow.q,...flow.a].join(' | '));flow=null;return bot(t(11))}
 if(has(s,'burn|தீக்காய|പൊള്ള|కాలిన|ಸುಟ್ಟ|जल'))return bot(t(12));
 if(has(s,'bleed|blood|இரத்த|ரத்த|രക്ത|రక్త|ರಕ್ತ|खून'))return bot(t(13));
 if(has(s,'pain|red|itch|fever|வலி|காய்ச்சல்|വേദന|പനി|నొప్పి|జ్వరం|ನೋವು|ಜ್ವರ|दर्द|बुखार')){if(!p){show('intake');return bot(t(2))}flow={q,a:[]};return bot(t(9))}
 if(!p){show('intake');return bot(t(2))}
 const val=(i,v)=>t(i)+': '+(v||t(7));
 if(has(s,'medic|மருந்|മരുന്ന|మందు|ಔಷಧ|दवा'))return bot(val(5,p.meds));
 if(has(s,'allerg|ஒவ்வாமை|അലർജി|అలెర్జీ|ಅಲರ್ಜಿ|एलर्जी'))return bot(val(6,p.allergy));
 if(has(s,'history|record|வரலாறு|ചരിത്രം|చరిత్ర|ಇತಿಹಾಸ|इतिहास')){show('history');$('#hist').classList.add('open');return bot(p.name+'. '+val(3,p.age)+'. '+val(4,p.cond)+'. '+val(5,p.meds)+'. '+val(6,p.allergy))}
 token?ai(q):bot(t(14))}
$('#va').onclick=()=>{$('#chat').hidden=!$('#chat').hidden;if(!$('#chat').hidden&&!$('#log').children.length)bot(t(2))};
$('#lang').onchange=()=>{flow=null;bot(t(2))};
$('#send').onclick=()=>{ask($('#say').value);$('#say').value=''};$('#say').onkeydown=e=>{if(e.key=='Enter')$('#send').onclick()};
$('#stop').onclick=()=>window.speechSynthesis&&speechSynthesis.cancel();
$('#mic').onclick=()=>{const R=window.SpeechRecognition||window.webkitSpeechRecognition;const no=()=>line('Microphone is not available here. Type instead, or run the app locally in Chrome.');
 if(!R)return no();const r=new R();r.lang=t(1);r.onresult=e=>ask(e.results[0][0].transcript);r.onerror=no;try{speechSynthesis.cancel();r.start()}catch(e){no()}};

const done=()=>$('#load').classList.add('out');$('#skip').onclick=done;setTimeout(done,5500);
try{const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(40,1,.1,100),R=new THREE.WebGLRenderer({antialias:true,alpha:true});C.position.z=7;R.setSize(380,380,false);$('#heart').append(R.domElement);
 const H=new THREE.Group();S.add(H);const cv=document.createElement('canvas');cv.width=cv.height=512;const x=cv.getContext('2d');x.fillStyle='#ddd';x.fillRect(0,0,512,512);
 for(let i=0;i<2600;i++){const u=Math.random()*512,v=Math.random()*512,c=150+Math.random()*105|0;x.strokeStyle=`rgba(${c},${c*.8|0},${c*.8|0},.6)`;x.lineWidth=1+Math.random()*3;x.beginPath();x.moveTo(u,v);x.quadraticCurveTo(u+12,v+18,u+8,v+46);x.stroke()}
 const tex=new THREE.CanvasTexture(cv),mat=c=>new THREE.MeshPhysicalMaterial({color:c,map:tex,bumpMap:tex,bumpScale:.04,roughness:.42,clearcoat:.8,clearcoatRoughness:.25});
 const g=new THREE.SphereGeometry(1.5,64,64),a=g.attributes.position;
 for(let i=0;i<a.count;i++){let x=a.getX(i),y=a.getY(i),z=a.getZ(i);const d=Math.max(0,-y/1.5);x*=1-.62*d*d;z*=(1-.55*d*d)*.82;y*=y<0?1.3:.9;if(y>0)y-=.35*Math.exp(-x*x*7)*(y/1.35);x-=.45*d*d;a.setXYZ(i,x,y,z)}
 g.computeVertexNormals();H.add(new THREE.Mesh(g,mat(0xb3202e)));
 const tube=(pts,r,c)=>H.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(v=>new THREE.Vector3(...v))),40,r,16),mat(c)));
 tube([[0,.7,0],[.05,1.8,0],[.55,2.15,-.1],[1,1.6,-.3],[1,.6,-.6]],.3,0xc63a3a);
 tube([[.2,.8,.5],[-.1,1.5,.45],[-.8,1.7,.1],[-1.3,1.7,-.2]],.25,0x3f5fa8);
 tube([[-.9,.3,-.2],[-.95,1.3,-.25],[-.95,2.2,-.25]],.22,0x35508f);
 [.3,.65,1].forEach(k=>tube([[.55+k*.1,1.95,-.1],[.4+k*.2,2.55,-.1]],.08,0xc63a3a));
 tube([[0,.9,1.05],[.15,.2,1.27],[0,-.6,1.05],[-.3,-1.4,.55]],.055,0xe8a15a);tube([[.15,.2,1.27],[.7,-.2,.95],[.8,-.8,.6]],.035,0xe8a15a);
 const li=new THREE.DirectionalLight(0xffffff,1.1);li.position.set(2,3,4);S.add(li,new THREE.AmbientLight(0x6688aa,.7));H.position.y=-.3;H.rotation.z=-.15;
 (function loop(ms){if($('#load').classList.contains('out')&&ms>7000){return}const q=(ms/1400)%1,beat=Math.exp(-((q-.1)**2)*500)+.6*Math.exp(-((q-.32)**2)*500);H.scale.setScalar(.95+.09*beat);H.rotation.y=Math.sin(ms/1800)*.6;R.render(S,C);requestAnimationFrame(loop)})(0)
}catch(e){$('#heart').textContent='❤';$('#heart').style.cssText='font-size:9rem;color:#e33;text-align:center'}

/* login, ripple, demo data */
show('home');
const login=()=>{$('#login').classList.add('out')};
$('#fill').onclick=()=>{$('#em').value='demo@medtrace.test';$('#pw').value='Demo@1234'};
$('#lf').onsubmit=e=>{e.preventDefault();$('#em').value.trim().toLowerCase()=='demo@medtrace.test'&&$('#pw').value=='Demo@1234'?login():$('#lm').textContent='Wrong email or password. Use the demo account.'};
$('#out').onclick=()=>{$('#lf').reset();$('#chat').hidden=true;window.speechSynthesis&&speechSynthesis.cancel();$('#login').classList.remove('out')};
$('#talk').onclick=e=>{e.stopPropagation();$('#va').onclick()};
document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{$('#lang').value=b.dataset.l;$('#lang').onchange()});
document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>ask(b.dataset.q));
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,rip=new Float32Array(12).fill(-9);let T=0,ri=0,M=0;
addEventListener('click',e=>{if(!e.clientX&&!e.clientY)return;rip.set([e.clientX/innerWidth,e.clientY/innerHeight,T],ri*3);ri=(ri+1)%4;const s=document.createElement('span');s.className='rip';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.append(s);setTimeout(()=>s.remove(),800)},true);
const gl=$('#bg').getContext('webgl2',{antialias:true});
const VS=`#version 300 es
uniform float T,M,A,Z,G,Y;uniform bool P;uniform vec2 R;uniform vec3 D[4];out float a,h;
float rn(float n){return fract(sin(n*91.7)*43758.5453);}
vec2 shape(int m,float t,vec4 r,float id){float k=R.y/R.x,fit=min(1.,.95*R.x/R.y),w=sin(t*(7.+9.*r.y)+r.z*6.28-T*(1.+r.w));
if(m==2){float c=floor(r.x*7.);return vec2(.55+(.09*sin(t*5.+c*.9+T*.35)+(c-3.)*.018*(1.+t*t*4.))*fit+(r.y-.5)*.018+w*.003,-.1+t*(.64+.04*mod(c*3.,7.)));}
float o=float(m==1),a=r.x*6.2832,q=mix(.065+.2*o,.25+.07*r.y+.28*o,t);a+=w*.025*t;
if(id<144.){a=floor(r.x*24.)/24.*6.2832+(r.y-.5)*.035*t+T*.03;q=mix(.345,.395,t)+.27*o;}
else if(id<150.){a=t*6.35;q=.415+.27*o+(r.y-.5)*.004;}
return vec2(.5,.47)+vec2(cos(a)*k,sin(a))*q*fit;}
void main(){float id=float(gl_InstanceID);if(P)id=float(gl_VertexID);vec4 r=vec4(rn(id+1.),rn(id+2.3),rn(id+3.7),rn(id+5.1));
float t=P?1.-r.y*r.y*.07:float(gl_VertexID/2)/95.;int m=int(M);float f=smoothstep(0.,1.,fract(M));
vec2 p=mix(shape(m,t,r,id),shape(min(m+1,2),t,r,id),f),n=mix(shape(m,t+.01,r,id),shape(min(m+1,2),t+.01,r,id),f);
p=(p-vec2(.55,.5))*Z+vec2(.55,.5);n=(n-vec2(.55,.5))*Z+vec2(.55,.5);
for(int i=0;i<4;i++){vec2 d=(p-D[i].xy)*vec2(R.x/R.y,1);float l=length(d),age=T-D[i].z;
float o=sin((l-age*.45)*60.)*exp(-(l-age*.45)*(l-age*.45)*144.)*exp(-age*1.6)*.018;vec2 s=normalize(d+1e-5)*o*vec2(R.y/R.x,1);p+=s;n+=s;}
vec2 dir=normalize((n-p)*R+1e-5);float side=P?0.:float(gl_VertexID%2)*2.-1.;
vec2 px=p*R+vec2(-dir.y,dir.x)*side*(1.+r.z*2.6)*(R.y/900.)*1.6;gl_Position=vec4(px.x/R.x*2.-1.,1.-px.y/R.y*2.,0,1);
gl_PointSize=(3.+r.z*r.z*11.)*R.y/900.;h=side;
a=(.12+.28*r.w)*smoothstep(G,G-.08,t);
if(P)a*=mix(.5,2.4,clamp(M-1.,0.,1.));}`;
const FS=`#version 300 es
precision highp float;uniform bool P;in float a,h;out vec4 o;
void main(){float x=P?length(gl_PointCoord-.5)*2.:h;float g=exp(-x*x*2.4),c=exp(-x*x*14.);
o=vec4((vec3(.14,.3,.85)*g+vec3(.45,.6,.8)*c)*a,1);}`;
let U;
if(gl){const P=gl.createProgram();for(const[type,src]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(s));gl.attachShader(P,s)}
 gl.linkProgram(P);gl.useProgram(P);U=n=>gl.getUniformLocation(P,n);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.clearColor(.008,.012,.047,1)}


let prev=0;function frame(now){const dt=Math.min(now-prev,60);prev=now;T+=dt/1000;const v=document.querySelector('.view.on').id,p=Math.min(1,scrollY/Math.max(1,document.body.scrollHeight-innerHeight));
 const goal=v=='home'?(p<.5?4*p:4*(1-p)):v=='history'?2:1;M+=(goal-M)*(1-Math.exp(-dt/350));
 if(gl){const c=$('#bg'),q=Math.min(devicePixelRatio,1.6),w=c.clientWidth*q|0,H=c.clientHeight*q|0;if(c.width!=w||c.height!=H){c.width=w;c.height=H;gl.viewport(0,0,w,H)}c.style.opacity=v=='home'?1:.4;
  gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(U('R'),w,H);gl.uniform1f(U('T'),still?3:T);gl.uniform3fv(U('D[0]'),rip);gl.uniform1f(U('M'),M);gl.uniform1f(U('Z'),1);gl.uniform1f(U('Y'),0);gl.uniform1f(U('A'),0);gl.uniform1f(U('G'),1.1);
  gl.uniform1i(U('P'),0);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,192,460);gl.uniform1i(U('P'),1);gl.drawArrays(gl.POINTS,0,300)}
 requestAnimationFrame(frame)}requestAnimationFrame(frame);

/* curved tape shelves, first-aid presets, soft voice, own-key AI */
const FA=`Not breathing|Call 108. Push hard in the centre of an adult chest, 5-6 cm deep, 100-120 a minute. Use an AED if there is one.
Child not breathing|Call 108. If trained, give 5 rescue breaths, then 30 pushes and 2 breaths, pressing about one third of chest depth.
Choking, over 1 year|Encourage coughing. If it fails, give up to 5 back blows, then up to 5 abdominal thrusts, and repeat. Call 108. Use chest thrusts if pregnant or you cannot reach around. Start CPR if unresponsive.
Choking, under 1 year|Give 5 back blows, then 5 chest thrusts, and repeat. Never use abdominal thrusts. Call 108.
Chest pain|Call 108 now. Sit the person down and keep them calm. The operator may advise aspirin.
Stroke|Check face drooping, arm weakness and speech. Call 108 and note when it started. Give nothing to eat or drink.
Seizure|Protect the head. Do not hold them down or put anything in the mouth. Call 108 if over 5 minutes. Then turn them on their side.
Fainting|Lay them flat and raise the legs. Call 108 if they do not wake within a minute.
Unconscious but breathing|Roll them onto their side, keep the airway open and call 108.
Head injury|Keep them still and watch. Call 108 for vomiting, confusion, sleepiness or fluid from ears or nose.
Neck or back injury|Do not move them unless in danger. Hold the head still and call 108.
Severe bleeding|Press firmly with a clean cloth and do not lift to check. Call 108.
Nosebleed|Sit leaning forward and pinch the soft part of the nose for 10-15 minutes.
Small cut|Wash with clean water and cover. Ask about a tetanus shot.
Object stuck in wound|Do not pull it out. Pad around it and call 108.
Cut-off finger or limb|Press on the wound. Wrap the part in clean cloth, bag it and keep the bag on ice. Call 108.
Burn|Cool under running water for 20 minutes. No ice, butter or toothpaste.
Chemical burn|Brush off dry powder, then rinse for at least 20 minutes. Call 108.
Electric shock|Switch off the power before touching them. Call 108.
Chemical in eye|Rinse with clean water for 20 minutes and call 108.
Object in eye|Do not rub. Rinse gently. Never pull out a stuck object; get urgent care.
Broken bone|Support it as it lies. Do not straighten it. Get medical care.
Sprain|Rest, cold pack wrapped in cloth for 20 minutes, light bandage and raise it.
Knocked-out adult tooth|Hold it by the crown, keep it in milk and see a dentist within an hour.
Snake bite|Keep still and remove rings. Do not cut, suck, ice or tie tightly. Call 108 for hospital antivenom.
Dog or animal bite|Wash with soap and running water for 15 minutes. See a doctor the same day for rabies care.
Bee or wasp sting|Scrape out the sting and apply a cold pack. Call 108 if breathing or swelling gets worse.
Scorpion sting|Keep still and go to hospital quickly. Do not cut the wound.
Severe allergy|Use an adrenaline auto-injector in the outer thigh and call 108. Lie flat, or sit up if breathing is hard.
Asthma attack|Sit upright. One puff of blue reliever every 30-60 seconds, up to 10. Call 108 if not better.
Low blood sugar|If awake and able to swallow, give sugar or juice. Recheck in 15 minutes. Nothing by mouth if drowsy.
Heat stroke|Call 108. Cool at once with water and fanning.
Heat exhaustion|Move to shade, loosen clothes and sip water. Call 108 if confused.
Drowning|Rescue only if safe. Call 108, give 5 rescue breaths, then CPR.
Poisoning|Call 108. Do not make them vomit. Keep the container.
Smoke or gas|Get to fresh air if safe to do so and call 108.
Diarrhoea|Give ORS mixed as the packet says. See a doctor for blood or unusual sleepiness.
Fever|Offer fluids and light clothing. See a doctor urgently for a baby under 3 months, stiff neck or fits.`.split('\n').map((l,i)=>{const[a,b]=l.split('|');return[a,'First aid '+(i+1),b]});
function Shelf(el,items,word){
 el.innerHTML=`<div class="kj">${word}</div><div class="st"></div><div class="cap"><b></b><small></small></div><button class="ar al">←</button><button class="ar ar2">→</button><div class="rule"><i></i></div>`;
 const st=el.querySelector('.st'),n=items.length*Math.ceil(30/items.length),ink=['#1F3FB0','#b8422e','#26364a','#6b5a2a','#2f6a5a'];
 let s=0,T=0,last=0,drag=null,moved=0,cur=-1;
 const tapes=Array.from({length:n},(_,v)=>{const[a,b]=items[v%items.length],e=document.createElement('div');e.className='tp';e.style.setProperty('--c',ink[v%items.length%5]);
  e.innerHTML='<div class="sp"><span></span></div><div class="cv"><small></small><span></span></div>';e.querySelectorAll('span').forEach(x=>x.textContent=a);e.querySelector('small').textContent=b;e.dataset.v=v;st.append(e);return e});
 const open=()=>{const[a,b,c]=items[cur],r=tapes[((Math.round(s)%n)+n)%n].querySelector('.cv').getBoundingClientRect(),d=document.createElement('div');d.className='sheet';
  d.innerHTML='<div><small></small><h2></h2><p></p><button class="go">Read aloud</button> <button>Close</button></div>';d.querySelector('small').textContent=b;d.querySelector('h2').textContent=a;d.querySelector('p').textContent=c;document.body.append(d);
  const from=`inset(${r.top}px ${innerWidth-r.right}px ${innerHeight-r.bottom}px ${r.left}px)`,[say,x]=d.querySelectorAll('button');
  d.animate([{clipPath:from},{clipPath:'inset(0px 0px 0px 0px)'}],{duration:900,easing:'cubic-bezier(.76,0,.18,1)'});
  say.onclick=()=>speak(a+'. '+c,'en-IN');x.onclick=()=>{d.animate([{clipPath:'inset(0px 0px 0px 0px)'},{clipPath:from}],{duration:650,easing:'cubic-bezier(.76,0,.18,1)'}).onfinish=()=>d.remove();window.speechSynthesis&&speechSynthesis.cancel()}};
 el.querySelector('.al').onclick=()=>T=Math.round(T)-1;el.querySelector('.ar2').onclick=()=>T=Math.round(T)+1;
 st.parentNode.onpointerdown=e=>{if(!e.target.closest('button')){drag={x:e.clientX,T};moved=0}};
 el.onpointermove=e=>{if(drag){const dx=e.clientX-drag.x;if(Math.abs(dx)>5){moved=1;T=drag.T-dx/50}}};
 el.onpointerup=el.onpointerleave=el.onpointercancel=e=>{if(!drag)return;drag=null;T=Math.round(T)};
 el.onclick=e=>{if(moved||e.target.closest('button'))return;const t=tapes.find(x=>{if(x.style.display)return false;const f=x.querySelector(Math.abs(((x.dataset.v-s)%n+n*1.5)%n-n/2)<.5?'.cv':'.sp').getBoundingClientRect();return e.clientX>=f.left&&e.clientX<=f.right&&e.clientY>=f.top&&e.clientY<=f.bottom});if(!t)return;let r=((t.dataset.v-s)%n+n*1.5)%n-n/2;Math.abs(r)<.5?open():T=Math.round(T+r)};
 el.go=i=>{T=Math.round(s)+((i-Math.round(s))%items.length)};
 requestAnimationFrame(function loop(now){if(!el.isConnected)return;const dt=Math.min(now-last,50)/1000;last=now;requestAnimationFrame(loop);if(!el.offsetParent)return;
  s+=(T-s)*(still?1:1-Math.exp(-(drag?18:5.2)*dt));
  const H=Math.min(innerHeight*.4,el.clientWidth*.6,320),ws=H*.17,d=H*.527,gap=H*.035,W=H*1.3,xs=u=>{const a=Math.abs(u)/W;let x=0,h=a/24;for(let i=0;i<24;i++)x+=h/(1+((i+.5)*h)**1.6);return Math.sign(u)*x*W};
  el.style.setProperty('--H',H+'px');
  tapes.forEach((e,v)=>{const r=(((v-s)%n)+n*1.5)%n-n/2,q=Math.abs(r)<1?(r+Math.sin(Math.PI*r)/Math.PI)/2:Math.sign(r)*.5,u=r*(ws+gap)+(d-ws+1.4*gap)*q;
   e.style.display=Math.abs(u)>W*1.95?'none':'';let o=Math.max(0,1-Math.abs(r));o=o*o*(3-2*o);const sc=1/(1+(Math.abs(u)/W)**1.6),k=1/sc,z=1400*(1-k)+o*H*.1;
   e.style.transform=`translate3d(${xs(u)*k}px,${H*.5*(1-sc)*.42*k}px,${z}px) rotateY(${Math.sign(u)*Math.min(1,Math.abs(u)/W)*26*(1-o)-90*o}deg)`;
   e.style.zIndex=Math.round(3000+z);e.style.setProperty('--sh',Math.min(.6,o*.55+(1-sc)*.32));e.style.setProperty('--cs',(1-o)*.82)});
  const i=((Math.round(s)%items.length)+items.length)%items.length;
  if(i!==cur){cur=i;const c=el.querySelector('.cap');c.querySelector('b').textContent=items[i][0];c.querySelector('small').textContent=items[i][1];still||c.animate([{clipPath:'inset(0 0 100% 0)',transform:'translateY(16px)'},{clipPath:'inset(0)',transform:'none'}],{duration:600,easing:'cubic-bezier(.2,.8,.2,1)'})}
  el.querySelector('.rule i').style.left=(items.length>1?cur/(items.length-1)*100:0)+'%'});
 }
/* each build owns one loop */
const build=(el,items,word)=>{const box=document.createElement('div');box.className='arc';el.textContent='';el.append(box);Shelf(box,items,word);return box};
render=function(){if(!p)return;$('#who').textContent=p.name+', '+p.age;$('#photo').style.backgroundImage=p.photo?`url("${p.photo}")`:'none';build($('#rec'),p.records.map(r=>[r[1],r[0],r[2]]),'RECORDS')};
render();
const aid=build($('#fashelf'),FA,'FIRST AID');
$('#find').oninput=e=>{const q=e.target.value.toLowerCase(),i=FA.findIndex(f=>f[0].toLowerCase().includes(q));if(q&&i>=0)aid.go(i)};

speak=function(x,code){if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(x),c=code||t(1),vs=speechSynthesis.getVoices().filter(v=>v.lang.replace('_','-').startsWith(c.slice(0,2))),
 fem=vs.filter(v=>/female|pallavi|neerja|swara|sobhana|shruti|sapna|heera|kalpana|veena|samantha|zira/i.test(v.name)),v=fem.find(v=>/natural|neural|online/i.test(v.name))||fem[0]||vs[0];
 u.lang=c;if(v)u.voice=v;else if(c!='en-IN')line('(This device has no voice for this language.)');u.pitch=1.2;u.rate=.92;u.onstart=()=>$('#face').classList.add('talk');u.onend=u.onerror=()=>$('#face').classList.remove('talk');speechSynthesis.speak(u)};

$('#chat').insertAdjacentHTML('afterbegin','<svg id="face" viewBox="0 0 100 100" aria-hidden="true"><path d="M18 62Q8 8 50 8t32 54l-10 24H28Z" fill="#2a1b22"/><circle cx="50" cy="52" r="29" fill="#e8b996"/><path d="M22 44Q34 16 62 22q14 6 17 22Q55 42 47 28Q40 42 22 44" fill="#2a1b22"/><g class="eye2" fill="#1b1210"><circle cx="39" cy="50" r="3.5"/><circle cx="61" cy="50" r="3.5"/></g><ellipse class="mouth" cx="50" cy="67" rx="7" ry="2.5" fill="#a9434f"/></svg><details><summary>AI settings</summary><select id="prov"><option value="g">Gemini</option><option value="c">Claude</option></select><input id="model" value="gemini-3.8-flash" aria-label="Model"><input id="key" type="password" placeholder="Your API key" autocomplete="off"></details>');
$('#prov').onchange=e=>$('#model').value=e.target.value=='g'?'gemini-3.8-flash':'claude-sonnet-5-6';
['മലയാളം','తెలుగు','ಕನ್ನಡ','हिन्दी'].forEach((n,i)=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>{$('#lang').value=i+2;$('#lang').onchange()};$('#log').before(b)});
async function ai(q){const key=$('#key').value.trim();if(!key)return line('Open AI settings and add your own API key first.');
 const sys=`You are a gentle health information assistant. Reply in ${t(0)}, in at most 4 short sentences. Do not diagnose or prescribe or give doses. For danger signs say call 108. Base first aid only on these notes:\n`+FA.map(f=>f[0]+': '+f[2]).join('\n'),g=$('#prov').value=='g',m=$('#model').value.trim();line('Thinking…');
 try{const r=await fetch(g?`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(m)}:generateContent`:'https://api.anthropic.com/v1/messages',{method:'POST',
  headers:g?{'content-type':'application/json','x-goog-api-key':key}:{'content-type':'application/json','x-api-key':key,'anthropic-version':'2023-06-01','anthropic-dangerous-direct-browser-access':'true'},
  body:JSON.stringify(g?{systemInstruction:{parts:[{text:sys}]},contents:[{role:'user',parts:[{text:q}]}]}:{model:m,max_tokens:1000,system:sys,messages:[{role:'user',content:q}]})});
  const j=await r.json();if(!r.ok)throw Error(j.error?.message||r.status);$('#log').lastChild.remove();bot(g?j.candidates[0].content.parts.map(x=>x.text||'').join(''):j.content.map(x=>x.text||'').join(''))}
 catch(e){line('AI request failed: '+e.message+'. AI works only in the downloaded version with a valid key and internet.')}}
const askAI=document.createElement('button');askAI.textContent='Ask AI';$('#send').after(askAI);
askAI.onclick=()=>{const q=$('#say').value.trim();if(!q)return;line(q,1);$('#say').value='';has(q.toLowerCase(),'chest|breath|unconscious|faint|chok|நெஞ்சு|மூச்சு')?bot(t(8)):ai(q)};

/* backend connection */
let token='',role='',pid=0,list=[],pending='';
async function api(path,body,method){const form=body instanceof FormData,r=await fetch('/api/'+path,{method:method||(body?'POST':'GET'),headers:{...(token&&{Authorization:'Bearer '+token}),...(body&&!form&&{'content-type':'application/json'})},body:form?body:body&&JSON.stringify(body)});
 const j=await r.json().catch(()=>({}));if(!r.ok)throw Error(typeof j.detail=='string'?j.detail:'Check the values you entered');return j}
const tell=e=>{$('#msg').textContent=e.message||e};
function use(id){const x=list.find(v=>v.id==id)||list[0];if(!x){p=null;pid=0;$('#rec').textContent='';$('#who').textContent='No patients yet';return}pid=x.id;$('#pick').value=pid;
 p={...x,records:x.records.map(r=>[r.date,r.title,`${r.detail} [${r.source}${r.verified_by?', verified by '+r.verified_by:''}]`,r.id])};render();
 $('#recs').textContent='';x.records.forEach(r=>$('#recs').add(new Option(r.date+' '+r.title,r.id)))}
async function refresh(id){list=await api('patients');$('#pick').textContent='';list.forEach(x=>$('#pick').add(new Option(x.name,x.id)));use(id||pid)}
$('#hist').insertAdjacentHTML('afterend','<div class="box"><p id="msg" aria-live="polite"></p><select id="pick" aria-label="Patient"></select><p><label>Upload report or prescription <input type="file" id="doc" accept=".pdf,.png,.jpg,.jpeg"></label></p><textarea id="ocr" rows="5" style="width:100%" placeholder="Extracted text appears here. Correct it, then press Save extracted text." hidden></textarea><button id="keep" hidden>Save extracted text</button><p><input id="dmail" placeholder="Doctor email"> <button id="share">Share with doctor</button> <button id="del">Delete patient</button></p><p><select id="recs" aria-label="Record"></select> <button id="orig">Download original</button> <button id="ver">Verify (doctor)</button></p></div>');
$('#lm').textContent='Patient: demo@medtrace.test. Doctor: doctor@medtrace.test. Password: Demo@1234';
const enter=async path=>{try{const r=await api(path,{email:$('#em').value,password:$('#pw').value});token=r.token;role=r.role;p=null;await refresh();login()}catch(e){$('#lm').textContent=e.message}};
$('#lf').onsubmit=e=>{e.preventDefault();enter('login')};
$('#lf').insertAdjacentHTML('beforeend',' <button type="button" id="reg">Create account</button>');$('#reg').onclick=()=>$('#lf').reportValidity()&&enter('register');
const leave=$('#out').onclick;$('#out').onclick=()=>{api('logout',{}).catch(()=>{});token='';p=null;list=[];$('#rec').textContent='';leave()};
$('#pick').onchange=e=>use(e.target.value);
$('#form').onsubmit=async e=>{e.preventDefault();const f=e.target,d=Object.fromEntries(new FormData(f));try{const r=await api('patients',{...d,age:+d.age,photo});await refresh(r.id);f.reset();photo='';show('history')}catch(x){alert(x.message)}};
record=async(title,detail,file='')=>{try{await api(`patients/${pid}/records`,{title,detail,file});await refresh();tell('Saved.')}catch(e){tell(e)}};
$('#add').onclick=()=>{const v=$('#note').value.trim();if(pid&&v){record('Note',v);$('#note').value=''}};
$('#doc').onchange=async e=>{const f=e.target.files[0];if(!f||!pid)return;const d=new FormData();d.append('file',f);tell('Reading the document…');try{const r=await api(`patients/${pid}/documents`,d);pending=r.file;$('#ocr').value=r.text;$('#ocr').hidden=$('#keep').hidden=false;tell('Check every value against the original before saving.')}catch(x){tell(x)}e.target.value=''};
$('#keep').onclick=async()=>{await record('Document',$('#ocr').value,pending);$('#ocr').hidden=$('#keep').hidden=true};
$('#share').onclick=()=>api(`patients/${pid}/share`,{doctor_email:$('#dmail').value}).then(()=>tell('Shared.'),tell);
let armed=0;$('#del').onclick=()=>{if(!armed){armed=1;tell('Press Delete patient again to remove all their data.');setTimeout(()=>armed=0,5000);return}armed=0;api('patients/'+pid,null,'DELETE').then(()=>{pid=0;refresh();tell('Deleted.')},tell)};
$('#ver').onclick=()=>api(`records/${$('#recs').value}/verify`,{}).then(()=>{refresh();tell('Verified.')},tell);
$('#orig').onclick=async()=>{const r=await fetch(`/api/records/${$('#recs').value}/file`,{headers:{Authorization:'Bearer '+token}});if(!r.ok)return tell('That record has no file.');const a=document.createElement('a');a.href=URL.createObjectURL(await r.blob());a.download=r.headers.get('content-disposition')?.split('"')[1]||'document';a.click()};
$('#chat details').remove();
ai=async q=>{line('Thinking…');try{const r=await api('ai',{question:q,language:t(0),notes:FA.map(f=>f[0]+': '+f[2]).join('\n')});$('#log').lastChild.remove();bot(r.emergency?t(8):r.answer)}catch(e){line(e.message)}};
askAI.onclick=()=>{const q=$('#say').value.trim();if(q){line(q,1);$('#say').value='';ai(q)}};
