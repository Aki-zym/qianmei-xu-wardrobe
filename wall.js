let wallIndex=0, wallGrid=false, disposeWall
function designRoom(rows){
 main.innerHTML=`<div class="gallery-head"><h1>Design Studies</h1><div class="switches"><button aria-pressed="${!wallGrid}">Gallery</button><button aria-pressed="${wallGrid}">Grid</button></div></div><div class="${wallGrid?'wall-grid':'room'}" role="region" aria-label="Design studies exhibition. Drag horizontally or use the left and right arrow keys."></div>`+(wallGrid?'':`<div class="gallery-foot"><div class="gesture" aria-hidden="true">
 <svg viewBox="0 0 126 42" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
 <path opacity=".45" stroke-dasharray="1 4" d="M9 16Q63 2 117 16"/>
 <g class="finger" stroke-width="1.5"><circle cx="60" cy="10" r="6" opacity=".35"/>
 <path fill="#f7f5ee" d="M58 23V10a2.2 2.2 0 0 1 4.4 0v8c0-3 4.4-3 4.4 0v1c0-2.8 4.3-2.6 4.3.4v1.3c0-2.5 4.1-2 4.1.7v5c0 4-2.6 6-2.6 9H60c-1-4-5-6-8-11-1.8-3 .9-5 3-3l3.4 3"/></g>
 </svg></div><div class="w-index"></div></div>`)
 const area=main.children[1],n=rows.length,wrap=x=>(x%n+n)%n
 const aspect=[.75,.75,680/1039,.707,1038/717,.94],linen=['#e2dcd1','#dbe0df','#e4dccf','#dadbd3','#e8dad6','#dfdbd2']
 let settle, wheelStart, pos=wallIndex,goal=pos,frame,drag,moved=false,width
 const panels=rows.map(([name,year,images],i)=>{
  let b=document.createElement('button')
  b.className='panel';b.style.cssText='--linen:'+linen[i]+';--aspect:'+aspect[i]+';--lean:'+[-.45,.32,-.35,.24,-.36,.4][i]+'deg;--align:'+(['center','center','center','right bottom','center','47% 50%'][i])
  b.innerHTML='<i class="trim"></i><span class="mount">'+pic(images[0])+'</span><span class="wall-label"><small>'+pad(i+1)+' &nbsp; / &nbsp; '+year+'</small>'+name+'</span>'
  b.onclick=e=>{if(e.detail&&moved)return;if(!wallGrid){hideHint();if(i===wrap(Math.round(pos))&&Math.abs(delta(i))>.001)go(Math.round(pos))}if(wallGrid||i===wrap(Math.round(pos))){wallIndex=i;openSet(rows[i])}else jump(i)}
  area.append(b)
  if(!wallGrid){
   let thumb=document.createElement('button');thumb.innerHTML=pic(images[0])+pad(i+1);thumb.setAttribute('aria-label',name);thumb.onclick=()=>jump(i);$('.w-index').append(thumb)
  }
  return b
 })
 const delta=i=>wrap(i-pos+n/2)-n/2
 function layout(){
  width=Math.min(area.clientWidth*(innerWidth<730?.78:.396),area.clientHeight*1.18)
  area.style.setProperty('--width',width+'px')
  panels.forEach((b,i)=>b.style.setProperty('--photo',Math.max(90,b.clientHeight-(wallGrid?96:112))*aspect[i]+'px'))
  if(!wallGrid)paint()
 }
 function paint(){
  // Chords of the inner wall share an edge at every angle.
  const theta=Math.PI/5,R=width/(2*Math.tan(theta/2)),focus=wrap(Math.round(pos))
  panels.forEach((b,i)=>{
   const d=delta(i),a=d*theta
   b.style.visibility=Math.abs(d)>1.96?'hidden':'visible'
   b.style.transform='translateX(-50%) perspective('+width*3.25+'px) translate3d('+R*Math.sin(a)+'px,0,'+R*(1-Math.cos(a))+'px) rotateY('+(-a)+'rad)'
   b.style.setProperty('--shade',Math.min(.28,.17*Math.abs(d)))
   b.tabIndex=i===focus?0:-1;b.setAttribute('aria-current',i===focus)
   $('.w-index').children[i].setAttribute('aria-current',i===focus)
  })
 }
 function hideHint(){main.querySelector('.gesture')?.classList.add('used')}
 function go(to){
  clearTimeout(settle);wheelStart=null;hideHint()
  cancelAnimationFrame(frame);goal=to;wallIndex=wrap(goal)
  let start=performance.now(),from=pos,duration=matchMedia('(prefers-reduced-motion: reduce)').matches?0:360+Math.abs(goal-pos)*120
  function step(now){
   const u=duration?Math.min(1,Math.max(0,(now-start)/duration)):1
   pos=from+(goal-from)*(1-Math.pow(1-u,3));paint()
   if(u<1)frame=requestAnimationFrame(step)
   else if(area.contains(document.activeElement))panels[wallIndex].focus({preventScroll:true})
  }
  frame=requestAnimationFrame(step)
 }
 function jump(i){go(goal+wrap(i-goal+n/2)-n/2)}
 const keys=e=>{if(!dlg.open&&!wallGrid&&!drag&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();go(goal+(e.key==='ArrowLeft'?-1:1))}}
 if(!wallGrid){
  area.onpointerdown=e=>{
   if(e.button!==0||drag)return
   clearTimeout(settle);wheelStart=null;hideHint()
   if(frame){cancelAnimationFrame(frame);frame=null}
   moved=false;drag={x:e.clientX,p:pos,id:e.pointerId,t:e.timeStamp}
  }
  area.onpointermove=e=>{
   if(!drag||drag.id!==e.pointerId)return
   const dx=e.clientX-drag.x
   if(!moved&&Math.abs(dx)<6)return
   if(!moved){cancelAnimationFrame(frame);area.setPointerCapture(e.pointerId);area.classList.add('dragging');moved=true}
   pos=drag.p-dx/width;paint()
  }
  area.onpointerup=area.onpointercancel=area.onlostpointercapture=e=>{
   if(!drag||drag.id!==e.pointerId)return
   let distance=pos-drag.p
   if(moved)go(Math.round(pos+(Math.abs(distance)>.065&&Math.abs(distance)<.5?Math.sign(distance)*(e.timeStamp-drag.t<320?.45:.28):0)))
   else if(pos!==goal)go(goal)
   area.classList.remove('dragging');drag=null
  }
  area.addEventListener('wheel',e=>{
   const dx=e.shiftKey&&!e.deltaX?e.deltaY:e.deltaX
   if(!dx||(!e.shiftKey&&Math.abs(dx)<=Math.abs(e.deltaY))||e.ctrlKey||drag)return
   e.preventDefault();hideHint();cancelAnimationFrame(frame);clearTimeout(settle)
   if(wheelStart==null)wheelStart=Math.round(pos)
   pos+=dx*(e.deltaMode===1?16:e.deltaMode===2?width:1)/width
   goal=Math.round(pos);paint()
   settle=setTimeout(()=>{
    const travel=pos-wheelStart
    go(Math.abs(travel)>.18&&Math.abs(travel)<.5?wheelStart+Math.sign(travel):Math.round(pos))
   },145)
  },{passive:false})
 }
 const watcher=new ResizeObserver(layout);watcher.observe(area);layout()
 if(!wallGrid&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const start=performance.now(),origin=pos
  function preview(now){
   const u=Math.max(0,Math.min(1,(now-start-280)/1600))
   pos=origin+.22*Math.sin(Math.PI*u)**2
   paint()
   if(u<1)frame=requestAnimationFrame(preview)
   else frame=null
  }
  frame=requestAnimationFrame(preview)
 }
 document.addEventListener('keydown',keys)
 disposeWall=()=>{watcher.disconnect();clearTimeout(settle);cancelAnimationFrame(frame);document.removeEventListener('keydown',keys)}
 main.querySelectorAll('.switches button').forEach((b,i)=>b.onclick=()=>{if(wallGrid!==!!i){wallGrid=!!i;render()}})
}
