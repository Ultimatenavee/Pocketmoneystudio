import {useState} from 'react'
import {entries,satang,money,categories} from './money.mjs'
import {Icon,Label} from './ui.jsx'

const examples=['กาแฟ 55 รถไฟ 40','ข้าว 80 ค่าน้ำ 320','หนังสือ 250 แท็กซี่ 95']
export function Demo(){
 const [text,setText]=useState(examples[0]),[rows,setRows]=useState([]),[error,setError]=useState(false),[done,save]=useState(false)
 function split(value){
   setText(value);save(false)
   const result=entries(value)
   setRows(result);setError(!result.length)
 }
 function edit(i,field,value){setRows(r=>r.map((row,j)=>i===j?{...row,[field]:value}:row))}
 const valid=rows.every(r=>satang(r.amount)>0&&r.name.trim())
 const total=rows.reduce((sum,r)=>sum+satang(r.amount),0)
 return <section className="trial" id="try">
  <div className="wrap pair">
   <div>
    <Label>Try Pocket</Label>
    <h2>วันนี้จ่ายอะไรไปบ้าง</h2>
    <p>พิมพ์ชื่อกับจำนวนเงินต่อกันได้เลย น้อง Pocket จะแยกรายจ่ายให้ทีละบรรทัด ลองแก้ชื่อ ยอดเงิน หรือหมวดหมู่ก่อนยืนยันดูได้</p>
    <div className="samples">{examples.map(x=><button onClick={()=>split(x)} key={x}>{x}</button>)}</div>
    <small>ทดลองได้โดยไม่ต้องสมัคร ข้อมูลอยู่แค่ในหน้านี้และหายไปเมื่อโหลดใหม่</small>
   </div>
   <div className="notebook">
    <div className="byline"><img src="assets/app-icon.webp?v=santa" width="46" height="46" loading="lazy" alt=""/><b>น้อง Pocket</b><small>โหมดทดลอง</small></div>
    {!done&&<form className="chat" onSubmit={e=>{e.preventDefault();split(text)}}>
     <input aria-label="ลองพิมพ์รายจ่าย" value={text} autoComplete="off" maxLength={120} placeholder="กาแฟ 55 รถไฟ 40" onChange={e=>{setText(e.target.value);setRows([]);setError(false)}}/>
     <button className="circle" aria-label="แยกรายจ่าย"><Icon name="arrow"/></button>
    </form>}
    <div aria-live="polite">
     {error&&<p>ลองพิมพ์ชื่อแล้วตามด้วยยอดเงิน เช่น กาแฟ 55.50 ใส่ได้ครั้งละ 8 รายการ</p>}
     {!error&&!rows.length&&<p>กดลูกศรเพื่อดูยอดรวม หรือเลือกข้อความตัวอย่างได้เลย</p>}
     {rows.length>0&&<>
      <p>{done?'ยืนยันในตัวอย่างแล้ว':'ตรวจรายจ่ายก่อนยืนยัน'}</p>
      {rows.map((r,i)=>done?<div className="summary" key={i}><span>{r.name}<small>{r.category}</small></span><b>{money(satang(r.amount))}</b></div>:
      <div className="entry" key={i}>
       <input aria-label={'ชื่อรายการ '+(i+1)} value={r.name} onChange={e=>edit(i,'name',e.target.value)} maxLength="50"/>
       <input aria-label={'ยอดเงิน '+(i+1)} value={r.amount} onChange={e=>edit(i,'amount',e.target.value)} inputMode="decimal" maxLength="16"/>
       <select aria-label={'หมวดหมู่ '+(i+1)} value={r.category} onChange={e=>edit(i,'category',e.target.value)}>{Object.keys(categories).map(c=><option key={c}>{c}</option>)}</select>
      </div>)}
      {valid?<div className="summary sum">รวม {rows.length} รายการ <b>{money(total)}</b></div>:<p>ใส่ชื่อและยอดมากกว่า 0 บาท ทศนิยมไม่เกินสองตำแหน่ง</p>}
      <button className="primary" disabled={!valid} onClick={()=>{if(done){setRows([]);setText('')}save(!done)}}>{done?'ลองจดใหม่':'ยืนยันรายการตัวอย่าง'}</button>
     </>}
    </div>
   </div>
  </div>
 </section>
}

const dates={1:['เงินเดือน',2500000],5:['ค่าเช่าบ้าน',-650000],19:['กาแฟและมื้อกลางวัน',-27500],25:['ค่าน้ำและค่าไฟ',-185000],28:['อินเทอร์เน็ตบ้าน',-59900]}
export function Calendar(){
 const [day,setDay]=useState(25)
 const event=dates[day]
 return <section className="wrap pair calendar" id="calendar">
  <div>
   <Label>Money calendar</Label>
   <h2>ก่อนสิ้นเดือน<br/>มีบิลไหนรออยู่</h2>
   <p>แตะวันที่มีจุดสีทองเพื่อดูรายการตัวอย่าง เปิดปฏิทินในแอปเพื่อเช็กวันเงินเข้าและวันที่ต้องจ่ายบิล</p>
   <div className="selected" aria-live="polite"><small>{day} ธันวาคม 2569{event?(day>19?' · ค้างจ่าย':event[1]>0?' · รับแล้ว':' · จ่ายแล้ว'):''}</small>
    <div className="summary">{event?<>{event[0]}<b>{event[1]>0?'+':'−'}{money(Math.abs(event[1]))}</b></>:'ไม่มีรายการในวันนี้'}</div>
   </div>
  </div>
  <div className="month"><div className="summary"><strong>ธันวาคม 2569</strong><small>ข้อมูลตัวอย่าง</small></div>
   <div className="days">{['จ','อ','พ','พฤ','ศ','ส','อา'].map(d=><span key={d}>{d}</span>)}<span/>
   {Array.from({length:31},(_,i)=>i+1).map(d=><button key={d} aria-pressed={day===d} aria-label={d+' ธันวาคม'+(dates[d]?' มีรายการ':'')} onClick={()=>setDay(d)} className={dates[d]?'marked':''}>{d}</button>)}</div>
  </div>
 </section>
}
