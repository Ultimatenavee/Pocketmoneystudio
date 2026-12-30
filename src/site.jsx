import {useRef,useState} from 'react'
import {Hero} from './hero.jsx'
import {Demo,Calendar} from './demo.jsx'
import {Icon,Label,Brand,Badge} from './ui.jsx'
const slides=[
 ['city','เช้าจรดค่ำที่ตลาดริมน้ำ','ในรุ่นทดสอบ เมืองเปลี่ยนแสงตามเวลา แตะสถานีรถไฟเพื่อย้อนดูค่าเดินทาง หรือแตะตลาดริมน้ำเพื่อดูยอดช้อปปิ้ง'],
 ['voice','พูดทีเดียว จดได้หลายรายการ','แตะไมค์แล้วพูดว่า “กาแฟห้าสิบ ข้าวหกสิบ ค่ารถสามสิบห้า” ตรวจชื่อ ยอด หมวด และกระเป๋าก่อนกดบันทึก จดด้วยเสียงภาษาไทยได้สูงสุด 20 รายการต่อครั้งในรุ่นทดสอบ'],
 ['wallets','แยกกระเป๋า เห็นยอดรวม','รุ่นทดสอบให้ตั้งชื่อและแยกยอดเงินแต่ละใบได้ Free รวม 3 ใบ และ Premium รวม 5 ใบ นับกระเป๋าธนาคารกับเงินสดสองใบแรกด้วย เมื่อสิทธิ์หมด ยอดและประวัติยังอยู่ครบ'],
 ['records','เงินเข้า เงินออก','ดูยอดรับ ยอดจ่าย และบิลที่ยังค้างในเดือนเดียวกัน แยกดูเงินสดกับเงินในธนาคารได้ด้วยการเลือกกระเป๋า'],
 ['calendar','ปฏิทินของเดือนนี้','ย้อนดูวันที่มีรายจ่าย แล้วมองไปข้างหน้าว่าบิลไหนกำลังจะถึงกำหนด จะได้กันเงินไว้ทัน'],
 ['daily','วันนี้ใช้ได้เท่าไร','ดูงบคงเหลือวันนี้ ยอดที่จ่ายไป และค่าเฉลี่ยต่อวันหลังกันเงินสำหรับบิลกับเงินออมไว้แล้ว แตะตั๋วเพื่อดูวิธีคำนวณ']
]
function Gallery(){
 const [i,set]=useState(0),start=useRef(null)
 const change=n=>set(v=>(v+n+slides.length)%slides.length)
 const [shot,title,text]=slides[i]
 return <section id="features" className="gallery wrap pair" aria-label="แกลเลอรีแอป">
  <div className="description">
   <Label>ตัวอย่างรุ่นใหม่ · อยู่ระหว่างทดสอบ</Label>
   <h2>หนึ่งวันในเมืองเล็ก ๆ<br/>ของคุณ</h2>
   <div aria-live="polite" className="slide-copy" key={i}><h3>{title}</h3><p>{text}</p></div>
   <div className="pager">
    <button className="circle" aria-label="ภาพก่อนหน้า" onClick={()=>change(-1)}><Icon name="left"/></button>
    <span>0{i+1}　/　0{slides.length}</span>
    <button className="circle" aria-label="ภาพถัดไป" onClick={()=>change(1)}><Icon name="right"/></button>
   </div>
   <a href="#try" className="line-link">ลองจดรายจ่าย <Icon name="arrow" size={18}/></a>
  </div>
  <figure onTouchStart={e=>start.current=e.touches[0].clientX} onTouchEnd={e=>{let d=e.changedTouches[0].clientX-start.current;if(Math.abs(d)>52)change(d<0?1:-1)}}>
   <span className="vertical" aria-hidden="true">POCKET MONEY STUDIO</span>
   <div className={'frame '+shot}><img key={shot} loading="lazy" src={'assets/galleria/'+shot+'.webp'} alt={'หน้า'+title+' ในแอป Pocket'}/></div>
   <figcaption>ภาพจากรุ่นทดสอบ · ข้อมูลตัวอย่าง</figcaption>
  </figure>
 </section>
}
const chapters=[['จดเหมือนแชต',10],['สแกนสลิป',16],['ปฏิทิน',20],['บิล',30],['งบประมาณ',40],['ลองก่อนตัดสินใจ',50],['ข้อมูลของคุณ',65]]
function Tutorial(){
 const video=useRef()
 function go(t){
  const v=video.current
  v.currentTime=t
  v.play().catch(()=>{})
 }
 return <section id="how-to" className="tutorial"><div className="wrap">
  <Label>Getting started</Label><h2>รู้จัก Pocket ใน 75 วินาที</h2>
  <div className="film">
   <video id="video-launch" ref={video} poster="video/pocket-launch-poster.webp" preload="none" controls playsInline src="video/pocket-launch.mp4" aria-label="วิธีใช้ Pocket Money"/>
   <div className="chapters">{chapters.map(([label,t])=><button key={t} onClick={()=>go(t)}><small>{t>=60?'01':'00'}:{String(t%60).padStart(2,'0')}</small>{label}<Icon name="play" size={16}/></button>)}</div>
  </div>
  <small>คลิปแนะนำจากเวอร์ชันก่อน หน้าตาบางส่วนอาจต่างจากเวอร์ชันที่คุณใช้</small>
 </div></section>
}
function Download(){
 return <section id="download">
  <img className="station-friends" src="assets/galleria/friends.png" width="210" loading="lazy" alt=""/>
  <h2>พา Pocket ไปด้วยทุกวัน</h2>
  <p>สแกนรหัส QR หรือแตะเพื่อดาวน์โหลดรุ่นปัจจุบัน ฟีเจอร์ที่อยู่ระหว่างทดสอบจะทยอยเปิดให้ใช้ภายหลัง</p>
  <div className="stores">
   {['ios','android'].map(id=><div key={id} id={id}><img loading="lazy" src={'assets/download/'+id+'-qr.png'} alt={'QR สำหรับ '+id} width="148" height="148"/><Badge ios={id==='ios'}/><small>{id==='ios'?'iPhone และ iPad':'Android'}</small></div>)}
  </div>
 </section>
}
function Footer(){
 return <footer><div className="wrap">
  <div className="footer-grid">
   <div><Brand/><p>Pocket ไม่เชื่อมบัญชีธนาคารเพื่อดึงยอดอัตโนมัติ และไม่โอนเงินจริง ตรวจข้อมูลทุกครั้งก่อนบันทึก</p><p>ให้บริการโดย Navee Vainavee</p></div>
   <div><b>ติดต่อเรา</b><a href="mailto:pocketmoneystudiolab@gmail.com">pocketmoneystudiolab@gmail.com</a><a href="support.html">ติดต่อและแจ้งปัญหา</a><p>อย่าส่งรหัสผ่าน OTP หรือรูปบัตรประชาชนทางอีเมล</p></div>
   <div><b>นโยบายและบัญชี</b><div><a href="privacy-th.html">นโยบายความเป็นส่วนตัว</a> · <a href="privacy-en.html">Privacy policy</a></div><div><a href="terms-th.html">ข้อกำหนดการใช้บริการ</a> · <a href="terms-en.html">Terms</a></div><a href="delete-account.html">ขอลบบัญชีและข้อมูล</a></div>
  </div>
  <small>© 2026 Pocket Money Studio　·　App Store เป็นเครื่องหมายการค้าของ Apple Inc.　·　Google Play เป็นเครื่องหมายการค้าของ Google LLC</small>
 </div></footer>
}
export function Site(){
 return <><a className="skip" href="#features">ข้ามไปเนื้อหา</a><main id="main"><Hero/><Gallery/><Demo/><Calendar/><Tutorial/><Download/></main><Footer/></>
}

