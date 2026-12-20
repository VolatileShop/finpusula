import {writeFileSync} from 'node:fs'
const r=await fetch('https://spk.gov.tr/istatistikler/basvurular/ilk-halka-arz-basvurusu',{signal:AbortSignal.timeout(30000)})
if(!r.ok)throw Error(r.status)
const rows=[]
for(const [row] of (await r.text()).matchAll(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi)){
 const cells=Array.from(row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi),m=>m[1].replace(/<[^>]*>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').trim())
 const [,name,date]=cells
 if(name&&/^\d{2}\.\d{2}\.\d{4}$/.test(date))rows.push([name,date])
}
if(rows.length<3)throw Error('SPK')
writeFileSync('docs/spk.js','const spk='+JSON.stringify({time:Date.now(),rows:rows.reverse()}))
console.log(rows.length,rows[0])

