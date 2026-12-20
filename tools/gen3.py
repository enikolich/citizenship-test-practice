import json,sys,os,re,numpy as np,soundfile as sf,subprocess
from kokoro_onnx import Kokoro
Q=json.load(open('/home/user/citizenship-app/q.json')); out=sys.argv[1]
LOCAL={23:['Maria Cantwell','Patty Murray'],29:['Suzan DelBene'],38:['Donald Trump','Donald J. Trump','Trump'],39:['JD Vance','James David Vance','Vance'],57:['John Roberts','John G. Roberts, Jr.'],61:['Bob Ferguson'],62:['Olympia'],30:['Mike Johnson','Johnson']}
def clean(s):
    s=re.sub(r'\[.*?\]','',s); s=re.sub(r'\(\d+\)','',s); s=s.replace('(','').replace(')','').replace('“','').replace('”','').replace('’',"'")
    s=s.replace('JD ','J D ')
    return re.sub(r'\s+',' ',s).strip().rstrip('.')+'.'
os.makedirs(out,exist_ok=True)
k=Kokoro('/home/user/tts/model.onnx','/home/user/tts/voices.bin');SR=24000
sil=lambda s:np.zeros(int(SR*s),dtype=np.float32)
def w(f,x):
    if os.path.exists(f):return
    sf.write('/tmp/c3.wav',x,SR);subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/c3.wav','-ac','1','-b:a','48k',f],check=True)
say=lambda t:k.create(t,voice='af_heart',speed=0.95,lang='en-us')[0]
w(out+'/../fb-correct2.mp3',np.concatenate([sil(.2),say('Correct.'),sil(.25)]))
w(out+'/../fb-missed.mp3',np.concatenate([sil(.2),say('Missed. The correct answer is:'),sil(.15)]))
w(out+'/../fb-missed-n.mp3',np.concatenate([sil(.2),say('Missed. Correct answers include:'),sil(.15)]))
tot=0
for q in Q:
    for i,a in enumerate(LOCAL.get(q['n'],q['a'])):
        w(f"{out}/q{q['n']:03d}-{i}.mp3",np.concatenate([sil(.1),say(clean(a)),sil(.35)]));tot+=1
    print(q['n'],tot,flush=True)
