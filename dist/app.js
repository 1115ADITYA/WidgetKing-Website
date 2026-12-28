'use strict';
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
// Load the first scene and typography before revealing the desktop.
// A failed request or a very slow connection must never trap the visitor.
function revealDesktop(){
 const boot=$('#welcome');
 if(!boot||boot.classList.contains('done'))return;
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 boot.classList.add('done');
 document.documentElement.classList.replace('starting','revealed');
 const cleanup=()=>boot.remove();
 if(reduce){cleanup();return}
 boot.addEventListener('animationend',event=>{if(event.target===boot)cleanup()});
 setTimeout(cleanup,1100);
}
function preloadDesktop(){
 const boot=$('#welcome');
 if(!boot)return;
 const assets=[];
 if(document.fonts)for(const font of ['600 32px Inter','italic 40px Instrument','600 18px Caveat'])assets.push(document.fonts.load(font));
 const src=getComputedStyle($('.wall.alpine')).backgroundImage.match(/^url\(["']?(.+?)["']?\)$/);
 if(src){
   const wallpaper=new Image();
   wallpaper.fetchPriority='high';
   if(wallpaper.decode){wallpaper.src=src[1];assets.push(wallpaper.decode())}
   else assets.push(new Promise(done=>{wallpaper.onload=wallpaper.onerror=done;wallpaper.src=src[1]}));
 }
 let loaded=0;
 const progress=boot.querySelector('.loading-line');
 const update=()=>{progress.style.transform='scaleX('+(++loaded/Math.max(1,assets.length))+')'};
 const failSafe=setTimeout(revealDesktop,3500);
 Promise.all(assets.map(task=>task.then(update,update))).then(()=>{
   clearTimeout(failSafe);
   requestAnimationFrame(()=>requestAnimationFrame(revealDesktop));
 });
}
preloadDesktop();

const icons={
 chevron:'M6 9l6 6 6-6',
 moon:'<path d="M21 13a9.5 9.5 0 1 1-10-10 8 8 0 0 0 10 10Z"/>',
 crown:'<path fill="currentColor" stroke="none" d="M1 6.5a1 1 0 0 1 1.6-.9l4.7 3.7 3.8-6.5a1 1 0 0 1 1.8 0l3.8 6.5 4.7-3.7a1 1 0 0 1 1.6.9L20 17H4zM5 19h14a1.3 1.3 0 1 1 0 2.6H5A1.3 1.3 0 0 1 5 19Z"/>',
 apple:'<path stroke="none" fill="currentColor" d="M16.8 1c0 2.3-1.8 4.9-4.5 5 0-2.3 1.7-4.7 4.5-5ZM20 8.5c-4.4 2.6-3.3 7.5.6 9.1-1.3 3-3.2 5.5-5.1 5.2-1.6-.4-2-1.3-4.9-.4-2.4 1-3.6.2-5.6-2.8C1 13.1 2.6 6.4 8.4 6.2c2-.1 3.2 1.5 5 .6C16.1 5.6 18.6 6.4 20 8.5Z"/>',
 windows:'<path fill="currentColor" stroke="none" d="M2 2h9v9H2zm11 0h9v9h-9zM2 13h9v9H2zm11 0h9v9h-9z"/>',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
 expand:'M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5',
 shrink:'M9 4v5H4m16 0h-5V4m0 16v-5h5M4 15h5v5',
 menu:'M3 7h18M3 16h18',close:'M5 5l14 14M19 5 5 19',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>',
 sun:'<circle cx="12" cy="12" r="4.6" fill="currentColor"/><path d="M12 1v2m9 9h2M1 12h2m9 9v2M4 4l1.6 1.6M18.4 18.4 20 20M4 20l1.6-1.6M18.4 5.6 20 4"/>',
 cpu:'<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M9 9h6v6H9zM9 2v3m6-3v3m-6 14v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3"/>',
 ram:'M2 6h20v12H2zM6 10v3m4-3v3m4-3v3m4-3v3M6 18v2m4-2v2m4-2v2m4-2v2',
 battery:'<rect x="1" y="6" width="19" height="12" rx="3"/><path d="M23 10v4M5 10v4m3-4v4m3-4v4m3-4v4"/>',
 timer:'<circle cx="12" cy="14" r="8.25"/><path d="M10 2h4m-2 12 3-4m3-2 2-2"/>',
 more:'<path stroke-width="3.5" d="M4 12h.1m7.9 0h.1m7.9 0h.1"/>',
 play:'<path fill="currentColor" stroke-width="2.2" d="M7 5v14l12-7Z"/>',
 pause:'<path d="M8 5v14M16 5v14" stroke-width="4"/>',
 undo:'M3 4v6h6m-6 0a9 9 0 1 1 2 8',
 sliders:'<path d="M2 6h4m4 0h12M2 12h12m4 0h4M2 18h6m4 0h10"/><circle cx="8" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 move:'M12 2v20M2 12h20M9 5l3-3 3 3m-6 14 3 3 3-3M5 9l-3 3 3 3m14-6 3 3-3 3',
 layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 eye:'<path d="M1 12Q12-4 23 12Q12 28 1 12Z"/><circle cx="12" cy="12" r="3"/>'
};
function icon(name){
 const content=icons[name];
 return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+(content.startsWith('<')?content:'<path d="'+content+'"/>')+'</svg>';
}
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const desk=$('#desktop'), surface=$('#surface'),widgets=all('#surface .widget'), toggles=all('[data-widget]');
let priorLayout;
let toastTimeout, activeTab='clock', z=2, use24=false, concealed=false;
const pad=n=>String(n).padStart(2,'0');
function announce(message){
 $('.toast').textContent=message; clearTimeout(toastTimeout);
 toastTimeout=setTimeout(()=>$('.toast').textContent='',2200);
}
function updateClock(){
 const date=new Date(),h=date.getHours();
 $('#time').textContent=pad(use24?h:h%12||12)+':'+pad(date.getMinutes());
 $('#ampm').textContent=use24?'24H':h>=12?'PM':'AM';
 $('#date').textContent=date.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'});
}
$('#ampm').onclick=()=>{use24=!use24;updateClock();mirror()};
let samples=[13,15,14,18,12,20,27,18,22,32,50,22,17,25,16,19,12,14,24,35,15,21,18,24];
function graph(){
 const path=samples.map((n,i)=>(i?'L':'M')+(112*i/(samples.length-1)).toFixed(2)+' '+(34-n*.61)).join(' ');
 $('.line').setAttribute('d',path);
 $('.area').setAttribute('d',path+'L112 33H0Z');
 $('#usage').textContent=samples[samples.length-1]+'%';
}
// The stopwatch and countdown keep separate elapsed times.
let duration=25,remaining=1500,finish=0,watch=true,startedAt=0,elapsed=0,watchFrame=0;
const fractions=()=>all('.centis');
function drawWatch(){
 const ms=elapsed+(startedAt?performance.now()-startedAt:0);
 const t=Math.floor(ms/1000);
 const value=pad(Math.floor(t/60))+':'+pad(t%60),frac='.'+pad(Math.floor(ms/10)%100);
 if($('#count').textContent!==value)all('#count,[data-copy="count"]').forEach(x=>x.textContent=value);
 fractions().forEach(x=>{if(x.textContent!==frac)x.textContent=frac});
 if((t>=6000)!==document.body.classList.contains('longTime'))document.body.classList.toggle('longTime',t>=6000);
}
function animateWatch(){
 drawWatch();
 if(startedAt)watchFrame=requestAnimationFrame(animateWatch);
}
function showTime(){
 const running=watch?startedAt!==0:finish!==0;
 const state=running?'Pause':watch?(elapsed?'Resume':'Ready'):remaining===0?'Restart':remaining===duration*60?'Start':'Resume';
 const name=watch?'Stopwatch':'Focus timer';
 document.body.dataset.watch=watch?'up':'down';
 all('.watchLabel').forEach(w=>w.textContent=name);
 if(watch)drawWatch();
 else{
   document.body.classList.remove('longTime');
   $('#count').textContent=pad(Math.floor(remaining/60))+':'+pad(remaining%60);
   $('.track div').style.width=remaining/(duration*60)*100+'%';
 }
 const control='<i>'+icon(running?'pause':'play')+'</i>'+state;
 all('.start').forEach(el=>{if(el.dataset.state!==state){el.innerHTML=control;el.dataset.state=state}});
 $('.start').setAttribute('aria-label',(state==='Ready'?'Start':state)+' '+name.toLowerCase());
 $('.watchMode').setAttribute('aria-pressed',watch);
 all('.durations button').forEach(b=>b.setAttribute('aria-pressed',!watch&&Number(b.textContent)===duration));
}
function tick(){
 if(finish){
   remaining=Math.max(0,Math.ceil((finish-Date.now())/1000));
   if(!remaining){finish=0;announce('Focus session complete')}
   showTime();
 }
 updateClock();mirror();
}
function pauseWatch(){
 if(startedAt)elapsed+=performance.now()-startedAt;
 startedAt=0;cancelAnimationFrame(watchFrame);
}
$('.start').onclick=()=>{
 if(watch){
   if(startedAt)pauseWatch();
   else{startedAt=performance.now();animateWatch()}
 }else if(finish){tick();finish=0}
 else{if(!remaining)remaining=duration*60;finish=Date.now()+remaining*1000}
 showTime();mirror();
};
function changeMode(minutes){
 if(finish){tick();finish=0}
 pauseWatch();watch=!minutes;
 if(minutes&&minutes!==duration){duration=minutes;remaining=duration*60}
 showTime();closeMenus();mirror();
}
$('.watchMode').onclick=()=>changeMode(0);
all('.durations button').forEach(b=>b.onclick=()=>changeMode(Number(b.textContent)));
$('#restart').onclick=()=>{
 if(watch){pauseWatch();elapsed=0}
 else{finish=0;remaining=duration*60}
 showTime();closeMenus();mirror();
};
const menus=[['.themeTrigger','.paletteMenu'],['.settings','.panel'],['.more','.timerMenu'],['.menu','nav']];
function closeMenus(){
 menus.forEach(([btn,panel])=>{
 $(btn).setAttribute('aria-expanded','false');
 if(panel==='nav')$(panel).classList.remove('open');else $(panel).hidden=true;
 });
}
menus.forEach(([btn,panel])=>$(btn).onclick=()=>{
 const open=$(btn).getAttribute('aria-expanded')!=='true';
 closeMenus();$(btn).setAttribute('aria-expanded',open);
 if(panel==='nav')$(panel).classList.toggle('open',open);else $(panel).hidden=!open;
 if(open&&panel==='.timerMenu'){$('#focus').style.zIndex=++z;const rect=$('#focus').getBoundingClientRect();$('.timerMenu').classList.toggle('low',rect.top<225);$('.timerMenu').classList.toggle('nearLeft',rect.right<215)}
});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('.popup,.more,.settings,.menu,nav,.themeTrigger'))closeMenus()});
$('nav').onclick=closeMenus;
all('[data-bg]').forEach(btn=>btn.onclick=()=>{
 desk.dataset.scene=btn.dataset.bg;
 all('[data-bg]').forEach(item=>item.setAttribute('aria-pressed',item===btn));
});
const positions=new Map();
function place(w,x,y){
 let left=Math.min(Math.max(6,x),surface.clientWidth-w.offsetWidth-6);
 let top=Math.min(Math.max(0,y),Math.max(0,surface.clientHeight-w.offsetHeight));
 w.style.left=left+'px';w.style.top=top+'px';
 positions.set(w,[left/(surface.clientWidth-w.offsetWidth),top/Math.max(1,surface.clientHeight-w.offsetHeight)]);
}
function restorePositions(){
 for(const [w,[x,y]] of positions)if(!w.hidden)place(w,x*(surface.clientWidth-w.offsetWidth),y*(surface.clientHeight-w.offsetHeight));
}
if(window.ResizeObserver)new ResizeObserver(restorePositions).observe(surface);
else window.addEventListener('resize',restorePositions);
widgets.forEach(w=>{
 let drag;
 w.onpointerdown=e=>{
 if(e.button!==0||e.target.closest('button,.popup')||$('#lock').checked)return;
 drag=[e.clientX-w.offsetLeft,e.clientY-w.offsetTop];w.setPointerCapture(e.pointerId);
 w.style.zIndex=++z;w.classList.add('moving');
 };
 w.onpointermove=e=>{
 if(!drag||!w.hasPointerCapture(e.pointerId))return;
 desk.classList.add('used');place(w,e.clientX-drag[0],e.clientY-drag[1]);
 };
 w.onlostpointercapture=()=>{drag=null;w.classList.remove('moving')};
 w.onkeydown=e=>{
 if(!e.key.startsWith('Arrow')||$('#lock').checked||e.target!==w)return;
 e.preventDefault();desk.classList.add('used');w.style.zIndex=++z;
 place(w,w.offsetLeft+12*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),w.offsetTop+12*((e.key==='ArrowDown')-(e.key==='ArrowUp')));
 };
});
function syncWidgets(){
 toggles.forEach(box=>$('#'+box.dataset.widget).hidden=concealed||!box.checked);
 restorePositions();
}
toggles.forEach(box=>box.onchange=()=>{concealed=false;syncWidgets()});
$('#lock').onchange=e=>desk.classList.toggle('locked',e.target.checked);
// Colours sampled from the WidgetKing desktop designs.
const themeNames=['Sage','Plum','Slate','Sunflower','Ember'];
const root=document.body;
let saved={};
try{saved=JSON.parse(localStorage.getItem('widgetking.palette')||'{}')||{}}catch{}
function selectTheme(theme,mode){
 if(!themeNames.some(name=>name.toLowerCase()===theme))theme='sage';
 root.dataset.theme=theme;root.dataset.mode=mode==='night'?'night':'day';
 $('#light').checked=root.dataset.mode==='night';
 $('.paletteName').textContent=themeNames.find(t=>t.toLowerCase()===theme);
 all('[data-pick]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pick===theme));
 all('[data-mode-select]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.modeSelect===root.dataset.mode));
 try{localStorage.setItem('widgetking.palette',JSON.stringify({theme,mode:root.dataset.mode}))}catch{}
}
for(const group of all('.themeList,.themeBar')){
 for(const name of themeNames){
  const button=document.createElement('button');
  button.dataset.pick=name.toLowerCase();
  button.innerHTML='<span class="paletteMark"></span><span>'+name+'</span>';
  button.title=name;button.setAttribute('aria-label',name);
  button.onclick=()=>selectTheme(button.dataset.pick,root.dataset.mode);
  group.append(button);
 }
}
all('[data-mode-select]').forEach(btn=>btn.onclick=()=>selectTheme(root.dataset.theme,btn.dataset.modeSelect));
$('#light').onchange=e=>selectTheme(root.dataset.theme,e.target.checked?'night':'day');
selectTheme(saved.theme,saved.mode);
const monitorViews=['dial','circles','system'];
function monitorMode(mode){
 root.dataset.monitor=mode;
 const next=monitorViews[(monitorViews.indexOf(mode)+1)%3];
 const title={dial:'Show memory dial',circles:'Show memory circles',system:'Show CPU, RAM and battery'}[next];
 $('.statsNext').title=title;$('.statsNext').setAttribute('aria-label',title);
}
monitorMode('dial');
$('.statsNext').onclick=()=>monitorMode(monitorViews[(monitorViews.indexOf(root.dataset.monitor)+1)%3]);
// Hand-set sweep with one highlighted tick at a third of the range.
for(let n=0;n<=30;n++){
 const angle=n*Math.PI/30,cs=Math.cos(angle),sn=Math.sin(angle);
 const x=100-93*cs,y=98-93*sn;
 const node=document.createElementNS('http://www.w3.org/2000/svg','line');
 for(const [key,value] of Object.entries({x1:x,y1:y,x2:x+cs*10,y2:y+sn*10,stroke:'currentColor','stroke-width':4,'stroke-linecap':'round',opacity:n<=10?1:.21}))node.setAttribute(key,value);
 node.style.setProperty('--index',n);
 $('.ticks').append(node);
 if(n===10)for(const radius of [9,3.6]){
   const dot=document.createElementNS(node.namespaceURI,'circle');
   for(const [key,value] of Object.entries({cx:x+cs*14,cy:y+sn*14,r:radius,fill:radius===9?'var(--dial)':'currentColor',stroke:'currentColor','stroke-opacity':.36,'stroke-width':2}))dot.setAttribute(key,value);
   $('.ticks').append(dot);
 }
}


// Animate the actual distance between layouts. The widgets stay in the
// normal drag coordinate system and can be picked up mid-transition.
const travelAnimations=new WeakMap();
function widgetOrigins(){
 if(motion.matches||$('#welcome')||scrollY>innerHeight*.45||!surface.animate)return null;
 return widgets.map(card=>card.getBoundingClientRect());
}
function settleWidgets(origins){
 if(!origins)return;
 const targets=widgets.map(card=>{
   travelAnimations.get(card)?.cancel();
   return card.getBoundingClientRect();
 });
 widgets.forEach((card,i)=>{
   const a=origins[i],b=targets[i];
   if(!a.width||!b.width)return;
   const dx=a.left-b.left+(a.width-b.width)/2;
   const dy=a.top-b.top+(a.height-b.height)/2;
   const from='translate('+dx+'px,'+dy+'px) scale('+a.width/b.width+')';
   const travel=card.animate([{transform:from},{transform:'none'}],
    {duration:575,delay:i*42,easing:'cubic-bezier(.2,.8,.23,1)',fill:'backwards'});
   travelAnimations.set(card,travel);
 });
}
for(const card of widgets)card.addEventListener('pointerdown',()=>{
 const travel=travelAnimations.get(card);
 if(!travel||travel.playState==='finished')return;
 const rect=card.getBoundingClientRect(), bounds=surface.getBoundingClientRect();
 travel.cancel();
 if(!$('#lock').checked)place(card,rect.left-bounds.left,rect.top-bounds.top);
},{capture:true});

$('.reset').onclick=()=>{
 const origins=widgetOrigins();
 priorLayout=null;positions.clear();widgets.forEach(w=>w.removeAttribute('style'));
 toggles.forEach(b=>b.checked=true);$('#lock').checked=false;
 desk.classList.remove('locked','used');concealed=false;syncWidgets();settleWidgets(origins);announce('Layout restored');
};
function playground(on){
 const origins=widgetOrigins();
 if(!on&&priorLayout){toggles.forEach((b,i)=>b.checked=priorLayout[i]);positions.clear();widgets.forEach(w=>w.removeAttribute('style'));priorLayout=null}
 closeMenus();window.scrollTo({top:0,behavior:'instant'});
 document.body.classList.toggle('playing',on);concealed=false;syncWidgets();
 settleWidgets(origins);
 (on?$('.closePlay'):$('#try')).focus({preventScroll:true});
}
$('#try').onclick=()=>playground(true);
$('.closePlay').onclick=()=>playground(false);
document.addEventListener('keydown',e=>{
 if($('dialog').open||e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
 if(e.key==='Escape'){
 if($('[aria-expanded=true]'))closeMenus();
 else if(document.body.classList.contains('playing'))playground(false);
 }
 if(e.key.toLowerCase()==='w'&&document.body.classList.contains('playing')){
 closeMenus();concealed=!concealed;syncWidgets();if(concealed)announce('Press W to show widgets');
 }
});
// Keep the illustrated screen and comparison in sync with the actual playground.
function sampleOf(id){
 const copy=$('#'+id).cloneNode(true);
 copy.removeAttribute('style');copy.hidden=false;
 copy.classList.remove('moving');
 for(const el of [copy,...copy.querySelectorAll('[id]')]){
   if(el.id==='fade'){el.id='copyFade';copy.querySelector('.area').setAttribute('fill','url(#copyFade)');continue}
   el.dataset.copy=el.id;el.removeAttribute('id');
 }
 copy.querySelectorAll('.hint,.popup').forEach(el=>el.remove());
 return copy;
}
let lastLayout='';
function mirror(){
 const display=$('#mirror');
 if(display.firstElementChild?.dataset.copy!==activeTab)display.replaceChildren(sampleOf(activeTab));
 else if(activeTab==='stats'){
   for(const selector of ['.line','.area'])display.querySelector(selector).setAttribute('d',$('#stats '+selector).getAttribute('d'));
   display.querySelector('[data-copy="usage"]').textContent=$('#usage').textContent;
 }
 const signature=[$('#time').textContent,$('#ampm').textContent,$('#count').textContent,duration,!!finish].join('/');
 if(signature===lastLayout)return;
 lastLayout=signature;
 for(const field of ['time','ampm','date','count']){
   all('.below [data-copy="'+field+'"]').forEach(el=>el.textContent=$('#'+field).textContent);
 }
 all('.below .start,.below .watchLabel,.below .centis').forEach(el=>el.innerHTML=$('#focus .'+el.classList[0]).innerHTML);
 all('.below .track div').forEach(el=>el.style.width=$('#focus .track div').style.width);
}
all('.pair').forEach(pair=>pair.append(sampleOf('clock'), sampleOf('focus')));
const screens={
 clock:['alpine','Try the clock','Your local time and date, in 12 or 24 hours.'],
 stats:['aurora','Try the monitor','Try three sample views of memory, CPU and battery.'],
 focus:['coast','Try the timer','Run the stopwatch or set a 15, 25 or 50 minute focus timer.']
};
all('[data-tab]').forEach(btn=>btn.onclick=()=>{
 activeTab=btn.dataset.tab;
 all('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
 const [scene,title,copy]=screens[activeTab];
 $('.screen').className='screen '+scene;
 $('#openWidget span').textContent=title;
 $('.widget-copy').textContent=copy;
 mirror();
 if($('#mirror').animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)$('#mirror').animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:320,easing:'ease-out'});
});
let petTimer;
$('.cat').onclick=()=>{
 const cat=$('.cat');cat.classList.add('petted');
 all('.cat span').forEach(s=>s.textContent='♥');
 clearTimeout(petTimer);petTimer=setTimeout(()=>{
   cat.classList.remove('petted');all('.cat span').forEach(s=>s.textContent='z');
 },3400);
};
const compare=$('.compare'),slider=$('.compare input');
slider.oninput=()=>{
 compare.style.setProperty('--split',slider.value+'%');
 slider.setAttribute('aria-valuetext',slider.value+'% light');
};
$('#swap').onclick=()=>compare.classList.toggle('swapped');
$('#clearView').onclick=()=>{
 const hidden=compare.classList.toggle('clear');
 $('#clearView span').textContent=hidden?'Show widgets':'Hide widgets';
 $('#swap').disabled=hidden;
};
document.addEventListener('keydown',e=>{
 if(e.key.toLowerCase()!=='w'||e.repeat||e.ctrlKey||e.metaKey||e.altKey||$('dialog').open||document.body.classList.contains('playing'))return;
 const bounds=compare.getBoundingClientRect();
 if(bounds.top<innerHeight*.8&&bounds.bottom>innerHeight*.2)$('#clearView').click();
});
// The wallpaper stays mounted while scrolling. Blend a pre-blurred layer
// instead of re-running a different large blur on every wheel tick.
const landscape=$('.backdrop');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
// Use one sky across both scenery layers. Only animate the visible scene.
const skySwitch=$('#skyMotion');
const reducedData=matchMedia('(prefers-reduced-data: reduce)');
function watchMedia(query,handler){
 if(query.addEventListener)query.addEventListener('change',handler);
 else if(query.addListener)query.addListener(handler);
}
let animateSky=!navigator.connection?.saveData&&!reducedData.matches;
try{
 const pref=localStorage.getItem('widgetking.sky');
 if(pref!==null)animateSky=pref==='on';
}catch{}
function syncSky(){
 const enabled=animateSky&&!motion.matches;
 skySwitch.checked=enabled;
 skySwitch.disabled=motion.matches;
 skySwitch.parentElement.title=motion.matches?'Disabled by your device’s reduced motion preference':'';
 landscape.classList.toggle('sky-enabled',enabled);
}
function pauseSky(){
 landscape.classList.toggle('sky-paused',document.hidden||skyHidden);
}
let skyHidden=false;
skySwitch.onchange=()=>{
 animateSky=skySwitch.checked;
 try{localStorage.setItem('widgetking.sky',animateSky?'on':'off')}catch{}
 syncSky();
};
watchMedia(motion,syncSky);
document.addEventListener('visibilitychange',pauseSky);
syncSky();
pauseSky();

// Keep the small-screen compositing budget for the sky and touch scrolling.
const lightScene=matchMedia('(max-width:760px), (max-height:540px)');
const soft=document.createElement('div');
soft.className='soft-focus';
function syncFocusLayer(){
 if(lightScene.matches||motion.matches||navigator.connection?.saveData||navigator.deviceMemory<=2){
   soft.remove();
 }else if(!soft.isConnected){
   if(!soft.childElementCount)soft.append(...all('.backdrop > .wall').map(element=>element.cloneNode(false)));
   landscape.insertBefore(soft,$('.sky'));
 }
}
watchMedia(lightScene,()=>{syncFocusLayer();previousScene='';measureLandscape()});
watchMedia(motion,syncFocusLayer);
syncFocusLayer();
let geometry,sceneFrame=0,previousScene='';
function blend(x){
 const t=Math.min(1,Math.max(0,x));
 return t*t*(3-2*t);
}
function paintLandscape(){
 sceneFrame=0;
 const {height,overflow,features,finish}=geometry;
 const y=Math.max(0,window.scrollY);
 const away=blend((y-overflow)/(.8*height));
 const water=blend((y-features)/Math.max(1,finish-features));
 const shade=away*(1-water);
 const focus=motion.matches?0:away*(1-blend((water-.55)/.45));
 const offset=-Math.min(y,overflow);
 const key=[offset,water.toFixed(4),shade.toFixed(4),focus.toFixed(4)].join(':');
 if(key===previousScene)return;
 previousScene=key;
 landscape.style.setProperty('--water',water.toFixed(4));
 landscape.style.setProperty('--haze',(shade+.45*water).toFixed(4));
 landscape.style.transform=offset||focus?'translate3d(0,'+offset+'px,0) scale('+(1+.055*focus).toFixed(5)+')':'none';
 if(soft.isConnected)soft.style.opacity=focus.toFixed(4);
 const strength=Math.max(1-blend(away*1.45),.9*blend((water-.52)/.48));
 landscape.style.setProperty('--sky-opacity',strength.toFixed(3));
 if(skyHidden!==(strength===0)){skyHidden=strength===0;pauseSky()}
}
function measureLandscape(){
 const height=Math.max(innerHeight,desk.offsetHeight);
 const end=Math.max(0,document.documentElement.scrollHeight-innerHeight);
 geometry={height,overflow:height-innerHeight,features:$('#features').getBoundingClientRect().top+scrollY,finish:Math.min(end,$('#faq').getBoundingClientRect().top+scrollY),end};
 landscape.style.setProperty('--height',height+'px');
 paintLandscape();
}

// Integrate real elapsed time so a wheel notch has the same travel on
// high-refresh displays. Keep browser zoom, keys, touch and nested scrolling native.
let wheelFrame=0,destination=0,position=0,lastPaint=0,lastPosition=0,decay=85;
function cancelWheel(){
 if(wheelFrame)cancelAnimationFrame(wheelFrame);
 wheelFrame=0;
}
function glide(now){
 wheelFrame=0;
 if(motion.matches||document.hidden||document.body.classList.contains('playing')||$('dialog').open)return;
 if(Math.abs(window.scrollY-lastPosition)>2)return;
 const dt=Math.max(1,Math.min(48,now-lastPaint));
 lastPaint=now;
 destination=Math.min(geometry.end,destination);
 position+=(destination-position)*(-Math.expm1(-dt/decay));
 const settled=Math.abs(destination-position)<.58;
 if(settled)position=destination;
 window.scrollTo({top:position,behavior:'instant'});
 lastPosition=window.scrollY;
 if(sceneFrame)cancelAnimationFrame(sceneFrame);
 paintLandscape();
 if(!settled)wheelFrame=requestAnimationFrame(glide);
}
function onWheel(e){
 if(motion.matches||!e.cancelable||e.defaultPrevented||e.ctrlKey||e.shiftKey||e.altKey||e.metaKey||!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY)||
    e.target.closest?.('.popup,dialog,textarea,select,[contenteditable]')||document.body.classList.contains('playing')||$('dialog').open){
   cancelWheel();return;
 }
 const delta=e.deltaY*(e.deltaMode===1?18:e.deltaMode===2?innerHeight:1);
 const y=window.scrollY;
 if(!wheelFrame||Math.abs(y-lastPosition)>2){
   destination=position=lastPosition=y;
   lastPaint=performance.now()-10;
 }
 // A reversal should respond immediately, even during the end of a long scroll.
 if((destination-position)*delta<0)destination=position;
 const next=Math.max(0,Math.min(geometry.end,destination+delta));
 if(next===y&&!wheelFrame)return;
 e.preventDefault();
 destination=next;
 decay=Math.abs(delta)<45?48:92;
 if(!wheelFrame)wheelFrame=requestAnimationFrame(glide);
}
window.addEventListener('wheel',onWheel,{passive:false});
for(const event of ['pointerdown','keydown','touchstart','hashchange','pagehide','blur']){
 window.addEventListener(event,cancelWheel,{capture:true,passive:true});
}
window.addEventListener('scroll',()=>{
 if(!wheelFrame&&!sceneFrame)sceneFrame=requestAnimationFrame(paintLandscape);
},{passive:true});
window.addEventListener('resize',measureLandscape);
watchMedia(motion,()=>{cancelWheel();previousScene='';measureLandscape()});
if(window.ResizeObserver){
 const pageSize=new ResizeObserver(measureLandscape);
 pageSize.observe(desk);
 pageSize.observe($('.below'));
}else document.addEventListener('toggle',measureLandscape,true);
measureLandscape();

// The OS draws the cursor at the true pointer location. Only its feedback
// ring trails, so targets never lag behind the hand.
const mouse=matchMedia('(any-hover:hover) and (any-pointer:fine)');
const ring=document.createElement('div');
ring.className='cursor-ring';
ring.setAttribute('aria-hidden','true');
document.body.append(ring);
let pointerFrame=0,mx=0,my=0,px=0,py=0,prevMove=0,highlight=null;
function trail(now){
 pointerFrame=0;
 const ease=-Math.expm1(-Math.min(68,Math.max(1,now-prevMove))/34);
 prevMove=now;
 px+=(mx-px)*ease;py+=(my-py)*ease;
 ring.style.transform='translate3d('+px+'px,'+py+'px,0)';
 if(Math.abs(px-mx)+Math.abs(py-my)>.22)pointerFrame=requestAnimationFrame(trail);
}
function clearRing(){
 cancelAnimationFrame(pointerFrame);pointerFrame=0;highlight=null;
 ring.classList.remove('visible','held');
}
function pointerMove(e){
 if(e.pointerType!=='mouse'||!mouse.matches||motion.matches||$('dialog').open){clearRing();return}
 const target=e.target.closest('button,a,summary,label,.widget,.compare');
 if(!target||target.disabled){clearRing();return}
 mx=e.clientX;my=e.clientY;
 if(!highlight){
   px=mx;py=my;
   ring.style.transform='translate3d('+mx+'px,'+my+'px,0)';
   ring.classList.add('visible');
 }
 highlight=target;
 if(!pointerFrame){prevMove=performance.now()-10;pointerFrame=requestAnimationFrame(trail)}
}
document.addEventListener('pointermove',pointerMove,{passive:true});
document.addEventListener('pointerdown',e=>{
 if(!ring.animate||e.pointerType!=='mouse'||e.button!==0||motion.matches||!mouse.matches||$('dialog').open)return;
 const pulse=document.createElement('div');
 pulse.className='cursor-pulse';
 pulse.style.left=e.clientX+'px';pulse.style.top=e.clientY+'px';
 pulse.setAttribute('aria-hidden','true');
 document.body.append(pulse);
 const burst=pulse.animate([{transform:'scale(.23)',opacity:.88},{transform:'scale(1.35)',opacity:0}],{duration:410,easing:'cubic-bezier(.18,.62,.24,1)'});
 burst.onfinish=burst.oncancel=()=>pulse.remove();
 ring.classList.add('held');
},{passive:true});
document.addEventListener('pointerup',()=>ring.classList.remove('held'));
for(const event of ['pointerleave','pointercancel','visibilitychange','keydown'])document.addEventListener(event,clearRing);
window.addEventListener('blur',clearRing);
window.addEventListener('scroll',clearRing,{passive:true});
watchMedia(motion,clearRing);
watchMedia(mouse,clearRing);

$('#openWidget').onclick=()=>{
 priorLayout=toggles.map(b=>b.checked); toggles.forEach(b=>b.checked=b.dataset.widget===activeTab);playground(true);
 const w=$('#'+activeTab);place(w,(surface.clientWidth-w.offsetWidth)/2,(surface.clientHeight-w.offsetHeight)/2);
 w.focus({preventScroll:true});
};
const dialog=$('dialog');
all('[data-download]').forEach(btn=>btn.onclick=()=>{closeMenus();dialog.showModal()});
$('.dismiss').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};

