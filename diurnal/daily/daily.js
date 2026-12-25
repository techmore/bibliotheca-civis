'use strict'
const $=id=>document.getElementById(id)
const names=['Matins','Lauds','Prime','Terce','Sext','None','Vespers','Compline']
const times=['2 am · Night','6 am · Dawn','7 am · Morning','9 am · Midmorning','Noon','3 pm · Afternoon','6 pm · Evening','9 pm · Bedtime']
const starts=[0,5,7,9,12,15,17,20]
const saints={
 '12-16':'Ember Wednesday of Advent','12-18':'Ember Friday of Advent','12-19':'Ember Saturday of Advent','12-20':'Fourth Sunday of Advent','12-21':'St Thomas the Apostle','12-24':'Christmas Eve','12-25':'The Nativity of the Lord','12-26':'St Stephen','12-27':'Sunday in the Christmas octave','12-28':'The Holy Innocents','01-01':'Octave of the Nativity','01-03':'Second Sunday of Christmas','01-06':'Epiphany','01-10':'First Sunday after Epiphany','01-13':'Baptism of the Lord','01-17':'Second Sunday after Epiphany','01-20':'Sts Fabian and Sebastian','01-21':'St Agnes','01-24':'Septuagesima Sunday','01-25':'Conversion of St Paul','01-27':'St John Chrysostom','01-31':'Sexagesima Sunday','02-01':'St Ignatius of Antioch','02-02':'Purification of the Blessed Virgin Mary','02-05':'St Agatha','02-07':'Quinquagesima Sunday','02-10':'Ash Wednesday','02-14':'First Sunday of Lent','02-17':'Ember Wednesday of Lent','02-19':'Ember Friday of Lent','02-20':'Ember Saturday of Lent','02-21':'Second Sunday of Lent','02-24':'St Matthias the Apostle','02-28':'Third Sunday of Lent','03-07':'Fourth Sunday of Lent','03-12':'St Gregory the Great','03-14':'Passion Sunday'}
