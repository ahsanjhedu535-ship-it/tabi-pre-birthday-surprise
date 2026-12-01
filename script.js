const $ = (id) => document.getElementById(id);
const birthday = new Date(2026, 11, 16, 0, 0, 0);
function updateCountdown(){
  const now = new Date(); let diff = birthday - now;
  if(diff <= 0){$('countdownMessage').textContent = "It's your day, Tabi! Happy Birthday! ♡"; diff = 0;}
  const d=Math.floor(diff/86400000), h=Math.floor(diff%86400000/3600000), m=Math.floor(diff%3600000/60000), s=Math.floor(diff%60000/1000);
  $('days').textContent=String(d).padStart(2,'0');$('hours').textContent=String(h).padStart(2,'0');$('minutes').textContent=String(m).padStart(2,'0');$('seconds').textContent=String(s).padStart(2,'0');
}
updateCountdown();setInterval(updateCountdown,1000);

const reasons=[
 ["Your smile","It has a way of making a day feel lighter."],["Your kindness","You make people feel seen and cared for."],
 ["Your strength","You keep going, even when things get difficult."],["Your laughter","It is one of the loveliest sounds."],
 ["Your heart","You have so much warmth to share."],["Your uniqueness","There is nobody quite like you."],
 ["Your dreams","The world deserves to see you achieve them."],["Your presence","You make ordinary moments memorable."],
 ["Your honesty","It makes your friendship feel real."],["Your courage","You are capable of more than you know."],
 ["Your little ways","Even the smallest things make you special."],["Your energy","You bring your own kind of sunshine."],
 ["Your patience","You have a beautiful way of understanding."],["Your hope","You remind others to look forward."],
 ["Simply being you","You never need a reason to be celebrated."]
];
const symbols=["♡","✿","✦","☀","❀","☆","୨୧","✧"];
$('reasonsGrid').innerHTML=reasons.map((r,i)=>`<button class="reason-card"><span class="symbol">${symbols[i%symbols.length]}</span><b>${r[0]}</b><small>${r[1]}</small></button>`).join('');
document.querySelectorAll('.reason-card').forEach(c=>c.addEventListener('click',()=>c.classList.toggle('open')));

$('giftBox').addEventListener('click',()=>{$('giftBox').classList.add('open');$('giftMessage').hidden=false;$('giftHint').textContent="A little message, wrapped just for you ♡";confetti(90)});
$('giftConfetti').addEventListener('click',()=>confetti(130));

const wishes=["May every dream find its way to you. ♡","May your days be full of laughter.","May you always feel appreciated.","May beautiful surprises find you.","May your heart stay light and hopeful."];
$('balloonField').innerHTML=wishes.map((w,i)=>`<button class="balloon" aria-label="Reveal wish ${i+1}" data-wish="${w}">${["♡","✦","✿","☆","♡"][i]}</button>`).join('');
document.querySelectorAll('.balloon').forEach(b=>b.addEventListener('click',()=>{ $('balloonWish').textContent=b.dataset.wish;b.classList.add('popped');setTimeout(()=>{b.classList.remove('popped')},1700);confetti(25)}));

$('unlockButton').addEventListener('click',()=>{const v=$('secretInput').value.trim().toLowerCase();$('secretResult').textContent=v==="tabi"?"You are appreciated more than words can say. Keep smiling, little star. ♡":"Not quite! Try the little nickname you know so well. ♡";if(v==="tabi")confetti(55)});
$('secretInput').addEventListener('keydown',e=>{if(e.key==="Enter")$('unlockButton').click()});

function setCandles(lit){document.querySelectorAll('.candle').forEach(c=>c.classList.toggle('lit',lit))}
$('blowButton').addEventListener('click',()=>{setCandles(false);$('cakeMessage').textContent="Wish made? May it come true, Tabi! ♡";confetti(110)});
$('relightButton').addEventListener('click',()=>{setCandles(true);$('cakeMessage').textContent="Make a wish that makes your heart happy. ✨"});

let slideTimer=null,slideIndex=0;const slides=["assets/tabi-photo-1.png","assets/tabi-photo-2.png"];
$('slideshowToggle').addEventListener('click',()=>{if(slideTimer){clearInterval(slideTimer);slideTimer=null;$('slideshowToggle').textContent="Start slideshow ▶";return}
$('slideshowToggle').textContent="Pause slideshow ❚❚";slideTimer=setInterval(()=>{slideIndex=(slideIndex+1)%slides.length;$('slideshowImage').src=slides[slideIndex]},2200)});

