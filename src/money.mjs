export const categories={
 'อาหารและเครื่องดื่ม':/กาแฟ|ข้าว|อาหาร|ชานม|ขนม|ก๋วยเตี๋ยว|ชาเขียว|น้ำดื่ม|มื้อ|coffee|cafe/i,
 'เดินทาง':/รถ|แท็กซี่|bts|mrt|grab|taxi|เดินทาง|น้ำมัน|วิน/i,
 'บ้านและบิล':/ค่าไฟ|ค่าน้ำ|เน็ต|บิล|โทรศัพท์|ค่าเช่า/,
 'สุขภาพ':/ค่ายา|หมอ|คลินิก|ฟิตเนส|โรงพยาบาล/,
 'ช้อปปิ้ง':/เสื้อ|รองเท้า|กระเป๋า|ของใช้|ช้อป/,
 'ไลฟ์สไตล์':/หนัง|เกม|ดนตรี|คอนเสิร์ต|เที่ยว/,
 'อื่น ๆ':null
}
export const money=n=>'฿'+(n/100).toLocaleString('th-TH',{minimumFractionDigits:2, maximumFractionDigits:2})
export function satang(s){
 if(!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(s))return 0
 const [b,f='']=s.replaceAll(',','').split('.')
 const n=Number(b)*100+Number(f.padEnd(2,'0'))
 return n<=99999999999?n:0
}
export function entries(text){
 const rows=[]
 let rest=text.trim()
 while(rest){
  const m=rest.match(/^([^\d.,+\-]+?)\s*฿?\s*(\d{1,3}(?:,\d{3})+|\d+)(\.\d{1,2})?\s*(?:บาท|บ\.|฿)?/)
  if(!m||rows.length===8)return []
  const name=m[1].trim(),amount=(m[2]+(m[3]||'')).replaceAll(',','')
  if(!name||!satang(amount)||!/[a-zก-ฮ]/i.test(name))return []
  const category=Object.keys(categories).find(k=>categories[k]?.test(name))||'อื่น ๆ'
  rows.push({name,amount,category})
  rest=rest.slice(m[0].length).replace(/^[\s,+]+/,'')
 }
 return rows
}
