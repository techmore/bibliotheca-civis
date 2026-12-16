'use strict'
const $=id=>document.getElementById(id)
const names=['Matins','Lauds','Prime','Terce','Sext','None','Vespers','Compline']
const times=['2 am · Night','6 am · Dawn','7 am · Morning','9 am · Midmorning','Noon','3 pm · Afternoon','6 pm · Evening','9 pm · Bedtime']
const starts=[0,5,7,9,12,15,17,20]
const saints={
 '12-16':'Ember Wednesday of Advent','12-18':'Ember Friday of Advent','12-19':'Ember Saturday of Advent','12-20':'Fourth Sunday of Advent','12-21':'St Thomas the Apostle','12-24':'Christmas Eve','12-25':'The Nativity of the Lord','12-26':'St Stephen','12-27':'Sunday in the Christmas octave','12-28':'The Holy Innocents','01-01':'Octave of the Nativity','01-03':'Second Sunday of Christmas','01-06':'Epiphany','01-10':'First Sunday after Epiphany','01-13':'Baptism of the Lord','01-17':'Second Sunday after Epiphany','01-20':'Sts Fabian and Sebastian','01-21':'St Agnes','01-24':'Septuagesima Sunday','01-25':'Conversion of St Paul','01-27':'St John Chrysostom','01-31':'Sexagesima Sunday','02-01':'St Ignatius of Antioch','02-02':'Purification of the Blessed Virgin Mary','02-05':'St Agatha','02-07':'Quinquagesima Sunday','02-10':'Ash Wednesday','02-14':'First Sunday of Lent','02-17':'Ember Wednesday of Lent','02-19':'Ember Friday of Lent','02-20':'Ember Saturday of Lent','02-21':'Second Sunday of Lent','02-24':'St Matthias the Apostle','02-28':'Third Sunday of Lent','03-07':'Fourth Sunday of Lent','03-12':'St Gregory the Great','03-14':'Passion Sunday'}
