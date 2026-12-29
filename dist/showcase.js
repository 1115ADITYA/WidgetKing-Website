;(function(){
const root=document.querySelector('#features'), stage=root.querySelector('.demo-stage')
let visible=true;
// Persist elapsed time plus a wall-clock baseline; no per-frame disk writes.
(function(root){
 function elapsed(state,now=Date.now()){return Math.min(Number.MAX_SAFE_INTEGER,state.elapsedMs+(state.startedAt?Math.max(0,now-state.startedAt):0));}
 function transition(state,action,now=Date.now()){
  const next={elapsedMs:state.elapsedMs,startedAt:state.startedAt,revision:Math.min(Number.MAX_SAFE_INTEGER,(state.revision||0)+1)};
  if(action==='toggle'){if(state.startedAt){next.elapsedMs=elapsed(state,now);next.startedAt=0;}else next.startedAt=now;}
  else if(action==='reset'){if(state.startedAt)throw new Error('Stop the stopwatch before resetting.');next.elapsedMs=0;next.startedAt=0;}
  else throw new Error('Unknown stopwatch action.');return next;
 }
 const api={elapsed,transition};if(typeof module!=='undefined')module.exports=api;else root.Stopwatch=api;
})(typeof window!=='undefined'?window:globalThis);
const widgets = [
  ['stopwatch','Stopwatch','alpine','On your','mark.','Press the top button to start or stop. Use the side button to reset.'],
  ['todo','To-do','coast','One thing','at a time.','Add a task, pick a due date or check something off your list.'],
  ['dino','Little Fox','lake','Take a','little break.','Tap to jump over obstacles. Tap again in midair for a double jump.'],
  ['xo','XO','aurora','Your','move.','You’re X. Pick a square and try to get three in a row before O does.'],
  ['emoji-face','Eyes','studio','Made you','look.','Move your pointer or drag a finger across the page. Watch where the eyes go.']
]
let watch = {elapsedMs:0,startedAt:0,revision:0}
let tasks = ['Plan a weekend hike','Pack the camera','Download the trail map'].map((text,id)=>({text,id:String(id),done:false,dueDate:'',revision:1}))
let serial = tasks.length
let xoTheme='light', best = 0, theme = 'light', current
function taskAction(p) {
  let task = tasks.find(t=>t.id===p.id)
  if (p.type==='add') {
    task={id:String(serial++),revision:1,text:p.text,done:false,dueDate:''}
    tasks.push(task)
  } else if (task && task.revision===p.revision) {
    if (p.type==='update') Object.assign(task,{text:p.text,dueDate:p.dueDate})
    if (p.type==='toggle') task.done=p.done
    if (p.type==='remove'||p.type==='restore') task.deleted=p.type==='remove'
    task.revision++
  } else return {ok:false}
  return {ok:true,task,tasks:tasks.filter(t=>!t.deleted)}
}
function respond(id,action,p) {
  if(id==='stopwatch' && action==='stopwatch-control') return watch=Stopwatch.transition(watch,p.action)
  if(id==='todo' && action==='todo-data') return {tasks:tasks.filter(t=>!t.deleted)}
  if(id==='todo' && action==='todo-action') return taskAction(p)
  if(id==='xo' && action==='xo-theme'){xoTheme=p.theme;return {ok:true}}
  if(id==='dino' && action==='dino-score'){
    if(p.operation==='save') best=Math.max(best,p.score)
    if(p.operation==='theme') theme=p.theme
    return {best,theme}
  }
}
window.addEventListener('message',e=>{
  const frame=[...stage.querySelectorAll('iframe')].find(f=>f.contentWindow===e.source)
  if(!frame || e.data?.type!=='widget-action')return
  const {action,payload,requestId}=e.data
  const reply={type:'widget-result',requestId}
  try{reply.value=respond(frame.dataset.id,action,payload)}catch{reply.error=true}
  e.source.postMessage(reply,'*')
})
function configure(frame){
  const customization=frame.dataset.id==='stopwatch'?watch:{xoTheme}
  frame.contentWindow.postMessage({type:'widget-customization',customization,powerSaver:false,suspended:frame.hidden || !visible},'*')
}
const tabs=root.querySelector('.demo-tabs')
for(const widget of widgets){
  const button=document.createElement('button')
  button.textContent=widget[1]
  button.onclick=()=>show(widget)
  tabs.append(button)
}
function show([id,name,scene,first,last,detail]){
  if(current?.dataset.id===id)return
  root.dataset.scene=scene
  const em=document.createElement('em')
  em.textContent=last
  root.querySelector('h2').replaceChildren(first+' ',em)
  root.querySelector('p').textContent=detail
  for(const button of tabs.children)button.setAttribute('aria-pressed',button.textContent===name)
  if(current){current.hidden=true;configure(current)}
  current=stage.querySelector('[data-id="'+id+'"]')
  if(current){current.hidden=false;configure(current);return}
  const frame=document.createElement('iframe')
  current=frame
  frame.dataset.id=id
  frame.title=name
  frame.setAttribute('sandbox','allow-scripts allow-forms')
  frame.onload=()=>configure(frame)
  frame.srcdoc=window.widgetDemos[id].replaceAll('@geist@',window.demoFont)
  stage.append(frame)
}
window.addEventListener('pointermove',e=>{
  if(!visible||current.dataset.id!=='emoji-face')return
  const r=current.getBoundingClientRect()
  current.contentWindow.postMessage({type:'cursor-position',x:e.clientX-r.left,y:e.clientY-r.top},'*')
})
show(widgets[0])
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting
  configure(current)
}).observe(root)
})()