// A small, fixed number of drifting seeds in daylight and fireflies at dusk.
// Negative delays populate the meadow as soon as the scene opens.
const motes=$('.motes');
for(let i=0;i<22;i++){
 const seed=document.createElement('span');
 seed.style.left=((i*37+2)%101)+'%';
 seed.style.top=(76+(i*17)%30)+'%';
 seed.style.setProperty('--start',-(i*2.74%9)+'s');
 seed.style.setProperty('--size',3+(i*7)%5+'px');
 seed.style.setProperty('--span',5.2+(i*1.46)%5+'s');
 motes.append(seed);
}

// Keep the layout readable before and after each entrance and when JS motion is unavailable.
function flourish(node,frames,duration=490,delay=0){
 if(motion.matches||!node?.animate)return;
 node.animate(frames,{duration,delay,easing:'cubic-bezier(.2,.77,.23,1)',fill:'backwards'});
}
function welcomeSection(node){
 const illustration=node.matches('.studio-art,.compare');
 const stagger=node.matches('.questions details')?Array.from(node.parentElement.children).indexOf(node)*46:0;
 flourish(node,[
  {opacity:.12,transform:illustration?'translateY(45px) scale(.935)':'translateY(24px)'},
  {opacity:1,transform:'translateY(0) scale(1)'}
 ],illustration?840:620,stagger);
}
if('IntersectionObserver' in window){
 const presented=new WeakSet();
 const enters=new IntersectionObserver(entries=>{
   for(const entry of entries){
     const node=entry.target;
     node.classList.toggle('in-view',entry.isIntersecting);
     if(!entry.isIntersecting||presented.has(node))continue;
     presented.add(node);
     welcomeSection(node);
   }
 },{threshold:.05,rootMargin:'0px 0px -4%'});
 all('.studio-intro,.studio-art,.feature-intro,.compare,.scene-tools,.faq-title,.questions details').forEach(node=>enters.observe(node));
}
function popIn(node){
 flourish(node,[{transform:'scale(.94)'},{transform:'scale(1.025)',offset:.52},{transform:'scale(1)'}],420);
}
for(const widget of widgets)widget.addEventListener('lostpointercapture',()=>popIn(widget));
$('.statsNext').addEventListener('click',()=>popIn($('#stats')));
$('.start').addEventListener('click',()=>popIn($('.timerline')));
$('#ampm').addEventListener('click',()=>popIn($('.clockrow')));
all('[data-pick],[data-mode-select]').forEach(button=>button.addEventListener('click',()=>{
 const cards=button.closest('.themeBar')?all('.pair'):widgets;
 cards.forEach((card,i)=>flourish(card,[{transform:'translateY(0)'},{transform:'translateY(-7px)',offset:.4},{transform:'translateY(0)'}],440,i*50));
}));
$('.cat').addEventListener('click',()=>{
 if(motion.matches)return;
 for(const [i,heart] of all('.cat span').entries()){
  flourish(heart,[{opacity:1,transform:'translate(0,0) scale(.6)'},{opacity:0,transform:'translate('+(i-1)*1.6+'em,-3.4em) scale(1.55)'}],1100,85*i);
 }
});

graph();showTime();tick();
setInterval(tick,1000);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{
 if(document.hidden||document.body.dataset.monitor!=='system')return;
 samples.shift();samples.push(Math.round(11+Math.random()**2*40));graph();
},1400);
if(document.body.hasAttribute('data-offline')){
 all('[data-download]').forEach(btn=>{btn.innerHTML=icon('expand')+'Playground';btn.onclick=()=>playground(true)});
 $('.actions .primary').remove();playground(true);
}
