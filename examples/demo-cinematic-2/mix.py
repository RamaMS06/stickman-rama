"""Cinematic test 2 (the sea closes): voice + low drone + rumble + impact + muffled underwater + bubbles + card shimmer."""
import json,os,sys
import numpy as np,soundfile as sf
from scipy.signal import resample_poly
LIB=os.environ.get('LIB',os.path.expanduser('~/lemo-opuscar'));sys.path.insert(0,os.path.join(LIB,'core','audio'))
from sfx import SR,add,bp,lp,hp,noise,brown,norm,env_exp,t_,whoosh,thump,rumble,compress,limit
HERE=os.path.dirname(os.path.abspath(__file__));E=json.load(open(os.path.join(HERE,'events.json')));DUR,EV=E['dur'],E['ev'];N=int(DUR*SR);at=lambda k:[e for e in EV if e['type']==k]
fx=np.zeros((N,2),np.float32)
for e in at('whoosh'):add(fx,whoosh(.6,.05),e['t'],1,0)
for e in at('pen'):add(fx,norm(bp(noise(.35),1800,5200))*np.sin(np.pi*t_(.35)/.35)**2*.05,e['t'],1,-.4)
for e in at('rumble'):add(fx,rumble(e['d']+.3,.9),e['t'],1,0)
for e in at('impact'):
 d=1.6;tt=t_(d);boom=np.sin(2*np.pi*42*tt*(1-.3*tt))*env_exp(d,.45);wash=lp(noise(d),2200)*env_exp(d,.5)*np.minimum(1,tt/.02)
 add(fx,norm(boom+.8*wash),e['t'],1.3,0)
for e in at('under'):
 d=e['d'];add(fx,norm(lp(brown(d),260))*np.minimum(1,t_(d)/.3)*.5,e['t'],1,0)
for e in at('bubbles'):
 for k in range(9):
  d=.12;f=500+k*90;b=np.sin(2*np.pi*f*t_(d)*(1+2*t_(d)))*env_exp(d,.03)*.35;add(fx,b.astype(np.float32),e['t']+k*.06,1,-.3+k*.07)
for e in at('card')+at('shine'):
 d=1.6;add(fx,norm(bp(noise(d),3500,8000))*np.sin(np.pi*t_(d)/d)**2*.04,e['t'],1,0)
voice=np.zeros((N,2),np.float32);T_UNDER=at('under')[0]['t']
for e in at('vo'):
 x,sr=sf.read(os.path.join(HERE,'voice',e['id']+'.wav'),dtype='float32');x=x.mean(1) if x.ndim>1 else x
 if sr!=SR:x=resample_poly(x,SR,sr).astype(np.float32)
 add(voice,compress(norm(hp(x,80),.7),.2,3.),e['t'],.707,0)
# score: a low held drone (D minor) that drops out under the rumble (near-silence before the hit), back muffled under water
tt=t_(DUR);drone=sum(np.sin(2*np.pi*f*tt)*a for f,a in((73.4,.5),(110,.3),(146.8,.18),(174.6,.1)))*(.6+.4*np.sin(2*np.pi*.15*tt))
r0=at('rumble')[0]['t'];env=np.ones(N,np.float32);env*=np.clip(1-(tt-(r0-.3))/.5,0,1)*(tt<T_UNDER)+(tt>=T_UNDER)*np.clip((tt-T_UNDER-.6)/1.5,0,1)*.7
env*=np.minimum(1,tt/1.2);env[int((DUR-1.5)*SR):]*=np.linspace(1,0,N-int((DUR-1.5)*SR))
music=np.stack([lp(drone*env,900)]*2,1).astype(np.float32)
rms=lambda x:np.sqrt(np.mean(x[np.abs(x).sum(1)>1e-4]**2)+1e-12);music*=(rms(voice)/rms(music))/10**(12/20)
FX_GAIN=.5;mixed=voice+music+fx*FX_GAIN;mixed=np.stack([limit(mixed[:,c],.9) for c in(0,1)],1);os.makedirs(os.path.join(HERE,'out'),exist_ok=True)
sf.write(os.path.join(HERE,'out','mix.wav'),mixed.astype(np.float32),SR);print('mix',mixed.shape,'peak',round(float(np.abs(mixed).max()),3))
