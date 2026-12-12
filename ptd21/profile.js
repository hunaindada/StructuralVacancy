const $=id=>document.getElementById(id), dayID=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'America/Chicago'}),day=dayID()
let log=JSON.parse(localStorage.ptdLog||'{}'),player=localStorage.ptdPlayer||crypto.randomUUID()
localStorage.ptdPlayer=player
const record=()=>index===today?'d'+day:'p'+index
function streak(){
let date=Date.parse(day),s=0
if(!log['d'+day])date-=86400000
while(log['d'+new Date(date).toISOString().slice(0,10)]?.win){s++;date-=86400000}
return s
}
function finished(win){
if(!log[record()]){
log[record()]={win,n:bids.length,bids:[...bids],i:index}
localStorage.ptdLog=JSON.stringify(log)
}
}
async function board(){
let rows=Object.values(log),wins=rows.filter(r=>r.win)
$('metrics').innerHTML='<div>'+rows.length+'<small>Played</small></div><div>'+wins.length+'<small>Won</small></div><div>'+streak()+'<small>Day streak</small></div>'
$('rankings').textContent='Loading…'
$('enter').hidden=!log['d'+day]?.win
$('nickname').value=localStorage.ptdName||''
if(!$('scores').open)$('scores').showModal()
try{let res=await fetch('/ptd21-scores?day='+day);if(!res.ok)throw 0
let data=await res.json()
$('rankings').innerHTML=data.length?data.map((r,i)=>'<div class="attempt row"><small>'+String(i+1).padStart(2,'0')+'</small><b>'+r.handle+'</b><span>'+r.n+' bid'+(r.n>1?'s':'')+' · '+r.err.toFixed(2)+'% off</span></div>').join(''):'No scores yet. Win today’s deal to post the first one.'
}catch{$('rankings').textContent='Live scores unavailable. Your stats are saved on this device.'}}
$('enter').onsubmit=async e=>{
e.preventDefault();let handle=$('nickname').value
try{let res=await fetch('/ptd21-scores',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({day,player,handle,bids:log['d'+day].bids})})
if(!res.ok)throw 0
localStorage.ptdName=handle;await board();$('msg').textContent='Score posted.'
}catch{$('msg').textContent='Could not post. Check your connection or refresh for today’s deal.'}}
function cardText(){
return 'Price the Deal v2.1 · '+deal[0]+' · '+deal[2]+'\n'+(Math.abs(bids.at(-1)-deal[12])<=deal[12]*.03+.000001?'Awarded in '+bids.length+'/5':'Missed in 5')+'\n'+bids.map(n=>Math.abs(n-deal[12])<=deal[12]*.03+.000001?'🟩':n<deal[12]?'⬆️':'⬇️').join('')+'\nCan you beat me?'
}
async function shareCard(){
let c=document.createElement('canvas');c.width=1200;c.height=1000;let g=c.getContext('2d')
g.fillStyle='#121b1c';g.fillRect(0,0,1200,1000)
let k=Math.min(1200/canvas.width,600/canvas.height)
g.drawImage(canvas,(1200-canvas.width*k)/2,135,canvas.width*k,canvas.height*k)
g.fillStyle='#ffcf93';g.font='72px Instrument';g.fillText('Price the Deal v2.1',50,92);g.font='30px Mono';g.fillText('@StructuralVac',875,80)
g.font='46px G';g.fillStyle='white';g.fillText(deal[0]+'  /  '+deal[2],50,810,1100)
g.fillStyle='#ffcf93';g.font='64px Instrument';g.fillText(cardText().split('\n')[1],50,925)
bids.forEach((n,i)=>{g.fillStyle=Math.abs(n-deal[12])<=deal[12]*.03+.000001?'#87efbf':'#ffcb86';g.font='55px Arial';g.fillText(Math.abs(n-deal[12])<=deal[12]*.03+.000001?'✓':n<deal[12]?'↑':'↓',690+i*90,922)})
let file=new File([await new Promise(r=>c.toBlob(r))],'Price-the-Deal.png',{type:'image/png'})
let text=cardText()+'\n'+location.origin+location.pathname+(index===4?'#nashville':'')
if(navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],text});return}catch(e){if(e.name==='AbortError')return}}
let a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
function checkDay(){if(dayID()!==day)location.reload()}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkDay()});setInterval(checkDay,30000)
