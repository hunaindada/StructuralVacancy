const prices=[122,130,140,166,178,164,136,187,200,182,293,273,101,112,131,86,54,113,107,143,171,121,128,132,140,123,236,306,124,284],rotation=[4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,0,24,1,20,21,22,23,25,2,3,26,27,28,29];
const json=(data,status=200)=>Response.json(data,{status,headers:{'cache-control':'no-store'}})
async function scores(req,env){
const day=new Date().toLocaleDateString('sv-SE',{timeZone:'America/Chicago'})
const i=rotation[((Date.parse(day)-Date.UTC(2026,11,12))/86400000%30+30)%30],target=prices[i]
try{
await env.DB.prepare('CREATE TABLE IF NOT EXISTS ptd21_daily_scores (day TEXT NOT NULL, player TEXT NOT NULL, handle TEXT NOT NULL, n INTEGER NOT NULL, err REAL NOT NULL, posted INTEGER NOT NULL, PRIMARY KEY(day,player));').run()
if(req.method==='GET'){
const {results}=await env.DB.prepare('SELECT handle,n,err FROM ptd21_daily_scores WHERE day=? ORDER BY n,err,posted LIMIT 25').bind(day).all()
return json(results)
}
if(req.method!=='POST'||!req.headers.get('content-type')?.includes('application/json'))return json({},405)
let {day:submitted,handle,player,bids}=await req.json()
if(day!==submitted||typeof player!=='string'||!/^[-a-f0-9]{36}$/.test(player)||typeof handle!=='string'||!/^\w{2,16}$/.test(handle)||!Array.isArray(bids)||bids.length<1||bids.length>5||bids.some(n=>typeof n!=='number'||n<=0||n>9999||Math.abs(n*100-Math.round(n*100))>.000001))return json({},400)
if(bids.findIndex(n=>Math.abs(n-target)<=target*.03+.000001)!==bids.length-1)return json({},400)
const key=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(day+player))),n=>n.toString(16).padStart(2,'0')).join('')
await env.DB.prepare('INSERT INTO ptd21_daily_scores VALUES(?,?,?,?,?,?) ON CONFLICT(day,player) DO UPDATE SET handle=excluded.handle').bind(day,key,handle,bids.length,Math.abs(bids.at(-1)-target)*100/target,Date.now()).run()
return json({ok:true})
}catch{return json({error:'Scores unavailable'},503)}
}

export const onRequest=({request,env})=>scores(request,env)
