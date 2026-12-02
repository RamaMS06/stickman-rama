// What-If Night — concrete worry, one person, no heart.
const GY = 1330, MT = 880;
function win(x,y,w,h,a,day=0){g.save();g.globalAlpha*=a;g.strokeStyle=C.ink;g.lineWidth=5;rrect(x,y,w,h,6);g.fillStyle=mix(C.paper,'#FFE3B0',day*.8);g.fill();g.stroke();g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2,y+h);g.moveTo(x,y+h/2);g.lineTo(x+w,y+h/2);g.stroke();if(day>.1){g.save();g.globalAlpha*=day*.5;g.fillStyle='#FFD58A';g.beginPath();g.arc(x+w*.65,y+h*.3,w*.12,0,TAU);g.fill();g.restore();}g.restore();}
const SA = (t, i0, i1) => fade(t, i0 ? cut(i0) : 0, (i0 ? cut(i0) : 0) + .4) * (i1 == null ? 1 : fadeOut(t, cut(i1) - .3, cut(i1)));
const BED = {x:330, gy:GY, S:400, prof:true, face:1};
function room(t,a,day=0){
  win(690,620,190,240,a,day);
  g.save(); g.globalAlpha*=a; g.strokeStyle=C.ink; g.lineWidth=5; g.fillStyle=C.paper;
  // Bed: mattress, pillow, folded blanket, frame, legs. The figure sits on this, not on an abstract line.
  rrect(70,900,510,210,12); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(70,1010); g.lineTo(580,1010); g.stroke();
  rrect(105,850,160,68,18); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(340,905); g.quadraticCurveTo(405,950,500,910); g.lineTo(500,1010); g.lineTo(340,1010); g.closePath(); g.fillStyle=mix(C.paper,C.tint,.35); g.fill(); g.stroke();
  g.beginPath();g.moveTo(105,1010);g.lineTo(105,GY);g.moveTo(545,1010);g.lineTo(545,GY);g.stroke();
  // Nightstand, lamp, alarm clock, and a cold cup establish the late-night setting.
  rrect(700,990,190,180,8);g.fillStyle=C.paper;g.fill();g.stroke();
  g.beginPath();g.moveTo(740,1000);g.lineTo(740,1160);g.stroke();
  icon('lamp',815,930,105,{a,lw:5});
  g.save();g.globalAlpha*=day>.2?0.15:0.75;const gr=g.createRadialGradient(815,930,0,815,930,180);gr.addColorStop(0,'rgba(255,220,150,.55)');gr.addColorStop(1,'rgba(255,220,150,0)');g.fillStyle=gr;g.fillRect(635,750,360,360);g.restore();
  clockFace(775,1060,66,a,47); icon('cup',855,1080,42,{a,mode:'hot',lw:4});
  // Curtain folds and a small moon keep the window from reading as a generic square.
  g.strokeStyle=C.mute;g.lineWidth=3;for(let i=0;i<4;i++){g.beginPath();g.moveTo(675+i*18,600);g.lineTo(660+i*18,875);g.stroke();g.moveTo(895-i*18,600);g.lineTo(910-i*18,875);g.stroke();}
  g.restore(); ground(40,1040,GY+2,a);
}
function clockFace(x,y,s,a,mins=47){
  g.save();g.globalAlpha*=a;g.strokeStyle=C.ink;g.lineWidth=5;g.fillStyle=C.paper;g.beginPath();g.arc(x,y,s/2,0,TAU);g.fill();g.stroke();
  for(let i=0;i<12;i++){const q=i*TAU/12;g.beginPath();g.moveTo(x+Math.cos(q)*s*.38,y+Math.sin(q)*s*.38);g.lineTo(x+Math.cos(q)*s*.44,y+Math.sin(q)*s*.44);g.stroke();}
  const q=(mins/60)*TAU- Math.PI/2;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(-Math.PI/2)*s*.28,y+Math.sin(-Math.PI/2)*s*.28);g.moveTo(x,y);g.lineTo(x+Math.cos(q)*s*.34,y+Math.sin(q)*s*.34);g.stroke();g.restore();
}
function digital(x,y,a,txt='2:47'){g.save();g.globalAlpha*=a;rrect(x-100,y-42,200,84,12);g.fillStyle=C.paper;g.fill();g.strokeStyle=C.ink;g.lineWidth=4;g.stroke();text(txt,x,y+19,{size:42,w:600,col:C.ink,align:'center',track:1});g.restore();}
function phoneChat(x,y,w,h,a,fx=0,fy=0,seen=true){phoneCard(0,0,x,y,w,h,fx,fy,(sx,sy,sw,sh,aa)=>{text('MESSAGES',sx+25,sy+45,{size:24,w:600,col:C.mute,track:2,a:aa});bubble(sx,sy+85,sw,'Hey, can we talk?',false,aa,{bw:300});bubble(sx,sy+175,sw,'k.',true,aa,{bw:110});if(seen)text('Seen 9:12 PM',sx+sw-25,sy+270,{size:24,w:500,col:C.mute,align:'right',a:aa});},a);}
function phoneAt(x,y,s,a,glow=0){phoneSmall(x,y,s,a,glow,0);}
function raincoat(x,y,s,a){g.save();g.globalAlpha*=a;g.strokeStyle=C.ink;g.lineWidth=5;g.fillStyle=C.paper;g.beginPath();g.moveTo(x-s*.25,y-s*.45);g.lineTo(x-s*.5,y+s*.35);g.lineTo(x-s*.28,y+s*.38);g.lineTo(x-s*.16,y-s*.05);g.lineTo(x-s*.12,y+s*.65);g.lineTo(x+s*.12,y+s*.65);g.lineTo(x+s*.16,y-s*.05);g.lineTo(x+s*.28,y+s*.38);g.lineTo(x+s*.5,y+s*.35);g.lineTo(x+s*.25,y-s*.45);g.closePath();g.fill();g.stroke();g.beginPath();g.moveTo(x,y-s*.4);g.lineTo(x,y+s*.55);g.moveTo(x-s*.18,y-s*.2);g.lineTo(x+s*.18,y-s*.2);g.stroke();g.restore();}
function desk(x,y,w,a){g.save();g.globalAlpha*=a;g.strokeStyle=C.ink;g.lineWidth=5;g.fillStyle=C.paper;rrect(x,y,w,34,6);g.fill();g.stroke();g.beginPath();g.moveTo(x+35,y+34);g.lineTo(x+35,y+160);g.moveTo(x+w-35,y+34);g.lineTo(x+w-35,y+160);g.stroke();g.restore();}
function envelope(x,y,w,a){g.save();g.globalAlpha*=a;g.strokeStyle=C.ink;g.lineWidth=4;g.fillStyle=C.paper;rrect(x-w/2,y-w*.32,w,w*.64,8);g.fill();g.stroke();g.beginPath();g.moveTo(x-w/2,y-w*.32);g.lineTo(x,y+w*.12);g.lineTo(x+w/2,y-w*.32);g.stroke();text('DUE',x,y+10,{size:w*.13,w:600,col:C.red,align:'center',a});g.restore();}
function wallet(x,y,s,a){icon('wallet',x,y,s,{a,lw:5,mode:'empty'});text('£  0.00',x,y+80,{size:24,w:600,col:C.red,align:'center',a});}
function worryCard(x,y,s,a,kind){g.save();g.globalAlpha*=a;g.translate(x,y);g.rotate(-.04);rrect(-s/2,-s*.35,s,s*.7,12);g.fillStyle=C.paper;g.fill();g.strokeStyle=C.ink;g.lineWidth=4;g.stroke();g.restore(); if(kind==='WORK'){icon('briefcase',x,y-10,s*.38,{a,lw:4});text('WORK',x,y+s*.27,{size:20,w:600,col:C.mute,align:'center',track:2,a});} else if(kind==='RENT'){icon('house',x,y-10,s*.38,{a,lw:4});text('RENT',x,y+s*.27,{size:20,w:600,col:C.mute,align:'center',track:2,a});} else {icon('talk',x,y-10,s*.38,{a,lw:4});text('THEY KNOW',x,y+s*.27,{size:18,w:600,col:C.mute,align:'center',track:1,a});}}
function thoughtBubble(x,y,s,a){g.save();g.globalAlpha*=a;g.strokeStyle=C.mute;g.lineWidth=4;g.setLineDash([8,10]);g.beginPath();g.arc(x,y,s,0,TAU);g.stroke();g.setLineDash([]);text('what if…',x,y+14,{size:34,w:600,col:C.ink,align:'center'});g.restore();}
function bagWorries(x,y,s,a,n=3){icon('bag',x,y,s,{a,lw:6});[['WORK',-s*.5],['RENT',0],['PEOPLE',s*.5]].slice(0,n).forEach(([k,dx],i)=>worryCard(x+dx,y-s*.9-i*8,s*.7,a,k));}
function s01(t){let a=SA(t,0,1);room(t,a,0);clockFace(250,740,210,a);digital(250,1050,a);phoneAt(470,1100,75,a,.6);person(BED,seat(idle(3,t)), 'n',a);}
function s02(t){let a=SA(t,1,2);room(t,a,0);const p=seatedPhone(t,.35);const J=person(BED,p,'n',a);phoneAt(J.aR[1][0]+25,J.aR[1][1]-15,58,a,.7);phoneChat(660,560,350,500,a,J.aR[1][0]+25,J.aR[1][1]-15);g.save();g.globalAlpha*=a;g.strokeStyle=C.mute;g.lineWidth=3;g.setLineDash([6,8]);g.beginPath();g.moveTo(J.aR[1][0]+25,J.aR[1][1]-15);g.lineTo(660,1060);g.stroke();g.setLineDash([]);g.restore();}
function s03(t){let a=SA(t,2,3);room(t,a,0);desk(610,1060,390,a);const p=idle(3,t);p.head=.18;p.lean=.1;p.la=-.45;p.lb=2.2;p.ra=.5;p.rb=2.4;const J=person({x:330,gy:GY,S:390},p,'n',a);icon('laptop',780,1010,210,{a,lw:6});g.save();g.globalAlpha*=a;g.strokeStyle=C.red;g.lineWidth=3;rrect(700,930,160,48,6);g.stroke();text('1 new email',780,963,{size:22,w:600,col:C.red,align:'center',a});g.restore();icon('cup',635,1020,55,{a,mode:'hot',lw:4});thoughtBubble(740,700,150,a);}
function s04(t){let a=SA(t,3,4);room(t,a,0);desk(600,1080,400,a);envelope(720,1010,145,a);wallet(875,1015,100,a);icon('briefcase',660,1030,90,{a,lw:5});bagWorries(440,1130,300,a,2);const p=idle(3,t);p.head=.18;p.lean=.13;p.la=-.5;p.lb=2.3;p.ra=.5;p.rb=2.4;person({x:250,gy:GY,S:380},p,'n',a);g.save();g.globalAlpha*=a;g.strokeStyle=C.ink;g.lineWidth=3;g.setLineDash([8,10]);g.beginPath();g.moveTo(440,850);g.quadraticCurveTo(530,760,630,860);g.stroke();g.setLineDash([]);g.restore();}
function s05(t){let a=SA(t,4,5);room(t,a,0);g.save();g.globalAlpha*=a;g.strokeStyle=C.mute;g.lineWidth=3;g.setLineDash([10,14]);for(let i=0;i<5;i++){g.beginPath();g.arc(580+i*80,700+(i%2)*35,90,0,TAU);g.stroke();}g.setLineDash([]);g.restore();phoneAt(760,1110,72,a,.55);const p=lyingPose(t);lieSit(330,1200,340,p,0,t,a);g.save();g.globalAlpha*=a;g.strokeStyle=C.mute;g.lineWidth=3;g.beginPath();g.moveTo(500,960);g.quadraticCurveTo(650,840,820,920);g.stroke();g.restore();}
function s06(t){let a=SA(t,5,6);room(t,a,0);const k=pop(t,WT(5,6));worryCard(350,720,240,a*k,'WORK');worryCard(610,850,240,a*k,'RENT');worryCard(850,720,240,a*k,'PEOPLE');text('almost none',540,1120,{size:48,w:600,col:C.ink,align:'center',a:fade(t,WT(5,1),WT(5,2))});const p=idle(3,t);p.head=-.12;p.lean=.12;person({x:540,gy:GY,S:330},p,'n',a);}
function s07(t){let a=SA(t,6,7);room(t,a,0);for(let i=0;i<8;i++){const k=pop(t,VT[6]+.3+i*.35);if(t>VT[6]+.3+i*.35) worryCard(180+(i%4)*220,650+Math.floor(i/4)*220,150,a*k,i%3===0?'WORK':i%3===1?'RENT':'PEOPLE');}person({x:540,gy:GY,S:340},idle(3,t),'n',a);}
function s08(t){let a=SA(t,7,8);room(t,a,0);raincoat(520,1060,260,a);g.save();g.globalAlpha*=a;g.strokeStyle=C.ink;g.lineWidth=5;g.beginPath();g.arc(780,1080,120,Math.PI,TAU);g.stroke();g.restore();text('CLEAR SKY',780,900,{size:28,w:600,col:C.mute,align:'center',track:3,a});person({x:260,gy:GY,S:350},idle(3,t),'n',a);}
function s09(t){let a=SA(t,8,9);room(t,a,0);bagWorries(540,1120,350,a,3);const p=idle(3,t);p.head=.25;p.lean=.18;person({x:260,gy:GY,S:370},p,'n',a);}
function s10(t){let a=SA(t,9,10),up=ease(seg(t,VT[9],VT[9]+1));room(t,a,1);lightFall(t,540,520,GY,400,VT[9]+.4,a);const p=dua(idle(3,t),up);person({x:540,gy:GY,S:400},p,'n',a);}
const CARD={cite:'QUR’AN · SURAH AT-TAWBAH · 9:51',y:400,rows:[{ar:['قُل لَّن يُصِيبَنَآ إِلَّا مَا كَتَبَ ٱللَّهُ لَنَا','هُوَ مَوْلَىٰنَا ۚ وَعَلَى ٱللَّهِ فَلْيَتَوَكَّلِ ٱلْمُؤْمِنُونَ'],en:['“Say, Never will we be struck except by what Allah has','decreed for us; He is our protector.”'],at:VT[10]+.3}]};
function s11(t){let a=SA(t,10,11);room(t,a,1);lightFall(t,540,520,GY,400,VT[10]+.3,a);person({x:540,gy:GY,S:390},dua(idle(3,t),ease(seg(t,VT[10],VT[10]+1))), 'n',a);ayahCard(t,VT[10]+.2,fadeOut(t,cut(11)-.6,cut(11)-.1),CARD);}
function s12(t){let a=SA(t,11,12);room(t,a,1);desk(610,1080,390,a);phoneAt(790,1030,76,a,0);g.save();g.globalAlpha*=a;g.strokeStyle=C.ink;g.lineWidth=4;g.beginPath();g.moveTo(750,1015);g.lineTo(830,1015);g.stroke();g.restore();bagWorries(440,1160,300,a,0);const p=idle(3,t);p.head=-.08;p.lean=0;person({x:300,gy:GY,S:380},p,'n',a);}
function s13(t){let a=SA(t,12,13);room(t,a,1);desk(610,1080,390,a);phoneAt(790,1030,76,a,0);g.save();g.globalAlpha*=a;g.strokeStyle=C.tint;g.lineWidth=3;g.beginPath();g.moveTo(300,1170);g.lineTo(520,1170);g.stroke();g.restore();const p=idle(3,t);p.head=-.05;person({x:400,gy:GY,S:380},p,'n',a);}
function s14(t){let a=SA(t,13),day=fade(t,cut(13)+.2,cut(13)+2);room(t,a,day);digital(250,1040,a);const p=idle(3,t);p.head=-.14;p.lean=0;person({x:520,gy:GY,S:390},p,'n',a);lightFall(t,690,560,GY,350,VT[13]+.7,a*.55);}
