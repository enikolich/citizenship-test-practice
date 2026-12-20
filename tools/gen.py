import json,sys,os,numpy as np,soundfile as sf,subprocess,time
from kokoro_onnx import Kokoro
L=json.load(open(sys.argv[1])); out=sys.argv[2]; only=sys.argv[3:] 
os.makedirs(out,exist_ok=True)
k=Kokoro('/home/user/tts/model.onnx','/home/user/tts/voices.bin')
SR=24000
def say(t,v,speed):
    s,sr=k.create(t,voice=v,speed=speed,lang='en-us'); assert sr==SR; return s
sil=lambda sec:np.zeros(int(SR*sec),dtype=np.float32)
t0=time.time()
for l in L:
    if only and str(l['n']) not in only: continue
    f=f"{out}/q{l['n']:03d}.mp3"
    if os.path.exists(f): continue
    x=np.concatenate([sil(.3),say(l['q'],'am_michael',0.92),sil(6.0),say(l['a'],'af_heart',0.95),sil(1.8)])
    sf.write('/tmp/clip.wav',x,SR)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/clip.wav','-ac','1','-b:a','48k',f],check=True)
    print(l['n'],round(len(x)/SR,1),round(time.time()-t0,1),flush=True)