const date=$('date'),min=date.min,max=date.max,cache={}
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,10)}
const local=d=>new Date(d+'T12:00:00')
const move=(d,n)=>new Date(Date.parse(d)+86400000*n).toISOString().slice(0,10)
const fmt=(d,opts)=>local(d).toLocaleDateString('en-US',opts)
function feast(d){
 const x=d.slice(5)
 if(saints[x])return saints[x]
 if(['01-02','01-09','01-16','01-23','01-30','02-06'].includes(x))return 'Saturday of Our Lady'
 return d<'2026-12-20'?'Third week of Advent':d<'2026-12-25'?'Fourth week of Advent':d<'2027-01-02'?'Christmas octave':d<'2027-01-06'?'Christmastide':d<'2027-01-14'?'Epiphanytide':d<'2027-01-17'?'First week after Epiphany':d<'2027-01-24'?'Second week after Epiphany':d<'2027-01-31'?'Septuagesima':d<'2027-02-07'?'Sexagesima':d<'2027-02-10'?'Quinquagesima':d<'2027-02-14'?'After Ash Wednesday':d<'2027-02-21'?'First week of Lent':d<'2027-02-28'?'Second week of Lent':d<'2027-03-07'?'Third week of Lent':d<'2027-03-14'?'Fourth week of Lent':'Passiontide'
}
let day,hour,mode=1,size=19,steps=[],ids=[],firstVespers=false,pos=0,request=0,active=false,auto=true
let guide=true
try{guide=localStorage.getItem('diurnal-guide')!=='off'}catch(e){}
function duration(d,h){
 const count=officeWords[d][h]
 return Math.ceil(count/125)+'–'+Math.ceil(count/95)+' min'
}
function icon(i){
 const shape=i===0||i===7?'<path d="M24 3a15 15 0 1 0 13 23A16 16 0 0 1 24 3Z"/><path d="M31 3v10m-5-5h10"/>':
 '<circle cx="20" cy="20" r="8"/>'+Array.from({length:12},(_,j)=>'<path d="M20 3v5" transform="rotate('+30*j+' 20 20)"/>').join('')+
 (i===4?'':'<path fill="var(--face)" stroke="none" d="M0 '+[0,20,25,32,0,32,20][i]+'h40v20H0Z"/><path d="M2 0h36m-28 5h20m-13 5h6" transform="translate(0 '+[0,20,25,32,0,32,20][i]+')"/>')
 return '<svg aria-hidden="true" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="1.5">'+shape+'</svg>'
}
function home(d){
 active=false;request++;day=d;date.value=d
 $('reader').hidden=true;$('home').hidden=false;$('notice').textContent=''
 document.title='Daily prayer · Bibliotheca Civis'
 $('prev').disabled=d<=min;$('next').disabled=d>=max
 $('weekday').textContent=(d===today()?'Today · ':'')+fmt(d,{weekday:'long'})
 $('heading').textContent=fmt(d,{month:'long',day:'numeric',year:'numeric'})
 $('feast').textContent=feast(d)
 const suggestion=starts.filter(h=>h<=new Date().getHours()).length-1
 $('hours').replaceChildren()
 names.forEach((name,i)=>{
  const b=document.createElement('button'),now=i===suggestion&&d===today()
  b.className='hour'+(now?' now':'')
  b.innerHTML=icon(i)+'<strong>'+name+'</strong><small>'+times[i]+'</small><span class="status">'+duration(d,i)+'</span>'
  if(now)b.setAttribute('aria-current','time')
  b.onclick=()=>{location.hash=d+'/'+i}
  $('hours').append(b)
 })
 if(today()<min||today()>max)$('notice').textContent='This edition covers December 16, 2026 through March 15, 2027.'
 window.scrollTo(0,0)
}
function pages(){
 const w=local(day).getDay(),i=Math.min(2,w)
 return [null,[39,59,76,89,102,118,133][w],[146,3,10,16,21,25,32][w],[152,164,184][i],[156,171,191][i],[160,178,198][i],[203,212,220,226,235,243,249][w],260][hour]
}
// Plain weekdays, Sunday first. Text shared with these days is in the weekly pages.
const plainDays=[['2027-01-17'],['2027-01-18'],['2027-01-19'],['2027-02-03'],['2027-01-14'],['2027-01-15'],['2027-02-13']]
const feasts=['12-21','12-24','12-25','12-26','12-28','01-01','01-06','01-13','01-20','01-21','01-25','01-27','02-01','02-02','02-05','02-24','03-12']
const indexOf=(list,name)=>list.findIndex(i=>cache[hour][1][i][0]===name)
function beforeKyrie(d){
 const list=cache[hour][0][d][1]
 return list.slice(0,indexOf(list,'Kyrie'))
}
function isWeekly(n){
 const w=local(day).getDay(),kyrie=indexOf(ids,'Kyrie')
 if(n>kyrie)return false
 const eveOfSunday=hour===6&&w===6
 const song=steps.findIndex(s=>s[0]==='Benedictus'||s[0]==='Magnificat')
 // Sundays and the Saturday in plainDays have their own antiphon for the Benedictus and Magnificat.
 if((w===0||w===6)&&song>=0&&n>=song-1)return false
 return (eveOfSunday?['2027-01-16']:plainDays[w]).some(d=>beforeKyrie(d).includes(ids[n]))
}
function lookUp(n){
 const w=local(day).getDay(),d=firstVespers?move(day,1):day,x=d.slice(5)
 if(hour<6&&w===6&&feast(day)==='Saturday of Our Lady')return 'Our Lady (129)+'
 if(d<='2027-01-13')for(const anchor of ['2026-12-25','2027-01-01','2027-01-06']){
  if(d>anchor&&beforeKyrie(anchor).includes(ids[n]))return 'Look up '+fmt(anchor,{month:'short',day:'numeric'})
 }
 if(feasts.includes(x))return 'Look up '+fmt(d,{month:'short',day:'numeric'})
 if(local(d).getDay()===0)return firstVespers?'Look up tomorrow’s Sunday':'Look up this Sunday'
 return 'Look up '+(d<'2026-12-25'?'Advent':d<'2027-01-06'?'Christmas season':d<'2027-01-14'?'Epiphany':d<'2027-02-10'?'the season':d<'2027-03-14'?'Lent':'Passiontide')
}
function collectPage(n){
 const w=local(day).getDay()
 if(w&&!firstVespers){
  const sunday=move(day,-w)
  if(sunday>=min){
   const list=cache[hour][0][sunday][1]
   if(list[indexOf(list,'Collect')]===ids[n])return 'Look up last Sunday'
  }
 }
 return lookUp(n)
}
function psalmPage(name){
 const number=Number((name.match(/^Psalm (\d+)/)||[])[1])
 if(hour===1&&steps.some(s=>s[0]==='Psalm 92'))return 'Festal · 44+'
 if(hour!==6||!number)return 'From '+pages()
 // Feasts borrow psalms from several evenings, and two from the daytime hours.
 const table=[[109,112,203],[113,116,212],[121,121,184],[126,126,198],[128,128,212],[129,132,220],[134,137,226],[138,140,235],[141,143,243],[145,147,249]]
 if(number===144)return 'From '+(name.includes('(1-9)')?243:249)
 return 'From '+(table.find(r=>number>=r[0]&&number<=r[1])||[0,0,pages()])[2]
}
function reference(n,i){
 if(hour===0)return 'Breviary'
 const before=steps.slice(0,i).map(s=>s[0])
 const after=name=>before.includes(name)
 const w=Math.min(local(day).getDay(),2)
 if(hour===7){
  if(n==='Marian antiphon')return 'pp. 265–269'
  if(i<=2)return 'p. 256'
  if(after('Kyrie')||n==='Kyrie')return 'pp. 264–265'
  if(n==='Hymn'||after('Hymn'))return 'p. 263'
  if(n.startsWith('Psalm'))return 'p. '+({'Psalm 4':260,'Psalm 90':261,'Psalm 133':262}[n]||260)
  if(n==='Glory be')return reference(before.at(-1),i-1)
  return n==='Opening'||n==='Turn us, O God'?'p. 259':'pp. 257–259'
 }
 const close=['','p. 75','pp. 8–9','pp. 154–155','pp. 154–155','pp. 154–155','pp. 210–211'][hour]
 const advent=[min,'2026-12-17','2026-12-18','2026-12-22','2026-12-23'].includes(day)
 const frame=['Antiphon','Repeat antiphon'].includes(n)
 if(n==='Opening')return 'p. 1'
 if(n==='Glory be'&&i)return reference(before.at(-1),i-1)
 if(n==='Magnificat')return 'pp. 209–210'
 if(n==='Benedictus')return 'p. 73'
 if(n==='Psalm 66')return 'p. 58'
 if(n==='Hymn'&&hour>=2&&hour<=5)return 'p. '+[[1,1,1],[151,162,183],[155,169,190],[159,176,196]][hour-2][w]
 if(after('Commemoration')&&!['Dismissal','Faithful departed'].includes(n)||n==='Commemoration')return 'Look up the second feast'
 if(n==='Collect')return hour===2?close:day===min?'pp. 42*–43*':collectPage(i)
 if(n==='Kyrie'||after('Kyrie'))return close
 if(frame){
  if(after('Little chapter')){
   if(day===min)return 'pp. 42*–43*'
   if(hour===6&&day>'2026-12-16'&&day<'2026-12-24'&&day!=='2026-12-21')return 'pp. 35*–36*'
   return isWeekly(i)?'After the psalms':lookUp(i)
  }
  if(day===min&&hour>=2&&hour<=5)return 'pp. 13*–15*'
  if(day>='2026-12-17'&&day<='2026-12-23'&&advent)return 'From 37*'
  // Weekly antiphons are printed with their psalms. If the first is weekly, so are the rest,
  // even when the season changes the Old Testament song at Lauds.
  return isWeekly(before.concat(n).indexOf('Antiphon'))?'With the psalm':lookUp(i)
 }
 if(n==='Little chapter'||after('Little chapter')){
  if(hour===2)return 'p. 7'
  if(advent)return hour===6?'pp. 15*–17*':hour===1?'pp. 9*–11*':'pp. 13*–15*'
  return isWeekly(i)?'After the psalms':lookUp(i)
 }
 return psalmPage(n)
}
function psalmStart(){
 const first=steps.find(s=>/^Psalm/.test(s[0])&&s[0]!=='Psalm 66')
 return hour===1&&first[0]==='Psalm 92'?44:Number(psalmPage(first[0]).replace(/\D/g,''))||pages()
}
function cue(lines){
 const text=lines.map(s=>s.replace(/^\d+:\d+\s+/,'').replace(/^(Ant\.|℣\.|℟\.(br\.)?)\s*/,'').replace(/[✠✙*†]/g,'').trim())
  .filter(x=>x&&!/^(Our Father is said|Pater noster dicitur|There follows an examination|[\d ]*[A-Za-z.]+ \d+:\d+[-,0-9.]*)$/i.test(x)&&!/^Our Father is said/.test(x))
 if(!text.length)return lines[0]
 const words=s=>s.split(/\s+/)
 const first=words(text[0])
 const last=words(text.length>2 && words(text.at(-1)).length<3 ? text.slice(-2).join(' ') : text.at(-1))
 if(text.length===1&&first.length<=15)return first.join(' ')
 return first.slice(0,7).join(' ')+' … '+last.slice(-7).join(' ')
}
function updateToggle(){
 $('toggle').textContent=$('prayers').querySelector('details[open]')?'Collapse all':'Expand all'
}
function marker(text){
 const p=document.createElement('p')
 p.className='mark';p.lang='en';p.textContent=text
 return p
}
function render(){
 const area=$('prayers')
 const opened=Array.from(area.children,a=>a.open)
 area.style.setProperty('--size',size+'px')
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.mode)===mode))
 area.replaceChildren();$('jump').replaceChildren()
 const seen=new Set()
 document.body.classList.toggle('guided',guide);$('guide').setAttribute('aria-pressed',guide)
 $('starts').textContent=names[hour]+' starts here. '+hourNotes[hour]
 $('ends').textContent=names[hour]+' ends here. You have finished.'
 steps.forEach(([name,en,la],i)=>{
  const a=document.createElement('details'),summary=document.createElement('summary')
  const heading=document.createElement('span'),num=document.createElement('span'),page=document.createElement('small')
  heading.className='label'
  num.textContent=String(i+1).padStart(2,'0');page.textContent=reference(name,i)
  heading.append(num,name,page)
  const short=document.createElement('span'),body=document.createElement('div')
  const lines=mode===1?en:la
  short.className='cue';short.textContent=cue(lines)
  short.lang=body.lang=mode===2?'la':'en'
  const about=explain(name,steps.slice(0,i).map(s=>s[0]))
  summary.append(heading)
  // Explain each kind of prayer the first time it appears. Opened prayers always show the note.
  if(about){
   const note=document.createElement('span'),repeat=seen.has(about)
   note.className='note'+(repeat?' again':'');note.textContent=about;seen.add(about)
   summary.append(note)
  }
  summary.append(short);a.append(summary,body)
  const next=steps[i+1]
  body.append(marker('▶ Start reading'))
  a.open=!!opened[i];a.ontoggle=updateToggle
  for(const t of lines){
   const p=document.createElement('p'),prefix=t.match(/^(\d+:\d+|℣\.|℟\.(?:br\.)?|Ant\.)\s+/)
   if(prefix){const label=document.createElement('i');label.textContent=prefix[0];p.append(label)}
   p.append(t.slice(prefix?prefix[0].length:0));body.append(p)
  }
  body.append(marker('■ Stop. '+(next?'Next: '+next[0]:'This is the last prayer')))
  area.append(a);$('jump').add(new Option((i+1)+' · '+name,i))
 })
 updateToggle()
}
$('toggle').onclick=()=>{
 const atTop=scrollY<12,open=!$('prayers').querySelector('details[open]')
 for(const row of $('prayers').children)row.open=open
 updateToggle()
 if(!atTop)go(pos)
}
function position(i){
 pos=i;$('jump').selectedIndex=i;$('progress').textContent=(i+1)+' / '+steps.length
 $('after').textContent=i===steps.length-1?'‹ Hours':'Next ›'
 $('before').disabled=i===0

}
function go(i){
 if(!active||i<0||i>=steps.length)return
 position(i)
 $('prayers').children[i].scrollIntoView({block:'start'})
}
window.addEventListener('scroll',()=>{
 if(!active)return
 const nodes=$('prayers').children
 let i=0
 while(i+1<nodes.length&&nodes[i+1].getBoundingClientRect().top<=79)i++
 if(i!==pos)position(i)
},{passive:true})
async function read(d,h){
 home(d);hour=h;const id=++request
 $('notice').textContent='Opening '+names[h]+'…'
 try{
  if(!cache[h]){
   const response=await fetch('texts/'+h+'.json')
   if(!response.ok)throw Error()
   cache[h]=await response.json()
  }
  if(id!==request)return
  const [dates,items]=cache[h], [obs,list]=dates[d]
  ids=list;steps=list.map(i=>items[i])
  const first=firstVespers=obs.split('Commemoratio:')[0].includes('Vespera de sequenti')
  $('home').hidden=true;$('reader').hidden=false
  $('title').textContent=names[h];$('estimate').textContent=duration(d,h);document.title=names[h]+' · '+d
  $('when').textContent=fmt(d,{weekday:'long',month:'long',day:'numeric'})
  $('observance').textContent=first?(h===6?'First Vespers · ':'')+feast(move(d,1)):feast(d)
  $('book').textContent=h===0?'Night office · Read here or use a separate Monastic Breviary.':h===7?'Diurnal · Begin on page 256. The opening comes after the confession.':'Diurnal · Opening on page 1 · Today’s '+names[h]+' psalms start on page '+psalmStart()+'.'
  $('prayers').replaceChildren()
  render();active=true
  window.scrollTo(0,0);position(0)
 }catch(e){
  if(id!==request)return
  home(d);const b=document.createElement('button');b.textContent='Try again';b.onclick=()=>read(d,h)
  $('notice').replaceChildren('Could not load the prayers. ',b)
 }
}
function route(){
 const [d,h]=location.hash.slice(1).split('/')
 const ok=/^\d{4}-\d\d-\d\d$/.test(d)&&d>=min&&d<=max&&Number.isFinite(Date.parse(d))&&move(d,0)===d
 auto=!ok
 const selected=ok?d:today()<min?min:today()>max?max:today()
 if(ok&&/^[0-7]$/.test(h))read(selected,Number(h));else home(selected)
}
function choose(d){
 if(d<min||d>max||!d){date.value=day;return}
 const hash=d===today()?'':'#'+d
 if(active){history.replaceState(null,'',location.pathname+location.search+hash);route()}else if(location.hash===hash)route();else location.hash=hash
}
history.scrollRestoration='manual'
window.addEventListener('hashchange',route)
$('prev').onclick=()=>choose(move(day,-1));$('next').onclick=()=>choose(move(day,1))
date.onchange=()=>choose(date.value);$('today').onclick=()=>choose(today())
$('back').onclick=()=>choose(day)
$('restart').onclick=()=>{position(0);window.scrollTo(0,0)}
$('jump').onchange=()=>go($('jump').selectedIndex)
$('before').onclick=()=>go(pos-1)
$('after').onclick=()=>{if(pos===steps.length-1){choose(day)}else go(pos+1)}
for(const button of document.querySelectorAll('[data-mode]'))button.onclick=()=>{
 const atTop=scrollY<12;mode=Number(button.dataset.mode);render();position(pos);if(!atTop)go(pos)
}
$('guide').onclick=()=>{
 guide=!guide
 try{localStorage.setItem('diurnal-guide',guide?'on':'off')}catch(e){}
 const atTop=scrollY<12;render();position(pos);if(!atTop)go(pos)
}
function resize(delta){size=Math.min(32,Math.max(16,size+delta));$('prayers').style.setProperty('--size',size+'px');if(scrollY>12)go(pos)}
$('larger').onclick=()=>resize(2);$('smaller').onclick=()=>resize(-2)
setInterval(()=>{if(auto&&!active&&!document.hidden&&day!==today()&&today()>=min&&today()<=max)route()},60000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!active&&auto)route()})
route()
