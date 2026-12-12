let film=true,dusk=true,roadTime=0
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function styleMode(name){document.body.className=name;film=name==='film';draw()}
light.onclick=()=>{dusk=!dusk;light.textContent=dusk?'Day':'Dusk';draw()}
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
let inside=false;roof.onclick=()=>{inside=!inside;roof.textContent=inside?"Exterior":"Inside";moveTo(plan?0:.42,plan?Math.PI/2:inside?.97:.57)}
let angle=.49,tilt=.57,plan=false,drag,frame
function draw(){
legend.textContent=inside?'Teal office'+(deal[5]<100?' · Amber vacancy':''):'↔ Drag to rotate'
const {width:w,height:h}=canvas.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1)
if(canvas.width!==Math.floor(w*d)||canvas.height!==Math.floor(h*d)){canvas.width=w*d;canvas.height=h*d}ctx.setTransform(d,0,0,d,0,0)
let W=deal[10],D=deal[11],H=deal[4]+4,A=W+90,L=D+168,c=Math.cos(angle),s=Math.sin(angle),v=Math.sin(tilt),k=Math.min(w*.92/(A*c+L*s),(h-118)/((A*s+L*c)*v+26))
if(film)k*=plan?1:1.1;ctx.translate(w/2,h/2+26);ctx.scale(k,k)
function pt(x,z,y){x-=W/2;z-=D/2+42;return [x*c-z*s,(x*s+z*c)*v-y*Math.cos(tilt)]}
function poly(col,...points){ctx.fillStyle=col;ctx.beginPath();for(let p of points)ctx.lineTo(...p);ctx.closePath();ctx.fill()}
function flat(x,z,y,a,b,col){poly(col,pt(x,z,y),pt(x+a,z,y),pt(x+a,z+b,y),pt(x,z+b,y))}
function front(x,z,y,a,b,col){poly(col,pt(x,z,y),pt(x+a,z,y),pt(x+a,z,y+b),pt(x,z,y+b))}
function side(x,z,y,a,b,col){poly(col,pt(x,z,y),pt(x,z+a,y),pt(x,z+a,y+b),pt(x,z,y+b))}
function box(x,z,y,a,b,l,top,f='#9aaab3',r='#637986'){front(x,z+b,y,a,l,f);side(x+a,z,y,b,l,r);flat(x,z,y+l,a,b,top)}
function shadow(x,z,y,a,b,l){if(film)l*=dusk?2:1.3;poly('#13253944',pt(x,z,y),pt(x+a,z,y),pt(x+a+l,z+l*.48,y),pt(x+a+l,z+b+l*.48,y),pt(x+l,z+b+l*.48,y),pt(x,z+b,y))}
if(film){
let arid=/Phoenix|Denver/.test(deal[0]),grass=arid?'#a7987f':'#647459'
flat(-6000,-6000,-12,12000,12000,grass)
let seed=31+index,rand=()=>((seed=seed*16807%2147483647)/2147483647)
for(let x=-1400;x<W+1400;x+=320)for(let z=-1250;z<D+1250;z+=240){let [px,py]=pt(x+160,z+120,0);if(Math.abs(px)>w/(2*k)+260||Math.abs(py)>h/(2*k)+280)continue;
if(x<W+95&&x+320>-100&&z<D+220&&z+240>-100)continue
flat(x,z,-9,317,238,'#596161')
flat(x+9,z+9,-8,300,220,'#808580')
let a=140+rand()*125,b=65+rand()*80
shadow(x+20,z+20,-7,a,b,32)
box(x+20,z+20,-7,a,b,22,rand()>.5?'#a7aba6':'#878f8c','#747873','#565f60')
for(let j=0;j<6;j++)box(x+29+rand()*(a-25),z+28+rand()*(b-22),15,13,8,4,'#c1c4bd')
for(let j=0;j<4;j++)tree(x+15+j*68,z+210,j)
}
for(let x=-900;x<W+900;x+=25){tree(x,-77,Math.floor(rand()*20));if(x%100)tree(x,D+228,5)}
for(let z=-900;z<D+900;z+=26)tree(-135,z,2)
flat(-110,-2800,-4,50,5600,'#444e50')
flat(-4000,D+136,-3,8000,67,'#454e51')
for(let z of [139,201,168,170])flat(-4000,D+z,-2,8000,1,z>140&&z<190?'#c8a261':'#c1c5ba')
for(let x=-1800;x<W+1800;x+=24)for(let z of [153,185])flat(x,D+z,-2,11,1,'#cbcfc6')
for(let j=0;j<10;j++){
let dir=j%2?1:-1,x=((j*283+roadTime*dir+50000)%2200)-800,z=D+(dir===1?190:142),a=j%3?16:44
shadow(x,z,0,a,8,8)
box(x,z,0,a,8,a>20?10:4,['#b5b8b2','#e6dfcb','#364248','#ab5a40'][j%4],'#727977','#333c40')
if(a>20)box(x+(dir>0?a:-9),z,0,9,8,8,'#c07344','#78442c')
else box(x+4,z,4,8,8,2,'#899595','#202a2e')
}
}else{
for(let i=-40;i<110;i++){flat(i*24,-1000,0,.48,3000,'#fff4');flat(-1000,i*24,0,3000,.48,'#fff4')}
}
ctx.shadowColor='#233d5066';ctx.shadowBlur=17*d;ctx.shadowOffsetY=13*d
flat(-45,-42,-10,A,L,'#425666');ctx.shadowColor='transparent'
box(-45,-42,-10,A,L,10,'#75808a','#536471','#354854')
flat(-41,-38,.1,A-8,L-8,'#a9bb94')
flat(-31,-29,.2,W+62,D+132,'#586674')
flat(-16,-16,.3,W+32,D+87,'#b8bfc0')
for(let x=0;x<W;x+=24)flat(x,D,.4,.5,71,'#a0aaae')
for(let z=0;z<70;z+=22)flat(-16,D+z,.4,W+32,.5,'#a0aaae')
for(let x=-35;x<W+30;x+=24)flat(x,D+87,.4,12,1.3,'#f9d38c')
for(let x=0;x<W;x+=11)flat(x,D+49,.5,.8,19,'#faf9ef')
function tree(x,z,j){
if(deal[0].includes(', FL')&&j%2===0){
box(x,z,0,1.6,1.6,23,'#a38a5a')
for(let l=0;l<7;l++){let a=l*6.28/7,u=Math.cos(a),q=Math.sin(a);poly(l%2?'#618546':'#395c39',pt(x,z,24),pt(x+u*6-q*3,z+q*6+u*3,26),pt(x+u*13,z+q*13,20),pt(x+u*6+q*3,z+q*6-u*3,26))}
return}
shadow(x-6,z-6,.4,12,12,11);box(x-1,z-1,0,2,2,10,'#544839')
for(let [u,q,y,r,col] of [[0,0,12,8,'#355e53'],[-2,0,15,7,'#598363'],[-3,-1,18,5,'#94ae63']]){
let [a,b]=pt(x+u,z+q,y+j%4);ctx.beginPath();ctx.arc(a,b,r,0,7);ctx.fillStyle=col;ctx.fill()}
}
for(let i=0;i<D;i+=25)tree(-37,i,i)
shadow(0,0,.6,W,D,H)
box(0,0,0,W,D,H,'#d9e0df','#e2ded2','#889aa6')
for(let x=0;x<W;x+=3)front(x,D,0,.48,H,'#9ba5a680')
for(let z=0;z<D;z+=3)side(W,z,0,.55,H,'#45576577')
side(W,0,H-6,D,4,'#b84220');front(0,D,H-6,W,4,film?['#316678','#8f4a37','#465b4e','#c28d48'][index%4]:'#f76730')
for(let x=6;x<W-15;x+=(deal[6]>10?24:deal[2].includes("Bulk")?18:46)){
let vacant=x>=W*deal[5]/100
front(x,D,0,15,16,'#253949');front(x+1,D,1,13,14,vacant?'#26343a':dusk?'#cbb591':'#8d9da2')
for(let y=2;y<15;y+=2)front(x+1,D,y,13,.55,'#26394566')
box(x-1,D,16,17,2,1,'#fff','#445665')
if(deal[4]>=24)box(x,D,0,15,3,3,'#36444c','#202427');for(let a of [x-1,x+16])box(a,D+2,0,1,1,4,'#fff','#ffc244')
}
for(let z=8;z<D-10;z+=22)side(W,z,8,15,5,'#2c4958')
if(inside){
let base=H+1,n=deal[6],occ=W*deal[5]/100,sw=occ/n
flat(0,0,base,W,D,'#708896')
for(let j=0;j<n;j++){
let x=j*sw,officeW=Math.min(sw*.94,Math.max(16,sw*.58)),depth=D*finishes[index]/100*sw/officeW,bound=D-depth
flat(x,1,base,sw-1,D-2,j%2?'#8ea4a7':'#98b0b4')
for(let a=x+5;a<x+sw-11;a+=26)for(let z=8;z<(a<x+officeW?bound:D)-23;z+=38){
box(a,z,base,9,18,4,'#d8b68a','#927354','#554b3f')
flat(a,z+8,base+4,9,1,'#fff7db')
}
flat(x,D-depth,base,officeW,depth,'#69d4cc')
for(let a=x+2;a<x+officeW-6;a+=12)for(let z=bound+3;z<D-7;z+=12){
box(a,z,base,6,3,2,'#fff2cf')
box(a+2,z+4,base,2,2,2,'#334b57')
}
box(x,bound,base,officeW,1,5,'#f7eee1')
box(x+officeW-1,bound,base,1,depth*.72,5,'#f7eee1')
if(j)box(x,0,base,1.5,D,7,'#fff')
}
if(occ<W){
flat(occ,0,base,W-occ,D,'#393e40')
box(occ,0,base,2,D,7,'#ffb347')
for(let z of [1,D-3])flat(occ,z,base,W-occ,2,'#ffb347')
flat(W-2,0,base,2,D,'#ffb347')
}
if(!index){
for(let z of [10,D-15])box(3,z,H+10,W-6,4,4,'#fcd971','#cb811b')
box(W*.57,8,H+14,13,D-12,8,'#ffcd39','#bc7620','#e79415')
box(W*.57-4,D*.52,H+22,20,15,5,'#465563')
}

}else{
flat(3,3,H+.1,W-6,D-6,'#b6c2c7')
flat(5,5,H+.2,W-10,D-10,parseInt(deal[3])<1990?'#bdbbb0':'#e9eae5')
for(let x=10;x<W;x+=parseInt(deal[3])<1990?5:14)flat(x,4,H+.3,.68,D-8,'#bdc9ce')
for(let z=18;z<D-14;z+=42)for(let x=22;x<W-25;x+=49){
shadow(x,z,H+.4,15,8,4);box(x,z,H+.5,15,8,3,'#fafaf7')
flat(x+2,z+1,H+3.6,11,6,'#7d98a4')
}
for(let x=38;x<W-20;x+=100){
shadow(x,D-38,H+.4,14,12,8);box(x,D-38,H+.5,14,12,6,'#fff','#83959d','#52697a')
flat(x+2,D-36,H+6.6,9,8,'#445362')
}
}
if(!inside){box(0,D,0,55,15,17,'#fafafa','#283e4b','#394f60')
for(let x=2;x<53;x+=7)front(x,D+15,3,6,10,'#779aa8')
box(-1,D+14,14,57,4,2,'#e9eeed','#ff642c')}
if(deal[4]>=24)for(let x=deal[6]>10?85:103;x<W-12;x+=deal[6]>10?216:deal[2].includes("Bulk")?54:138){
shadow(x,D+1,1,11,45,14);box(x,D+1,2,11,44,12,'#fff','#b8c5cd','#9cacb9')
box(x,D+46,1,11,10,10,'#ff874f','#e95a25','#a83e22');front(x+1,D+56,6,9,4,'#293c4e')
}
for(let i=0;i<W/11-1;i++)if(i%10<6&&i%4&&deal[4]<24){
let x=11*i+2,z=D+51;shadow(x,z,1,7,15,5);box(x,z,1,7,15,3,['#e8ebef','#ff7232','#1b3141','#b1c3ce','#fdfaf2'][i%5],'#394859');box(x,z+3,4,7,8,2,'#c4d0d5','#29404e')
}
if(film){
flat(W*.71,D+103,.8,35,36,'#636b6a')
for(let x=0;x<W*deal[5]/100&&!inside;x+=48){
front(x+2,D,H-9,4,2,dusk?'#ffdd87':'#485358')
if(dusk)poly('#ffca6044',pt(x,D,0),pt(x+8,D,0),pt(x+18,D+28,0),pt(x-10,D+28,0))
}
}
for(let i=0;i<D;i+=28)tree(W+37,i,i)
for(let i=-30;i<W+40;i+=31)if(i<W*.66||i>W*.8)tree(i,D+113,i)
if(film){
ctx.setTransform(d,0,0,d,0,0)
let g=ctx.createLinearGradient(0,0,w,h)
g.addColorStop(0,dusk?'#ef915455':'#ffcf7b44');g.addColorStop(1,dusk?'#172856aa':'#10304b33')
ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
if(dusk&&!inside)for(let x=15;x<W*deal[5]/100;x+=80){
let [a,b]=pt(x,D,12);a=a*k+w/2;b=b*k+h/2+26
let glow=ctx.createRadialGradient(a,b,0,a,b,24*k)
glow.addColorStop(0,'#ffe8aa');glow.addColorStop(.15,'#ffb14299');glow.addColorStop(1,'#ff971100')
ctx.fillStyle=glow;ctx.fillRect(a-24*k,b-24*k,48*k,48*k)
}
}
}
function moveTo(a,b){if(reduced){angle=a;tilt=b;draw();return}cancelAnimationFrame(frame);function tick(){angle+=(a-angle)*.14;tilt+=(b-tilt)*.14;draw();if(Math.abs(angle-a)+Math.abs(tilt-b)>.002)frame=requestAnimationFrame(tick)}tick()}
canvas.onpointerdown=e=>{cancelAnimationFrame(frame);canvas.setPointerCapture(e.pointerId);drag=[e.clientX,angle]}
canvas.onpointermove=e=>{if(drag){angle=Math.max(.01,Math.min(1.55,drag[1]+(e.clientX-drag[0])*.006));draw()}}
canvas.onlostpointercapture=()=>drag=null
view.onclick=()=>{plan=!plan;view.textContent=plan?'3D':'Plan';moveTo(plan?0:.49,plan?Math.PI/2:inside?.97:.57)}
window.onresize=draw

new ResizeObserver(draw).observe(canvas);let visible=true;new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(canvas);if(!reduced)setInterval(()=>{if(film&&visible&&!document.hidden&&!drag&&!document.querySelector("dialog[open]")){roadTime=performance.now()*.036;draw()}},70)
