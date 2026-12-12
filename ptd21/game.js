const deals=[
['Houston, TX','Southeast / Pasadena','Crane-served manufacturing','1975 / 2012',28,100,1,9,9,9.5,400,160,122,'The long lease protects near-term income. When it rolls, the pool of users who need a crane is smaller.'],
['Dallas, TX','Garland','Small bay','1986',18,91,16,1.7,8.4,10.2,460,100,124,'Short leases let you reset rents quickly. Vacancy and turnover costs eat into that upside.'],
['Phoenix, AZ','West Valley','Bulk distribution','2021',36,100,1,6.2,7.95,9.25,824,500,131,'One tenant supports the entire rent roll. The long term delays access to higher market rents.'],
['Denver, CO','Aurora','Industrial flex','1999',22,86,7,2.4,12,14,350,200,153,'Vacant space can drive income growth, but office buildouts can be expensive to reconfigure.']]
deals.push(...additions)
deals.forEach((d,i)=>d[12]=model(d,i).price)
const order=[...Array.from({length:16},(_,i)=>i+4),0,24,1,20,21,22,23,25,2,3,26,27,28,29]
const today=order[((Math.floor(Date.parse(new Date().toLocaleDateString('sv-SE',{timeZone:'America/Chicago'})+'T00:00:00Z')/86400000)-Math.floor(Date.UTC(2026,11,12)/86400000))%30+30)%30]
let deal,index,bids,done
const money=n=>'$'+n.toLocaleString('en-US',{maximumFractionDigits:2}),cap=(n,r=deal[8])=>(r*deal[5]/n).toFixed(1)+'%'
function loadDeal(i){
index=i;deal=deals[i];bids=JSON.parse(localStorage.getItem('v21-'+record())||'[]')
let [m,l,p,y,h,o,t,w,r,mr,a,b]=deal
city.textContent=(i===today?'Today · ':'')+m+' · '+l;product.textContent=p;dims.textContent=a+'′ × '+b+'′ · '+(a*b).toLocaleString()+' SF'
document.querySelector('.data').innerHTML=['Built','Clear','Occupancy','Tenants','WALT','Rent · NNN','Market · NNN','NOI / SF','Office','Loading'].map((key,j)=>'<div><small>'+key+'</small>'+[String(y).replace(' / ','/'),h+'′'+(i?'':' hook'),o+'%',t,w.toFixed(1)+' yrs','$'+r.toFixed(2),'$'+mr.toFixed(2),'$'+(r*o/100).toFixed(2),finishes[i]+"%",h>=24?"Dock":"Grade"][j]+'</div>').join('')
price.value='';price.setCustomValidity('');inside=false;roof.textContent='Inside';paint();plan=false;view.textContent='Plan';angle=.82;tilt=.76;moveTo(.49,.57)
}
function paint(){
let target=deal[12],win=n=>Math.abs(n-target)<=target*.03+.000001,won=bids.some(win),lo=Math.max(0,...bids.filter(n=>n<target)),hi=Math.min(Infinity,...bids.filter(n=>n>target)),max=Math.max(400,Math.ceil(Math.max(...bids)/100)*100)
done=won||bids.length===5; if(done)finished(won)
active.hidden=done;count.textContent='Bid '+(bids.length+1)+' / 5'
let old=document.querySelector('.scale b')?.style.cssText||'left:0;width:100%';document.querySelector('.scale').innerHTML='<b style="'+old+'"></b>'+Array.from({length:5},(_,j)=>'<span style="left:'+j*25+'%">'+money(max*j/4)+'</span>').join('')+bids.map(n=>'<u style="left:'+n/max*100+'%"></u>').join('')
let bar=document.querySelector('.scale b');void bar.offsetWidth;requestAnimationFrame(()=>{bar.style.left=(done?target:lo)/max*100+'%';bar.style.width=done?'5px':(Math.min(hi,max)-lo)/max*100+'%'})
document.querySelector('.range').textContent=done?'Traded at '+money(target)+' / SF':bids.length?'Still in play · '+money(lo)+' to '+(isFinite(hi)?money(hi):money(max)+'+'):'Price per SF'
historyList.innerHTML=Array.from({length:5},(_,j)=>{
let n=bids[j],delta=Math.abs(n/target-1)
return '<div class="row attempt"><small>0'+(j+1)+'</small>'+(n?'<b>'+money(n)+'</b><small>'+cap(n)+' cap</small><span>'+(win(n)?'Awarded':(delta<.06?'Hot':delta<.15?'Warm':'Cold')+' · '+(n<target?'Higher ↑':'Lower ↓'))+'</span>':'<small>Bid '+(j+1)+'</small><small>···</small>')+'</div>'}).join('')
result.innerHTML=done?'<div class=verdict><small>'+(won?'Deal awarded · '+bids.length+' / 5':bids.at(-1)>target?'Overbid · 5 / 5':'Outbid · 5 / 5')+'</small><h2>'+money(target)+' / SF</h2></div><p>'+money(target*deal[10]*deal[11])+' · '+cap(target)+' cap · '+cap(target,deal[9])+' at market rent</p><p>'+deal[13]+'</p><button class=primary onclick="next()">Next deal →</button> <button onclick="shareCard()">Share card</button> <button onclick="resetDeal()">Replay</button> '+(index===today&&won?'<button onclick="board()">Daily rankings</button>':'<button onclick="loadDeal(today)">Today</button>')+explain(index,deal):''
}
function next(){loadDeal(order[(order.indexOf(index)+1)%30]);window.scrollTo(0,0)}
function resetDeal(){localStorage.removeItem('v21-'+record());loadDeal(index)}
document.querySelector('form').onsubmit=e=>{e.preventDefault();let n=Number(price.value);if(done)return;if(!/^\d+(\.\d{1,2})?$/.test(price.value)||n<=0||n>9999){price.setCustomValidity('Enter a positive price up to $9,999.');price.reportValidity();return}
if(!bids.length)trackGame("game_start");bids.push(n);localStorage.setItem('v21-'+record(),JSON.stringify(bids));price.value='';price.blur();paint();if(done)trackGame("game_end");cue(Math.abs(n-deal[12])<=deal[12]*.03+.000001);historyList.children[bids.length-1].classList.add('new');if(!plan&&!inside)moveTo(.38+.06*bids.length,.54)}
price.oninput=()=>price.setCustomValidity('')
let modal=document.querySelector('dialog')
markets.onclick=()=>{
choices.innerHTML='<button onclick="modal.close();loadDeal(today)">Today · '+deals[today][0]+'</button>'+order.map((i,j)=>{
const d=deals[i]
return ([0,16,24].includes(j)?'<h3 style="margin-top:22px">'+({0:'Southeast',16:'Texas',24:'Other markets'})[j]+'</h3>':'')+'<button onclick="modal.close();loadDeal('+i+');window.scrollTo(0,0)">'+d[0]+' · '+d[1]+'<br><small>'+d[2]+' · '+(d[10]*d[11]).toLocaleString()+' SF</small></button>'}).join('')
modal.showModal();modal.scrollTop=0}
loadDeal(location.hash==="#nashville"?4:today)

function trackGame(name){
try{
if(localStorage.getItem('sv-skip')||navigator.webdriver||!['structuralvacancy.com','www.structuralvacancy.com'].includes(location.hostname))return
const payload={t:'event',name,vid:localStorage.getItem('ptd-vid'),day:Math.round((Date.parse(day)-Date.UTC(2026,10,10))/86400000)+1,deal:100+index,mode:index===today?'daily':'practice'}
if(name==='game_end')Object.assign(payload,{won:Math.abs(bids.at(-1)-deal[12])<=deal[12]*.03+.000001,bids:bids.length,first:Math.round(bids[0])})
navigator.sendBeacon('/api/e',JSON.stringify(payload))
}catch{}
}
