
// PUT YOUR LETTER BETWEEN THE ` MARKS
const LETTER=`My Kuchu Puchuuu, 

It has been a long year. A very, very long year filled with countless arguments, endless love, care, laughter, tears and memories. We have had our moments of hardship and our moments of pure happiness. There were days when things felt difficult, days when we didn't understand each other, and days when all we needed was a little more patience and love. But through it all, here we are. Another year has come to an end, and I still have you. And honestly, that is one of the biggest blessings I could ever ask for.

I started this journey with you in 2024, and now, as we prepare to step into 2027, I can't help but look back at how far we have come. But the truth is, my love for you began long before our journey officially started. The love in my heart was born in 2021, and somehow, life brought us together in 2024. Since then, you have made my life so much more beautiful than it ever was before. You have given me memories I will carry forever, happiness I never knew I could feel, and a kind of love that I never want to lose. I look forward to spending all the years of my life with you. I genuinely cannot imagine a future where you aren't in it.

You are a gorgeous gift from Allah, one of the most precious and special people in my life. You are the person I love with my entire heart and soul. Sometimes I wish I could open up my heart and let you see just how much love is sitting inside it for you, because words will never be enough to explain it.

I know I am not always the best girlfriend. I know there may be girls who seem a hundred times better than me, girls who might do certain things better or who might seem like better options. I know I cannot be like everyone else, and I don't want to pretend that I am perfect. But there is one thing I will never question, and that is the love I have for you. My love for you is genuine. It has never been fake, and it never will be. I may have flaws, I may make mistakes, and I may not always know how to express myself properly, but please never mistake my imperfections for a lack of love. I love you more than I could ever put into words.

My whole life changed when you came into it, and it changed in the most beautiful way. You became someone I could laugh with, cry to, talk to about absolutely anything and share even the smallest details of my day with. I am so comfortable with you that I never feel the need to hide parts of myself. I want you to know my thoughts, my silly gossip, my random stories, my worries and every little thing that happens in my life. From my side, I want there to be no walls between us. I want us to always feel like two people who can tell each other anything without fear of being judged.

I am truly sorry for the times I have hurt you. I am sorry for the moments when my words made you feel bad, for the times I didn't understand you, and for anything you may have silently kept in your heart because you didn't know how to tell me. I am sorry for the times I could have been a better girlfriend but fell short. I wish I could go back and hold you through every moment when I made you feel anything less than loved. I cannot change the past, but I can promise to keep learning, growing and trying to love you better every single day.

And please, always remember this: you can come to me with anything. Any problem, any worry, any sadness, any mistake, any situation you don't know how to handle. You never have to feel that you need to face everything alone. My doors will always be open to you. Not just today, not just this year, but for as long as I am here. Even when life gets difficult, even when we disagree, even when you feel like the whole world is against you, I want you to know that you have me.

You are my safe place, my comfort, my best friend, my one and only life partner. In this life and, In Sha Allah, in the next one too. You are the person I want beside me through every stage of life. I want to celebrate your achievements, comfort you after your disappointments, listen to your endless stories, laugh at the most ridiculous things with you and grow old knowing that I got to experience life with you.

Thank you. Thank you for coming into my life and making it so beautiful. Thank you for being loyal to me and making me feel like I am the one you choose. Thank you for all the love, time and attention you give me every single day. Thank you for supporting me, guiding me and making sure I don't lose my way. Thank you for listening to me yap and yap and somehow still finding the patience to listen to even more. Thank you for comforting me when I need you most, laughing with me when I am happy and staying beside me even with all the distance between us.

I know we have faced so many difficult days. Days when anger got the better of us, when we said things we probably never truly meant, and when we both ended up hurting. I know neither of us is perfect. But what makes our journey special to me is that, despite everything, we kept finding our way back to each other. We didn't have a perfect love story, but we have a real one. And I wouldn't want to erase the difficult chapters if they helped us learn how to understand each other better.

I want you to know that my love will always be bigger than my ego. I never want a silly argument, a moment of anger or a misunderstanding to make you question whether you are loved. I want to choose you even on the difficult days, not just on the easy ones. I want to support you in every stage of your life, celebrate every little win and remind you of your worth whenever you forget it. In Sha Allah, I will always do my best to be someone you can count on.

You are one of the greatest gifts Allah could have placed in my life, and I am so incredibly proud of you. Proud of the person you are, proud of how far you have come, proud of the things you work towards and proud to call you mine. I hope you never underestimate how special you are to me. I hope you see yourself through my eyes just once, because then you would understand why I am so grateful that out of all the people in this world, I get to love you.

And now, as this year comes to an end and we welcome 2027, there is only one thing I want you to remember. I love you. So, so much. I cannot wait for the day when the distance between us is no longer something we have to overcome, when I can hold your hand instead of missing it, hug you instead of wishing I could, and finally look at you and know that we made it. I cannot wait for the day we become one and begin the life we have dreamed about.

May Allah fill your 2027 with endless happiness, good health, success, peace and blessings. May He make every difficult thing easy for you, protect you wherever you go, guide you towards everything good and grant you everything your heart quietly wishes for. And In Sha Allah, may He keep us together, strengthen our love and bring us closer to the future we dream of.

I promise to keep bringing a little craziness, laughter and light into your life. I hope there is never a day when you feel you have nobody to turn to, because I want to be there for you. I want you happy (with me, obviously), healthy (because who else am I going to annoy for the rest of my life?).

Thank you for being my person. Thank you for being my favourite notification, my favourite voice, my favourite human and my favourite part of so many ordinary days.

If I could choose all over again, I would still want to find you. In every lifetime, in every version of this world, I would still hope that somehow, somewhere, our paths cross.

Happy New Year, my love. ❤️

Here's to 2027, here's to our future, here's to all the memories we haven't made yet, and here's to a lifetime of us.

Have the most beautiful start to 2027, baby. And remember, you're not entering this year alone. You're entering it with a girl who loves you with her whole heart and cannot wait to spend forever with you.

I love you, today, tomorrow, in every year to come, and In Sha Allah, in every life after this one.

Forever yours. ❤️✨  `;

