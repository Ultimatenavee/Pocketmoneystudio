import {useRef,useState} from 'react'
import {Icon,Label} from './ui.jsx'

const base='video/two-cities/'
const chapters=[
 {start:0,  image:'market', title:'เช้าที่ตลาดริมน้ำ'},
 {start:17.3,image:'rail',   title:'ไปให้ทันรถไฟเที่ยวเย็น'},
 {start:27.3,image:'snow',   title:'ตามหาแสงเหนือที่เมืองหิมะ'},
 {start:44.55,image:'room',  title:'อุ่นข้างเตาผิงกับสองพี่น้อง'},
 {start:47.6,image:'budget', title:'ทริปนี้เหลือเงินเท่าไหร่?'}
]

export function Showcase(){
 const player=useRef(null)
 const [active,setActive]=useState(-1)
 const [playing,setPlaying]=useState(false)
 const [failed,setFailed]=useState(false)
 function update(v){
  const index=chapters.reduce((current,chapter,i)=>v.currentTime>=chapter.start?i:current,0)
  setActive(index)
 }
 function go(start){
  const v=player.current
  setFailed(false)
  if(v.error)v.load()
  v.currentTime=start
  v.play().catch(error=>{if(error.name!=='AbortError')setFailed(true)})
  const {top,bottom}=v.getBoundingClientRect()
  if(top<0 || bottom>window.innerHeight)v.scrollIntoView({block:'center'})
 }
 return <section id="how-to" className="showcase" aria-labelledby="film-title">
  <div className="wrap cinema">
   <div className="synopsis">
    <Label>Pocket Cinema · 01:00</Label>
    <h2 id="film-title">สองเมือง<wbr/>ในงบ <span>300 บาท</span></h2>
    <p>ตามเฌอลินน์กับฌาร์ลอตต์เที่ยวตลาดริมน้ำกรุงเทพฯ <wbr/>แล้วขึ้นรถไฟไปดูแสงเหนือที่เมืองหิมะ</p>
   </div>
   <div className="screen">
    <video id="video-launch" ref={player} width="1080" height="1920" controls playsInline preload="none"
      src={base+'pocket-60.mp4'} poster={base+'poster.webp'} aria-label="สองเมืองในงบ 300 บาท ความยาว 60 วินาที"
      onPlay={e=>{setPlaying(true);setFailed(false);update(e.currentTarget)}}
      onTimeUpdate={e=>update(e.currentTarget)} onPause={()=>setPlaying(false)}
      onEnded={()=>{setPlaying(false);setActive(-1)}} onError={()=>setFailed(true)}/>
    {failed&&<div className="film-error" role="alert">โหลดวิดีโอไม่สำเร็จ <a href={base+'pocket-60.mp4'}>เปิดคลิปโดยตรง</a></div>}
   </div>
   <div className="stops">
    <div className="film-meta"><strong>เลือกฉาก</strong><span>Full HD　·　60 fps</span></div>
    {chapters.map(({start,image,title},i)=>
     <button type="button" key={image} aria-controls="video-launch" aria-current={active===i?'true':undefined}
       onClick={()=>playing&&active===i?player.current.pause():go(start)}
       aria-label={(playing&&active===i?'หยุดชั่วคราว ':'เล่นฉาก ')+title}>
      <img loading="lazy" src={base+image+'.webp'} alt="" width="76" height="48"/>
      <small>00:{String(Math.floor(start)).padStart(2,'0')}</small>
      <span>{title}</span><Icon name={playing&&active===i?'pause':'play'} size={18}/>
     </button>)}
    <p className="film-note">ภาพจากโหมดตัวอย่างของรุ่นที่กำลังพัฒนา<br/>ภาพและฟีเจอร์อาจต่างจากรุ่นที่ดาวน์โหลดได้</p>
    <a className="see-tales" href="/tales/"><img src="assets/galleria/friends.png" width="68" height="34" loading="lazy" alt=""/>ดู Pocket Tales ทั้ง 10 ตอน <Icon name="arrow" size={18}/></a>
   </div>
  </div>
 </section>
}
