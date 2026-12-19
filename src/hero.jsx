import {useEffect,useRef,useState} from 'react'
import GSAP from 'gsap/dist/gsap.js'
import {Icon,Brand,Badge,Label} from './ui.jsx'
const {gsap}=GSAP
const scenes={morning:'เช้า',midday:'บ่าย',evening:'เย็น',night:'กลางคืน'}

const source=id=>'assets/winter/'+(id==='midday'?'morning':id)
const nav={features:'ฟีเจอร์',try:'ลองจด',calendar:'ปฏิทิน', 'how-to':'วิธีใช้'}

function Town({scene,motion,visible,active,onReady,fail}){
 const stage=useRef(),film=useRef(),[loaded,setLoaded]=useState(false)
 const path=source(scene)
 const [started,start]=useState(false)
 useEffect(()=>{if(motion&&visible&&active)start(true)},[motion,visible,active])
 useEffect(()=>{
   let alive=true
   const images=Array.from(stage.current.querySelectorAll('img'))
   Promise.all(images.map(img=>img.decode().catch(()=>{}))).then(()=>{
     if(alive) {setLoaded(true);onReady()}
   })
   return ()=>{alive=false}
 },[])
 useEffect(()=>{
   const v=film.current
   if(!v)return
   if(motion&&visible&&active)v.play().catch(e=>{if(e.name!=='AbortError'&&v.isConnected)fail()})
   else v.pause()
 },[motion,visible,active,loaded,started])
 return <div ref={stage} className={'town '+scene+(loaded?' loaded':'')} aria-hidden="true">
  <div className="panorama">
   <img src={path+'-left.png'} alt=""/>
   <img src={path+'.png'} fetchPriority="high" alt=""/>
   <img src={path+'-right.png'} alt=""/>
   {loaded&&started&&<video ref={film} loop muted playsInline src={path+'.mp4'} onLoadedMetadata={e=>{e.currentTarget.currentTime=4}} poster={path+'.png'} onError={fail}/>}
  </div>
 </div>
}

function Atmosphere({moving}){
 const sky=useRef()
 useEffect(()=>{
   const canvas=sky.current,ctx=canvas.getContext('2d')
   let anim,t0=0
   function draw(t){
     if(moving)anim=requestAnimationFrame(draw)
     if(t&&t-t0<42)return
     t0=t
     const w=Math.ceil(canvas.clientWidth/2),h=Math.ceil(canvas.clientHeight/2)
     if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
     ctx.clearRect(0,0,w,h)
     for(let i=1;i<w*.28;i++){
       const y=(i*79.12+t*(.003+i%5*.0016))%h
       const x=(i*213.91+Math.sin(i+t*.00053)*7)%w
       const size=i%13?1:2
       ctx.fillStyle='rgba(255,250,225,'+(.33+.22*Math.sin(t*.001+i))+')'
       ctx.fillRect(Math.floor(x),Math.floor(y),size,size)
     }
   }
   draw(0)
   return ()=>cancelAnimationFrame(anim)
 },[moving])
 return <canvas className="snow" aria-hidden="true" ref={sky}/>
}