const $=s=>document.querySelector(s);
const show=id=>{document.querySelectorAll('section').forEach(s=>s.classList.toggle('on',s.id===id));scrollTo(0,0)};
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));

const R=Math.random,c=$('#sky'),x=c.getContext('2d');let P=[],rate=.025,fire=true,spray=null;
const size=()=>{c.width=innerWidth;c.height=innerHeight};size();onresize=size;
let sc='';
for(let i=0;i<60;i++)sc+=`<circle class="tw" cx="${R()*400}" cy="${R()*220}" r="${R()*1.3}" fill="#fff" style="animation-delay:${R()*2}s"/>`;
sc+='<circle cx="325" cy="55" r="14" fill="#fff6dc" style="filter:drop-shadow(0 0 18px #ffe9b0)"/>';
const Y=t=>70+t*300,W=t=>3+85*t**2.6,side=(d,k)=>{let q='';for(let t=0;t<=1.001;t+=.04)q+=` ${200+d*W(t)*k},${Y(t)}`;return q};
let tw=`<polygon points="${side(-1,1)} ${side(1,1).trim().split(' ').reverse().join(' ')}" fill="#ffb84d" opacity=".16" stroke="none"/>`;
for(const k of[1,.62,.25])tw+=`<polyline points="${side(-1,k)}"/><polyline points="${side(1,k)}"/>`;
for(let t=0;t<.96;t+=.035){const u=t+.035;tw+=`<path stroke-width=".8" d="M${200-W(t)} ${Y(t)}L${200+W(u)} ${Y(u)}M${200+W(t)} ${Y(t)}L${200-W(u)} ${Y(u)}M${200-W(u)} ${Y(u)}H${200+W(u)}"/>`}
tw+=`<path stroke-width="6" d="M${194-W(.45)} ${Y(.45)}H${206+W(.45)}M${192-W(.72)} ${Y(.72)}H${208+W(.72)}M200 34V70"/><path stroke-width="4" d="M${222-W(1)} ${Y(1)}Q200 ${Y(.7)} ${178+W(1)} ${Y(1)}"/>`;
let sp='';for(let i=0;i<170;i++){const t=R();sp+=`<circle class="tw" cx="${200+(R()*2-1)*W(t)}" cy="${Y(t)}" r="${.6+R()*1.5}" fill="#fff" style="animation-delay:-${R()*3}s;animation-duration:${.3+R()}s"/>`}
sc+=`<defs><radialGradient id="halo"><stop stop-color="#ffc86b" stop-opacity=".55"/><stop offset="1" stop-color="#ff6fa5" stop-opacity="0"/></radialGradient><linearGradient id="beam"><stop stop-color="#fff3c4" stop-opacity=".6"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></linearGradient></defs>
<g transform="translate(60,-40)"><ellipse cx="200" cy="240" rx="150" ry="220" fill="url(#halo)"/><g class="beam"><path d="M200 40L480 0V60Z" fill="url(#beam)"/></g>
<g fill="none" stroke="#ffd479" stroke-width="1.8" style="filter:drop-shadow(0 0 4px #ffb84d) drop-shadow(0 0 12px #ff9a3d)">${tw}</g>${sp}<circle cx="200" cy="34" r="5" fill="#fff" style="filter:drop-shadow(0 0 12px #fff)"/></g>`;
for(let i=0;i<9;i++){const w=50,X=i*46-8,Y=325+(i*37)%45;
 sc+=`<path d="M${X} 420V${Y}L${X+9} ${Y-20}H${X+w-9}L${X+w} ${Y}V420Z" fill="${i%2?'#241a4a':'#31225a'}"/><rect x="${X+12}" y="${Y-32}" width="7" height="14" fill="#5b3560"/>`;
 for(let k=0;k<8;k++)if(R()<.6)sc+=`<rect x="${X+11+(k%2)*20}" y="${Y+10+(k>>1)*22}" width="3" height="5" fill="#ffc870"/>`}