const date=$('date'),min=date.min,max=date.max,cache={},memory={}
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
function get(k){try{return localStorage.getItem('pray.'+k)}catch{return memory[k]}}
function save(k,v){memory[k]=String(v);try{localStorage.setItem('pray.'+k,v)}catch{}}
let day,hour,mode=Number(get('mode')??1),size=Number(get('size'))||21,steps=[],pos=0,request=0,active=false,auto=true
const key=()=>day+'.'+hour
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
  const b=document.createElement('button'),state=get(d+'.'+i),now=i===suggestion&&d===today()
  b.className='hour'+(now?' now':'')
  const status=state==='done'?'✓ Prayed':Number(state)>0?'Resume · step '+(Number(state)+1):now?'Suggested now':''
  b.innerHTML=icon(i)+'<strong>'+name+'</strong><small>'+times[i]+'</small>'+(status?'<span class="status">'+status+'</span>':'')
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
function reference(n,i){
 if(!hour)return ''
 if(hour===7){
  if(n==='Marian antiphon')return 'pp. 265–269'
  if(i<=2)return 'p. 256'
  if(['Hymn','Little chapter'].includes(n))return 'p. 263'
  if(n.startsWith('Psalm'))return 'p. '+({'Psalm 4':260,'Psalm 90':261,'Psalm 133':262}[n]||260)
  return i<8?'pp. 257–259':i<15?'pp. 259–262':'pp. 263–265'
 }
 const w=Math.min(local(day).getDay(),2)
 if(n==='Opening'||i===1&&n==='Glory be')return 'p. 1'
 if(n==='Magnificat')return 'pp. 209–210'
 if(n==='Benedictus')return 'p. 73'
 if(n==='Psalm 66')return 'p. 58'
 if(n==='Hymn'&&hour>=2&&hour<=5)return 'p. '+[[1,1,1],[151,162,183],[155,169,190],[159,176,196]][hour-2][w]
 if(n==='Collect')return hour===2?'pp. 8–9':day===min?'pp. 42*–43*':'Proper of the day'
 if(['Kyrie','Our Father','Dismissal','Faithful departed'].includes(n))return ['','p. 75','pp. 8–9','pp. 154–155','pp. 154–155','pp. 154–155','pp. 210–211'][hour]
 if(hour===6&&['Antiphon','Repeat antiphon'].includes(n)&&steps.slice(0,i).some(s=>s[0]==='Little chapter')){
  if(day===min)return 'pp. 42*–43*'
  if(day==='2026-12-21'&&!steps.slice(0,i).some(s=>s[0]==='Commemoration'))return 'St Thomas'
  if(day>'2026-12-16'&&day<'2026-12-24')return 'pp. 35*–36*'
  return 'Magnificat antiphon'
 }
 if(hour===6&&[min,'2026-12-17','2026-12-18','2026-12-22','2026-12-23'].includes(day)&&['Little chapter','Short responsory','Hymn'].includes(n))return 'pp. 15*–17*'
 if(n.startsWith('Psalm '))return 'Weekly start · '+pages()
 return ''
}
function clean(s){return s.replace(/^\d+:\d+\s+/,'').replace(/^Ant\.\s*/,'').replace(/\s*\{[^{}]+\}/g,'').trim()}
function cue(lines){
 const text=lines.map(clean).filter(x=>x&&!x.startsWith('Our Father is said')&&!/^\w+\.? \d+:\d+[-,0-9]*$/.test(x)).join(' ').replace(/\s+\*\s+/g,' ').split(/\s+/)
 return text.length>20?text.slice(0,8).join(' ')+' … '+text.slice(-8).join(' '):text.join(' ')
}
function render(){
 const area=$('prayers')
 area.className=mode===0?'compact':''
 area.style.setProperty('--size',size+'px')
 document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.mode)===mode))
 area.replaceChildren();$('jump').replaceChildren()
 steps.forEach(([name,en,la],i)=>{
  const a=document.createElement('article'),heading=document.createElement('h2'),num=document.createElement('span'),page=document.createElement('small')
  num.textContent=String(i+1).padStart(2,'0');page.textContent=reference(name,i)
  heading.append(num,name,page);a.append(heading)
  if(name.includes('antiphon')||name==='Antiphon')a.className='repeat'
  a.lang=mode===2?'la':'en';heading.lang='en'
  for(const t of mode===0?[cue(en)]:mode===1?en:la){
   const p=document.createElement('p'),prefix=t.match(/^(\d+:\d+|℣\.|℟\.(?:br\.)?|Ant\.)\s+/)
   if(prefix){const label=document.createElement('i');label.textContent=prefix[0];p.append(label)}
   p.append(t.slice(prefix?prefix[0].length:0));a.append(p)
  }
  area.append(a);$('jump').add(new Option((i+1)+' · '+name,i))
 })
}
function position(i){
 pos=i;$('jump').selectedIndex=i;$('progress').textContent=(i+1)+' / '+steps.length
 $('after').textContent=i===steps.length-1?'Finish ✓':'Next ›'
 $('before').disabled=i===0
 if(get(key())!=='done')save(key(),i)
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
  steps=list.map(i=>items[i])
  const first=obs.split('Commemoratio:')[0].includes('Vespera de sequenti')
  $('home').hidden=true;$('reader').hidden=false
  $('title').textContent=names[h];document.title=names[h]+' · '+d
  $('when').textContent=fmt(d,{weekday:'long',month:'long',day:'numeric'})
  $('observance').textContent=first?(h===6?'First Vespers · ':'')+feast(move(d,1)):feast(d)
  $('book').textContent=h===0?'Night office · Read here or use a separate Monastic Breviary.':h===7?'Diurnal · Begin on page 256. The opening comes after the confession.':'Diurnal · Opening 1 · Weekly psalms '+pages()+' onward. Feasts can change the psalms.'
  render();active=true
  const resume=Number(get(key()))||0
  if(resume>0&&resume<steps.length)go(resume)
  else {window.scrollTo(0,0);position(0)}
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
$('restart').onclick=()=>{save(key(),0);position(0);window.scrollTo(0,0)}
$('jump').onchange=()=>go($('jump').selectedIndex)
$('before').onclick=()=>go(pos-1)
$('after').onclick=()=>{if(pos===steps.length-1){save(key(),'done');choose(day)}else go(pos+1)}
for(const button of document.querySelectorAll('[data-mode]'))button.onclick=()=>{
 const atTop=scrollY<12;mode=Number(button.dataset.mode);save('mode',mode);render();position(pos);if(!atTop)go(pos)
}
function resize(delta){size=Math.min(32,Math.max(16,size+delta));save('size',size);$('prayers').style.setProperty('--size',size+'px');if(scrollY>12)go(pos)}
$('larger').onclick=()=>resize(2);$('smaller').onclick=()=>resize(-2)
setInterval(()=>{if(auto&&!active&&!document.hidden&&day!==today()&&today()>=min&&today()<=max)route()},60000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!active&&auto)route()})
route()
