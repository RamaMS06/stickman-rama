// What-If Night — Stickman Ketenangan. One person, concrete worry, no heart.
const END={next:'Put the phone down.',handle:'NEW EVERY WEEK'};
const T_END=DUR,DUR_ALL=+(DUR+endingLength(END)).toFixed(2);window.DUR=DUR_ALL;
window.VO=IDS.map((id,i)=>({id,t:VT[i],d:VOICE.dur[id]}));
const SCRIPT=[[0,'empty',0],[cut(3),'heavy',1.6],[cut(7),'night',1.8],[cut(9),'calm',2.2]];
const SCENES_=[[0,s01],[cut(1),s02],[cut(2),s03],[cut(3),s04],[cut(4),s05],[cut(5),s06],[cut(6),s07],[cut(7),s08],[cut(8),s09],[cut(9),s10],[cut(10),s11],[cut(11),s12],[cut(12),s13],[cut(13),s14]];
const w=(i,k,s)=>[s,WT(i,k)];
const TITLES=[
 {out:cut(1),L:[{y:440,w:[w(0,1,'Still'),w(0,2,'replaying')]},{y:548,w:[w(0,3,'it.')],under:[VEND(0)]}]},
 {out:cut(2),L:[{y:440,w:[w(1,1,'That'),w(1,2,'one'),w(1,3,'text.')]},{y:548,w:[w(1,7,'What'),w(1,8,'did'),w(1,9,'they'),w(1,10,'mean?')],under:[VEND(1)]}]},
 {out:cut(3),L:[{y:440,w:[w(2,6,'What'),w(2,7,'if…')]},{y:548,w:[w(2,9,'Work'),w(2,10,'finds'),w(2,11,'out?')],under:[VEND(2)]}]},
 {out:cut(4),L:[{y:440,w:[w(3,0,'What'),w(3,5,'if')],strike:WT(3,6)},{y:548,w:[w(3,7,'I'),w(3,8,"can't"),w(3,9,'pay')]},{y:656,w:[w(3,10,'rent.')],under:[VEND(3)]}]},
 {out:cut(5),L:[{y:440,w:[w(4,1,'Every'),w(4,2,'night.')]},{y:548,w:[w(4,8,'Lights'),w(4,9,'off.')]},{y:656,w:[w(4,11,'Whole'),w(4,12,'movie.')],under:[VEND(4)]}]},
 {out:cut(6),L:[{y:440,w:[w(5,1,'Almost'),w(5,2,'none')]},{y:548,w:[w(5,3,'of'),w(5,4,'it')],strike:WT(5,5)},{y:656,w:[w(5,6,'ever'),w(5,7,'happens.')],under:[VEND(5)]}]},
 {out:cut(7),L:[{y:440,w:[w(6,8,'Over'),w(6,9,'90%')]},{y:548,w:[w(6,13,'never'),w(6,14,'came')]},{y:656,w:[w(6,15,'true.')],under:[VEND(6)]}]},
 {out:cut(8),L:[{y:440,w:[w(7,1,'Exhausted.')],under:[WT(7,3)]},{y:548,w:[w(7,5,'Storms'),w(7,6,'that')]},{y:656,w:[w(7,7,'never'),w(7,8,'showed'),w(7,9,'up.')],under:[VEND(7)]}]},
 {out:cut(9),L:[{y:440,w:[w(8,1,'Here’s'),w(8,2,'what'),w(8,3,'changed.')]},{y:548,w:[w(8,6,'Stop'),w(8,7,'the'),w(8,8,'argument.')],under:[VEND(8)]}]},
 {out:cut(10),L:[{y:440,w:[w(9,1,'Protection'),w(9,10,'from')]},{y:548,w:[w(9,13,'worry'),w(9,15,'grief.')],under:[VEND(9)]}]},
 {out:cut(11),L:[{y:440,w:[w(10,1,'What’s'),w(10,6,'written.')]},{y:548,w:[w(10,13,'Rely'),w(10,14,'on'),w(10,15,'Him.')],under:[VEND(10)]}]},
 {out:cut(12),L:[{y:440,w:[w(11,1,'Stop'),w(11,2,'the'),w(11,3,'thoughts.')],strike:WT(11,5)},{y:548,w:[w(11,7,'Hand'),w(11,8,'them'),w(11,9,'over.')],under:[VEND(11)]}]},
 {out:cut(13),L:[{y:440,w:[w(12,1,'Phone'),w(12,4,'face'),w(12,5,'down.')],under:[WT(12,5)]},{y:548,w:[w(12,7,'Tomorrow'),w(12,8,'can'),w(12,9,'wait.')],under:[VEND(12)]}]},
 {out:T_END-.1,L:[{y:440,w:[w(13,1,'2:47'),w(13,5,'still'),w(13,6,'awake.')]},{y:548,w:[w(13,9,'Clock’s'),w(13,10,'not'),w(13,11,'winning.')],strike:WT(13,12)},{y:656,w:[w(13,13,'Goodnight.')],under:[VEND(13)]}]}
];
const THV=+(new URLSearchParams(location.search).get('v')||1);
function thumbnail(){
 if(THV===1){thumbBackdrop('light');room(0,1,1);const p=seatedPhone(0,.28);const J=person(BED,p,'n',1);phoneAt(J.aR[1][0]+25,J.aR[1][1]-15,72,1,.65);glowSpot(J.aR[1][0]+25,J.aR[1][1]-15,110,.45,'255,226,160',0);thumbTitle([['Brain at 3 AM.',false],['Storm: none.',true]],430,116,'WHAT-IF NIGHT');watermark(0);
 }else{thumbBackdrop('dark');room(0,1,0);const p=seatedPhone(0,.38);const J=person(BED,p,'n',1);phoneAt(J.aR[1][0]+25,J.aR[1][1]-15,82,1,.8);glowSpot(J.aR[1][0]+25,J.aR[1][1]-15,135,.55,'255,226,160',0);bagWorries(770,1080,270,1,3);thumbTitle([['What if',false],['what if?',true]],430,124,'WHAT-IF NIGHT');watermark(1);}
}
function render(t){const night=mood(t,SCRIPT);paper();let k=0;for(let i=0;i<SCENES_.length;i++)if(t>=SCENES_[i][0])k=i;SCENES_[k][1](t);living(t,TITLES);subtitle(t);if(ending(t,T_END,END))return;watermark(t>=T_END?night*(1-fade(t,T_END,T_END+.4)):night);}
window.render=SCENE==='thumb'?thumbnail:render;if(SCENE==='thumb')window.DUR=1;
window.EV=[...window.VO.map(v=>({t:v.t,type:'vo',id:v.id,d:v.d})),...SUBS.map(c=>({t:c.t0,type:'sub',t1:c.t1,text:c.text})),...SCENES_.slice(1).map(x=>({t:x[0],type:'whoosh'})),...['v02','v03','v04','v05','v06','v07'].map((id,i)=>({t:VT[i+1]+.3,type:'ipop',pan:-.35+i*.14})),{t:VT[7]+.1,type:'silence',d:1.2},{t:VT[9]+.2,type:'raise'},{t:VT[9]+.5,type:'light',d:2.2},{t:VT[10]+.3,type:'card'},{t:VT[10]+1.4,type:'shine'},{t:VT[10]+4.5,type:'shine'},{t:VT[12]+1.3,type:'drop'},{t:T_END,type:'banner'},...TITLES.flatMap(b=>b.L.flatMap(l=>[l.strike,l.under&&l.under[0]].filter(x=>x!=null).map(t=>({t,type:'pen'}))))].sort((a,b)=>a.t-b.t);
Promise.all(['600 40px Jost','500 40px Jost','56px AmiriQuran'].map(f=>document.fonts.load(f,f.includes('Amiri')?'وَأَمَّا':'A')).concat([WMI.decode().catch(()=>0),WMC.decode().catch(()=>0)])).then(()=>{render(0);window.READY=true;});
