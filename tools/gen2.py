import json,sys,os,numpy as np,soundfile as sf,subprocess
from kokoro_onnx import Kokoro
L=json.load(open(sys.argv[1])); out=sys.argv[2]
os.makedirs(out,exist_ok=True)
k=Kokoro('/home/user/tts/model.onnx','/home/user/tts/voices.bin')
SR=24000
sil=lambda s:np.zeros(int(SR*s),dtype=np.float32)
def w(f,x):
    if os.path.exists(f):return
    sf.write('/tmp/c2.wav',x,SR);subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/c2.wav','-ac','1','-b:a','48k',f],check=True)
say=lambda t,v,s:k.create(t,voice=v,speed=s,lang='en-us')[0]
for t,f in [('Correct!','fb-correct'),('Not quite.','fb-wrong'),("I didn't hear an answer.",'fb-none')]:
    w(f'{out}/{f}.mp3',np.concatenate([sil(.2),say(t,'af_heart',1.0),sil(.4)]))
for l in L:
    w(f"{out}/q{l['n']:03d}-q.mp3",np.concatenate([sil(.3),say(l['q'],'am_michael',0.92),sil(.2)]))
    w(f"{out}/q{l['n']:03d}-a.mp3",np.concatenate([sil(.2),say(l['a'],'af_heart',0.95),sil(1.5)]))
    print(l['n'],flush=True)
