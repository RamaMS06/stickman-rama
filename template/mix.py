"""<FILM>: calm score + quiet foley, driven by events.json. Run: $SR/.venv/bin/python mix.py"""
import json,os,sys
import numpy as np,soundfile as sf
from scipy.signal import resample_poly
from scipy.ndimage import uniform_filter1d
SKILL=os.environ.get('SR',os.path.expanduser('~/.claude/skills/stickman-amar'));sys.path.insert(0,os.path.join(SKILL,'engine','audio'))
from sfx import SR,add,bp,lp,hp,noise,brown,norm,env_exp,t_,pop,whoosh,thump,rumble,compress,limit
HERE=os.path.dirname(os.path.abspath(__file__));E=json.load(open(os.path.join(HERE,'events.json')));DUR,EV=E['dur'],E['ev'];N=int(DUR*SR);at=lambda k:[e for e in EV if e['type']==k]
fx=np.zeros((N,2),np.float32)
for e in at('whoosh')+at('raise'):add(fx,whoosh(.5,.05),e['t'],1,0)
for e in at('ipop'):add(fx,pop(.1),e['t'],1,e.get('pan',0))
for e in at('drop'):add(fx,thump(.25,70),e['t'],1,0)
for e in at('pen'):add(fx,norm(bp(noise(.35),1800,5200))*np.sin(np.pi*t_(.35)/.35)**2*.04,e['t'],1,-.4)
for e in at('light')+at('card')+at('shine'):
 d=e.get('d',1.6);add(fx,norm(bp(noise(d),3500,8000))*np.sin(np.pi*t_(d)/d)**2*.03,e['t'],1,0)
# cinematic (STYLE.md §6b)
for e in at('rumble'):add(fx,rumble(e['d']+.3,.9),e['t'],1,0)
for e in at('impact'):
 d=1.6;tt=t_(d);add(fx,norm(np.sin(2*np.pi*42*tt*(1-.3*tt))*env_exp(d,.45)+.8*lp(noise(d),2200)*env_exp(d,.5)*np.minimum(1,tt/.02)),e['t'],1.3,0)
for e in at('under'):add(fx,norm(lp(brown(e['d']),260))*np.minimum(1,t_(e['d'])/.3)*.5,e['t'],1,0)
for e in at('bubbles'):
 for k in range(9):d=.12;add(fx,(np.sin(2*np.pi*(500+k*90)*t_(d)*(1+2*t_(d)))*env_exp(d,.03)*.35).astype(np.float32),e['t']+k*.06,1,-.3+k*.07)
for e in at('banner'):
 for k,f in enumerate((880,1109,1319)):add(fx,(np.sin(2*np.pi*f*t_(1.6))*np.exp(-t_(1.6)*3)*.18).astype(np.float32),e['t']+.4+k*.14,1,-.3+k*.3)
voice=np.zeros((N,2),np.float32)
for e in at('vo'):
 x,sr=sf.read(os.path.join(HERE,'voice',e['id']+'.wav'),dtype='float32');x=x.mean(1) if x.ndim>1 else x
 if sr!=SR:x=resample_poly(x,SR,sr).astype(np.float32)
 add(voice,compress(norm(hp(x,80),.7),.2,3.),e['t'],.707,0)
# score: soft piano chords, 68 BPM; drops out in every 'silence' event
hz=lambda m:440*2**((m-69)/12)
def piano(m,d=2.6,v=1.):
 tt=t_(d);f=hz(m);x=sum(np.sin(2*np.pi*f*k*tt)*np.exp(-tt*(1.6+1.3*k))/k**1.3 for k in(1,2,3,4));return lp(x*np.minimum(1,tt/.006),2600)*v
music=np.zeros((N,2),np.float32);B=60/68;BAR=4*B;CH=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]]
END=(at('banner') or [{'t':DUR}])[0]['t'];SIL=[(e['t']-.5,e['t']+e['d']) for e in at('silence')+at('rumble')+at('under')]
for b in range(int(END/BAR)+1):
 t0=b*BAR;ch=CH[b%4]
 if any(a<=t0<z for a,z in SIL):continue
 add(music,piano(ch[0]-12,4,.5),t0,1,-.15)
 for k,m in enumerate(ch[1:]):add(music,piano(m,3.2,.24),t0+.03*k,1,-.25+k*.25)
fo=np.ones(N,np.float32);fo[int((DUR-2)*SR):]=np.linspace(1,0,N-int((DUR-2)*SR));music*=fo[:,None]
mask=np.zeros(N,np.float32)
for e in at('vo'):a,b=int((e['t']-.2)*SR),int((e['t']+e['d']+.3)*SR);mask[max(0,a):min(N,b)]=1
music*=(1-.5*uniform_filter1d(mask,int(.3*SR)))[:,None]
rms=lambda x:np.sqrt(np.mean(x[np.abs(x).sum(1)>1e-4]**2)+1e-12);music*=(rms(voice)/rms(music))/10**(12/20)
FX_GAIN=.45;mixed=voice+music+fx*FX_GAIN;mixed=np.stack([limit(mixed[:,c],.9) for c in(0,1)],1);os.makedirs(os.path.join(HERE,'out'),exist_ok=True)
sf.write(os.path.join(HERE,'out','mix.wav'),mixed.astype(np.float32),SR);print('mix',mixed.shape,'peak',round(float(np.abs(mixed).max()),3))