$('#paris').innerHTML=sc;
const hue=()=>[340,355,320,45,280][R()*5|0];
function burst(cx=R()*c.width,cy=R()*c.height*.45){
 const h=[42,48,345,330,210][R()*5|0],s=3+R()*3,love=R()<.4;
 for(let i=0;i<130;i++){const t=i/130*6.283,a=R()*6.283,v=Math.sqrt(R())*s*1.3;
  P.push({x:cx,y:cy,vx:love?Math.sin(t)**3*s:Math.cos(a)*v,vy:love?-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*s/16:Math.sin(a)*v,a:1,h,g:love?.01:.035})}
}
function jet(){
 const r=$('#mouth').getBoundingClientRect();
 for(let i=0;i<7;i++)P.push({x:r.x,y:r.y,vx:(R()-.5)*5,vy:-6-R()*8,a:1,h:42+R()*10,g:.18});
}
(function draw(){
 x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.22)';x.fillRect(0,0,c.width,c.height);
 x.globalCompositeOperation='lighter';
 if(fire&&R()<rate)burst();
 if(spray)jet();
 P=P.filter(p=>p.a>0);
 for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vx*=.975;p.vy=p.vy*.975+p.g;p.a-=.011;
  x.fillStyle=`hsla(${p.h},100%,${65+R()*30}%,${p.a})`;x.beginPath();x.arc(p.x,p.y,1.7,0,7);x.fill()}
 requestAnimationFrame(draw)
})();
const note=()=>{},chime=()=>{};
document.querySelectorAll('#cute,#locked').forEach(s=>{for(let i=0;i<14;i++){const h=document.createElement('span');h.className='fl';h.style.cssText=`left:${R()*95}%;width:${3+R()*5}px;aspect-ratio:1;animation-delay:-${R()*7}s`;s.append(h)}});

const cork=$('#cork');let y0=null,opened=false;
cork.onpointerdown=e=>{if(opened)return;y0=e.clientY;cork.style.transition='none';cork.setPointerCapture(e.pointerId)};
cork.onpointermove=e=>{if(y0===null)return;const d=Math.max(0,y0-e.clientY);cork.style.transform=`translateY(${-Math.min(d,60)}px)`;if(d>60)pop()};
cork.onpointerup=cork.onpointercancel=()=>{if(opened)return;y0=null;cork.style.transition='';cork.style.transform=''};
cork.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')pop()};
function pop(){
 if(opened)return;opened=true;y0=null;cork.style.transition='';cork.style.transform='';$('#tip').hidden=true;$('#start').classList.add('shake');
 setTimeout(()=>{$('#start').classList.add('popped');note(150);chime();spray=true;
  $('#start h2').textContent='Counting down to us';let n=10;const N=$('#num');N.hidden=false;
  const t=setInterval(()=>{
   N.textContent=--n;note(n?660:1320);burst();
   if(n<1){clearInterval(t);setTimeout(()=>{spray=null;show('wish');$('#paris').style.opacity=1;rate=.18;chime();
    setTimeout(()=>{show('cute');fire=false;P=[]},7000)},900)}
  },1000)},900);
};