document.querySelectorAll('[data-lightbox]').forEach(b=>b.addEventListener('click',()=>{$('lightboxImage').src=b.dataset.lightbox;$('lightbox').hidden=false}));
$('closeLightbox').addEventListener('click',()=>{$('lightbox').hidden=true});
$('lightbox').addEventListener('click',e=>{if(e.target===$('lightbox'))$('lightbox').hidden=true});

let audioCtx=null, musicOn=false, musicTimer=null, noteIndex=0;
const melody=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,523.25,659.25,783.99,1046.5,880,783.99,659.25,587.33];
function playNote(){
 if(!musicOn||!audioCtx)return;
 const osc=audioCtx.createOscillator(),gain=audioCtx.createGain();
 osc.type='sine';osc.frequency.value=melody[noteIndex++%melody.length];
 gain.gain.setValueAtTime(.0001,audioCtx.currentTime);gain.gain.exponentialRampToValueAtTime(.075,audioCtx.currentTime+.04);gain.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+.48);
 osc.connect(gain);gain.connect(audioCtx.destination);osc.start();osc.stop(audioCtx.currentTime+.5);
}
$('musicToggle').addEventListener('click',async()=>{
 if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();
 if(audioCtx.state==='suspended')await audioCtx.resume();
 musicOn=!musicOn;
 if(musicOn){playNote();musicTimer=setInterval(playNote,520);$('musicLabel').textContent="Music on";$('musicToggle').setAttribute('aria-label','Pause birthday music')}
 else{clearInterval(musicTimer);$('musicLabel').textContent="Music off";$('musicToggle').setAttribute('aria-label','Play birthday music')}
});

function toast(msg){$('toast').textContent=msg;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),2600)}
$('shareButton').addEventListener('click',async()=>{const data={title:"A little surprise for Tabi ♡",text:"A pre-birthday surprise made with love for Tabi!",url:location.href};try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(location.href);toast("Surprise link copied! Share it with Tabi ♡")}}catch(e){toast("You can copy this page link from your browser.")}});
$('heartButton').addEventListener('click',()=>{confetti(55);toast("Sending a whole lot of love to Tabi! ♡")});
$('fireworksButton').addEventListener('click',()=>{confetti(240);toast("This celebration is all for you, Tabi! ✨")});

function confetti(count=80){
 const canvas=$('confettiCanvas'),ctx=canvas.getContext('2d');canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.scale(devicePixelRatio,devicePixelRatio);
 const pieces=Array.from({length:count},()=>({x:Math.random()*innerWidth,y:-20-Math.random()*innerHeight*.4,vx:(Math.random()-.5)*4,vy:2+Math.random()*4,size:3+Math.random()*6,rot:Math.random()*6,spin:(Math.random()-.5)*.2,color:["#e99abb","#f5c8d9","#d5a56f","#b77ca7","#fff"][Math.floor(Math.random()*5)]}));
 let frame=0;function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);pieces.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.rot+=p.spin;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle=p.color;ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size*1.5);ctx.restore()});frame++;if(frame<150)requestAnimationFrame(draw);else ctx.clearRect(0,0,innerWidth,innerHeight)}draw();
}
$('downloadCard').addEventListener('click',()=>{
 const c=document.createElement('canvas');c.width=1200;c.height=1500;const x=c.getContext('2d');
 const g=x.createLinearGradient(0,0,1200,1500);g.addColorStop(0,'#fff1f7');g.addColorStop(1,'#f1c9dc');x.fillStyle=g;x.fillRect(0,0,1200,1500);
 x.strokeStyle='#c18aa5';x.lineWidth=8;x.strokeRect(45,45,1110,1410);
 x.textAlign='center';x.fillStyle='#a34f79';x.font='46px Georgia';x.fillText('A LITTLE PRE-BIRTHDAY SURPRISE',600,250);
 x.fillStyle='#71345d';x.font='italic 100px Georgia';x.fillText('For Tabi ♡',600,560);
 x.fillStyle='#86566e';x.font='42px Georgia';x.fillText('May your days be filled with joy,',600,760);x.fillText('your dreams come true, and your',600,830);x.fillText('smile never fade.',600,900);
 x.fillStyle='#a34f79';x.font='italic 60px Georgia';x.fillText('16 December 2026',600,1110);
 x.font='italic 54px Georgia';x.fillText('With love, Ahsan ♡',600,1290);
 const a=document.createElement('a');a.download='For-Tabi-Birthday-Card.png';a.href=c.toDataURL('image/png');a.click();toast('Your birthday card is ready! ♡');
});
window.addEventListener('resize',()=>{const c=$('confettiCanvas');c.width=innerWidth*devicePixelRatio;c.height=innerHeight*devicePixelRatio});