export function Hero(){
 const [scene,setScene]=useState('night'),[layers,setLayers]=useState(['night'])
 const [motion,setMotion]=useState(false),[visible,setVisible]=useState(false),[calm,setCalm]=useState(false)
 const [sound,setSound]=useState(false),[menu,setMenu]=useState(false)
 const hero=useRef(),audio=useRef(),scenery=useRef(),toggle=useRef(),pending=useRef('night')
 function switchTo(s){
   if(s===pending.current)return
   pending.current=s
   setLayers(ls=>ls.at(-1)===s?ls:[scene,s].filter((x,i,a)=>a.indexOf(x)===i))
 }
 function show(s){
   if(s!==pending.current)return
   setScene(s)
   setTimeout(()=>setLayers(ls=>ls.at(-1)===s&&pending.current===s?[s]:ls),1250)
 }
 useEffect(()=>{
   const q=new URLSearchParams(location.search).get('scene')
   if(Object.hasOwn(scenes,q))switchTo(q)
   const media=matchMedia('(prefers-reduced-motion: reduce)')
   function update(){setCalm(media.matches);setMotion(!media.matches&&!navigator.connection?.saveData)}
   update()
   media.addEventListener('change',update)
   let inView=true
   const view=()=>setVisible(inView&&!document.hidden)
   const observer=new IntersectionObserver(([e])=>{inView=e.isIntersecting;view()})
   observer.observe(hero.current)
   document.addEventListener('visibilitychange',view)
   return ()=>{observer.disconnect();document.removeEventListener('visibilitychange',view);media.removeEventListener('change',update)}
 },[])
 useEffect(()=>{
   const a=audio.current
   a.volume=.32
   if(sound&&visible){document.getElementById('video-launch')?.pause();a.play().catch(e=>{if(e.name!=='AbortError')setSound(false)})}
   else a.pause()
 },[sound,visible])
 useEffect(()=>{
   const canvas=scenery.current
   if(!motion||!visible||!matchMedia('(pointer:fine)').matches){
     gsap.set(canvas,{x:0,y:0});return
   }
   const x=gsap.quickTo(canvas,'x',{duration:1.6}),y=gsap.quickTo(canvas,'y',{duration:1.6})
   const move=e=>{x((.5-e.clientX/innerWidth)*14);y((.5-e.clientY/innerHeight)*9)}
   const reset=()=>{x(0);y(0)}
   const el=hero.current
   el.addEventListener('pointermove',move);el.addEventListener('pointerleave',reset)
   return ()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',reset);gsap.killTweensOf(canvas)}
 },[motion,visible])
 return <section id="top" ref={hero} className={'hero '+scene} aria-labelledby="title">
  <div ref={scenery} className="scenery">
   {layers.map(s=><Town key={s+(calm?'still':'')} scene={s} active={s===scene} motion={motion} visible={visible} onReady={()=>show(s)} fail={()=>setMotion(false)}/>)}
  </div>
  <div className="shade"/><Atmosphere moving={motion&&visible}/>
  <header onKeyDown={e=>{if(e.key==='Escape'){setMenu(false);toggle.current.focus()}}}>
   <Brand/>
   <nav className={menu?'open':''} id="navigation" aria-label="เมนูหลัก">
    {Object.entries(nav).map(([id,title])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{title}</a>)}
   </nav>
   <div className="actions">
    <audio ref={audio} preload="none" loop src="assets/winter/winter.mp3"/>
    <button className="circle" aria-label={sound?'ปิดเสียง':'เปิดเสียงดนตรี'} aria-pressed={sound} onClick={()=>setSound(!sound)}><Icon name={sound?'sound':'mute'}/></button>
    <a className="primary" href="#download" onClick={()=>setMenu(false)}><Icon name="download" size={18}/>ดาวน์โหลด</a>
    <button ref={toggle} className="hamburger" aria-label="เมนู" aria-controls="navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}><Icon name={menu?'close':'menu'}/></button>
   </div>
  </header>
  <div className="copy" onClick={()=>setMenu(false)}>
   <Label>Winter Edition</Label>
   <h1 id="title">จดเรื่องเงิน<br/><em>ให้เป็นเรื่องง่าย</em></h1>
   <p>พิมพ์รายรับรายจ่ายเหมือนแชตกับเพื่อน<br/>ให้น้อง Pocket ช่วยแยกหมวดหมู่และสรุปยอดให้</p>
   <div className="badges"><Badge ios/><Badge/></div>
  </div>
  <div className="hero-bottom">
   <a href="#features" className="scroll"><span className="circle"><Icon name="down" size={18}/></span>เลื่อนเพื่อสำรวจ</a>
   <div className="times" role="group" aria-label="เลือกช่วงเวลาในเมือง Pocket">
    {Object.entries(scenes).map(([s,label])=><button key={s} aria-pressed={s===scene} onClick={()=>switchTo(s)}><Icon name={s}/>{label}</button>)}
   </div>
   <button className="circle motion" aria-pressed={motion} aria-label={motion?'หยุดภาพเคลื่อนไหว':'เล่นภาพเคลื่อนไหว'} onClick={()=>setMotion(!motion)}><Icon name={motion?'pause':'play'}/></button>
  </div>
 </section>
}





