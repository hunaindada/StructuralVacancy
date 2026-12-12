let ac,bus,muted=localStorage.ptdMute==='1'
function statusAudio(){sound.textContent=muted?'Sound off':'Sound on';sound.setAttribute('aria-pressed',String(!muted))}
statusAudio()
function wake(){
if(muted||!window.AudioContext)return
if(!ac){
ac=new AudioContext();bus=ac.createGain();bus.connect(ac.destination)
const b=ac.createBuffer(1,ac.sampleRate*4,ac.sampleRate),a=b.getChannelData(0)
for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
let src=ac.createBufferSource(),filter=ac.createBiquadFilter(),vol=ac.createGain()
src.buffer=b;src.loop=true;filter.frequency.value=330;vol.gain.value=.035
src.connect(filter).connect(vol).connect(bus);src.start()
const lfo=ac.createOscillator(),amp=ac.createGain();lfo.frequency.value=.11;amp.gain.value=210;lfo.connect(amp).connect(filter.frequency);lfo.start()
}
if(ac.state==='suspended')ac.resume().catch(()=>{})
}
function tone(hz,delay=0,len=.1,g=.06){
if(!ac||muted)return
let o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+delay
o.frequency.value=hz;v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+.009);v.gain.exponentialRampToValueAtTime(.0001,t+len)
o.connect(v).connect(bus);o.start(t);o.stop(t+len+.01)
}
sound.onclick=()=>{muted=!muted;localStorage.ptdMute=muted?'1':'0';wake();if(bus)bus.gain.value=muted?0:1;statusAudio();tone(550)}
for(const e of ['pointerdown','keydown'])document.addEventListener(e,event=>{if(event.target!==sound)wake()},{passive:true})
document.addEventListener('click',e=>{if(e.target.closest('button'))tone(840,0,.06,.032)})
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():wake()})
function cue(win){let notes=done?(win?[330,415,494,660,988]:[294,220,147]):Array.from({length:bids.length},(_,j)=>220+bids.length*36+j*20);notes.forEach((n,i)=>tone(n,.04+i*.085,done?.5:.12,.075))}