const grid=$('#grid');let open=[],done=0,hasKey=false,got=0,spawn;
['Kiss','Rose','Paris','Dance','Moon','Forever','Always','Us'].flatMap(v=>[v,v]).sort(()=>R()-.5).forEach(v=>{
 const b=document.createElement('button');b.innerHTML='<svg class="ht" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C5 16 2 12.500 2 8.500C2 5.500 4.300 3.500 7 3.500C9 3.500 11 4.700 12 6.500C13 4.700 15 3.500 17 3.500C19.700 3.500 22 5.500 22 8.500C22 12.500 19 16 12 21Z"/></svg>';b.setAttribute('aria-label','Hidden card');
 b.onclick=()=>{
  if(open.length>1||b.classList.contains('up'))return;
  b.classList.add('up');b.textContent=v;b.setAttribute('aria-label',v);open.push(b);note(600);
  if(open.length<2)return;
  if(open[0].textContent===open[1].textContent){open=[];if(++done===8){chime();$('#next').hidden=false;$('#next').scrollIntoView({behavior:'smooth'})}}
  else setTimeout(()=>{open.forEach(o=>{o.classList.remove('up');o.innerHTML='<svg class="ht" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21C5 16 2 12.500 2 8.500C2 5.500 4.300 3.500 7 3.500C9 3.500 11 4.700 12 6.500C13 4.700 15 3.500 17 3.500C19.700 3.500 22 5.500 22 8.500C22 12.500 19 16 12 21Z"/></svg>';o.setAttribute('aria-label','Hidden card')});open=[]},800);
 };
 grid.append(b);
});
const meet=$('#meet'),him=$('#him');let hx=45,met=false,drag=false;
const walk=v=>{
 if(met)return;hx=Math.max(hx,Math.min(v,230));him.setAttribute('transform',`translate(${hx} 215)`);
 if(hx<230)return;met=true;meet.classList.add('kiss');$('#score').textContent='No more distance';
 let n=0;const t=setInterval(()=>{const r=meet.getBoundingClientRect();burst(r.x+r.width*(.3+R()*.4),r.y+R()*r.height*.3);if(++n>4)clearInterval(t)},350);
 setTimeout(()=>{$('#key').hidden=false;$('#key').scrollIntoView({behavior:'smooth'})},2200);
};
walk(45);
const toX=e=>{const r=meet.getBoundingClientRect();walk((e.clientX-r.x)/r.width*360)};
meet.onpointerdown=e=>{drag=true;meet.setPointerCapture(e.pointerId)};
meet.onpointermove=e=>{if(drag)toX(e)};
meet.onpointerup=meet.onpointercancel=()=>drag=false;
meet.onkeydown=e=>{if(e.key==='ArrowRight')walk(hx+15)};
$('#key').onclick=()=>{hasKey=true;show('locked');$('#find').hidden=true;$('#hint').textContent='You have the key. Tap the heart to unlock it.'};
$('#env').onclick=()=>{$('#env').hidden=true;$('#paper').hidden=false;chime();for(let i=0;i<4;i++)burst()};
$('#lock').onclick=()=>{
 if(!hasKey){$('#hint').textContent='It’s locked. Find the key first!';return}
 hasKey=false;$('#lock').classList.add('unlocked');chime();fire=true;rate=.1;
 setTimeout(()=>{$('#paper').textContent=LETTER;show('letter');fire=true;rate=.02},1200);
};

(()=>{const c=document.getElementById('dust'),x=c.getContext('2d'),R=Math.random;let D=[];
const L=Array.from({length:14},()=>({x:R(),y:R(),s:3+R()*6,v:.0004+R()*.0008}));
addEventListener('pointermove',e=>{for(let i=0;i<3;i++)D.push({x:e.clientX+R()*16-8,y:e.clientY+R()*16-8,a:1})});
(function f(t){if(c.width!==innerWidth||c.height!==innerHeight){c.width=innerWidth;c.height=innerHeight}
x.clearRect(0,0,c.width,c.height);x.shadowBlur=18;x.shadowColor='#ffb84d';
for(const l of L){l.y-=l.v;if(l.y<-.05)l.y=1.05;x.fillStyle='rgba(255,196,110,.75)';x.beginPath();x.roundRect?.(l.x*c.width+Math.sin(t/1500+l.s)*14,l.y*c.height,l.s,l.s*1.4,3);x.fill()}
D=D.filter(d=>(d.a-=.025)>0);for(const d of D){d.y+=.6;x.fillStyle=`rgba(255,240,190,${d.a})`;x.fillRect(d.x,d.y,2.5,2.5)}
requestAnimationFrame(f)})(0)})();
