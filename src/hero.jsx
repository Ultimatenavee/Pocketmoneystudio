import {useEffect,useRef,useState} from 'react'
import {Icon,Brand,Badge,Label} from './ui.jsx'
const scenes={morning:'เช้า',evening:'เย็น',night:'กลางคืน'}

const source=id=>'assets/galleria/'+id
const nav={features:'ฟีเจอร์',try:'ลองจด',calendar:'ปฏิทิน', 'how-to':'ชมคลิป'}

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
   <img src={path+'.webp'} fetchPriority="high" alt=""/>
   {loaded&&started&&<video ref={film} loop muted playsInline src={path+'.mp4'} poster={path+'.webp'} onError={fail}/>}
  </div>
 </div>
}

export function Hero(){
 const [scene,setScene]=useState('night'),[layers,setLayers]=useState(['night'])
 const [motion,setMotion]=useState(false),[visible,setVisible]=useState(false),[calm,setCalm]=useState(false)
 const [sound,setSound]=useState(false),[menu,setMenu]=useState(false)
 const hero=useRef(),audio=useRef(),toggle=useRef(),pending=useRef('night')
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
   const h=new Date().getHours()
   switchTo(Object.hasOwn(scenes,q)?q:h>=5&&h<16?'morning':h>=16&&h<19?'evening':'night')
   const media=matchMedia('(prefers-reduced-motion: reduce)')
   function update(){setCalm(media.matches);setMotion(!media.matches&&!navigator.connection?.saveData)}
   update()
   media.addEventListener('change',update)
   // A direct film link should not start the large animated city behind it.
   if(location.hash==='#how-to')document.getElementById('how-to')?.scrollIntoView({behavior:'instant'})
   let inView=false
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
 return <section id="top" ref={hero} className={'hero '+scene} aria-labelledby="title">
  <div className="scenery">
   {layers.map(s=><Town key={s+(calm?'still':'')} scene={s} active={s===scene&&s===pending.current} motion={motion} visible={visible} onReady={()=>show(s)} fail={()=>setMotion(false)}/>)}
  </div>
  <div className="shade"/>
  <header onKeyDown={e=>{if(e.key==='Escape'){setMenu(false);toggle.current.focus()}}}>
   <Brand/>
   <nav className={menu?'open':''} id="navigation" aria-label="เมนูหลัก">
    {Object.entries(nav).map(([id,title])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{title}</a>)}
    <a href="/tales/" className="tales-nav">Pocket Tales</a>
   </nav>
   <div className="actions">
    <audio ref={audio} preload="none" loop src="assets/winter/winter.mp3"/>
    <button className="circle" aria-label={sound?'ปิดเสียง':'เปิดเสียงดนตรี'} aria-pressed={sound} onClick={()=>setSound(!sound)}><Icon name={sound?'sound':'mute'}/></button>
    <a className="primary" href="#download" onClick={()=>setMenu(false)}><Icon name="download" size={18}/>ดาวน์โหลด</a>
    <button ref={toggle} className="hamburger" aria-label="เมนู" aria-controls="navigation" aria-expanded={menu} onClick={()=>setMenu(!menu)}><Icon name={menu?'close':'menu'}/></button>
   </div>
  </header>
  <div className="copy" onClick={()=>setMenu(false)}>
   <Label>Pocket · ตลาดริมน้ำ</Label>
   <h1 id="title">จดเรื่องเงิน<br/><em>ในเมืองของคุณ</em></h1>
   <p>จดรายรับรายจ่าย สแกนสลิป เช็กงบวันนี้</p>
   <a className="film-link" href="#how-to"><Icon name="play" size={17}/>สองเมืองใน 60 วินาที</a>
   <a className="film-link series-link" href="/tales/">Pocket Tales <Icon name="arrow" size={15}/></a>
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





