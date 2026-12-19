import {test} from 'node:test'
import assert from 'node:assert/strict'
import {entries,satang,money} from './money.mjs'
test('groups expenses without spaces and formats satang',()=>{
 const rows=entries('กาแฟ50.50 รถไฟ 60 ค่าน้ำ 1,200.25 บาท')
 assert.deepEqual(rows.map(x=>x.category),['อาหารและเครื่องดื่ม','เดินทาง','บ้านและบิล'])
 assert.equal(money(rows.reduce((n,x)=>n+satang(x.amount),0)),'฿1,310.75')
 assert.equal(satang('0.01')+satang('0.09'),10)
})
test('unknown category remains editable',()=>assert.equal(entries('ของฝาก 10')[0].category,'อื่น ๆ'))
test('invalid amounts and unfinished expense lists are not silently saved',()=>{
 for(const s of ['0','10.001','-2','1,2','99999999999999999'])assert.equal(satang(s),0)
 for(const s of ['ค่ารถ','กาแฟ 0','ข้าว 50 ค่ารถ','กาแฟ-15','รถไฟ 0.001','กาแฟ 50 '.repeat(9)])assert.deepEqual(entries(s),[])
})
