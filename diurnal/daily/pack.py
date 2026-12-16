from parse import *
import shutil
# Supply English where the bilingual source falls back to Latin.
tr={
'℟. Parátus esto':'℟. Be ready, Israel, to meet the Lord, for he is coming,',
'℣. Ecce Dominátor Dominus':'℣. Behold, the Lord and ruler will come in power.',
'Ant. Oculi Dómini':'Ant. The eyes of the Lord looked on the poor when sinners bent their bows against them.',
'Homilía sancti Bedæ':'A homily of the Venerable Bede, priest.',
'Ant. Duódecim':'Ant. Having invited twelve poor people to his table, he was granted an angel of the Lord as his thirteenth guest.',
'Sequéntia + sancti Evangélii secúndum Matth':'A reading from the holy Gospel according to Matthew.',
'℣. Benedícta tu in':'℣. Blessed art thou among women, and blessed is the fruit of thy womb.',
'Ant. Beátus Gregórius':'Ant. Raised to the chair of Peter, blessed Gregory lived up to his name, the watchful one.',
'Ant. Pastor exímius':'Ant. This outstanding shepherd gave us a model and a rule for the pastoral life.',
'Ant. Dum páginæ':'Ant. As he explained the mysteries of Scripture, a dove whiter than snow appeared.',
'Ant. Servi Dómini':'Ant. Servants of the Lord, bless the Lord. Your servant Gregory has ascended into heaven.',
'Ant. Gregórius,':'Ant. Gregory, mirror of monks, father of Rome, delight of the world.',
'Ecce sacérdos magnus':'Behold a great priest, who during his life upheld the house and in his days strengthened the temple.',
'Stare fecit cantóres':'He set singers before the altar and made sweet melodies with their voices. He gave splendor to the festivals and adorned the seasons to the end of his life.',
'Curávit gentem suam':'He cared for his people and saved them from destruction. He succeeded in enlarging the city and won glory in his service to the people.',
'In illo témpore: Venit Jesus in partes':'At that time Jesus came to the region of Caesarea Philippi and asked his disciples, “Who do people say the Son of Man is?” They said, “Some say John the Baptist, others Elijah, and others Jeremiah or one of the prophets.” He said to them, “But who do you say I am?” Simon Peter answered, “You are the Christ, the Son of the living God.” Jesus answered him, “Blessed are you, Simon son of Jonah, for flesh and blood did not reveal this to you, but my Father in heaven. And I tell you, you are Peter, and on this rock I will build my Church, and the gates of hell shall not prevail against it. I will give you the keys of the kingdom of heaven. Whatever you bind on earth shall be bound in heaven, and whatever you loose on earth shall be loosed in heaven.”'}
def translated(e):
 if 'Mella cor obdulcántia' in e:
  i=e.index('Mella cor obdulcántia')
  e[i:i+20]='Honey that sweetens the heart|flows from your lips.|Your speech surpasses|the fragrance of spices.|With wonder you unravel|the riddles of holy Scripture.|Truth himself teaches you|the mysteries of contemplation.|Having received the apostolic|office and its glory,|loose us from the bonds of sin|and bring us home to heaven.|O noble pontiff,|light and glory of the Church,|do not leave in danger|those you teach by so many precepts.|Praise to the unbegotten Father,|honor to the Only Begotten,|and highest majesty to the Spirit,|equal to them both.'.split('|')
 for i,x in enumerate(e):
  if 'Formans montes et creans' in x:
   e[i]=x[:2]+'He forms the mountains and creates the wind, proclaiming to mankind the coming of Christ.'
  else:e[i]=next((b for a,b in tr.items() if x.startswith(a)),x)
def group(h,l,e):
 first=e[0].split(' {')[0]
 # Each output group is a prayer or a contiguous unit, in the original order.
 labels={'Start':'Opening','Hymn':'Hymn','Invitatory':'Invitatory','Chapter Verse':'Little chapter','Capitulum':'Little chapter','Chapter Responsory Hymn Verse':'Little chapter','Prayer':'Prayer','Conclusion':'Conclusion','Short reading':'Short reading','Final Antiphon of the Blessed Virgin Mary':'Marian antiphon','Psalms':'Psalms','Psalms with lections':'Psalms','Canticle: Magnificat':'Magnificat','Canticle: Benedictus':'Benedictus'}
 name=labels.get(first,'')
 if name:
  l=l[1:];e=e[1:]
 if not name:
  name=next((x for x in e if re.fullmatch('Reading [0-9]+',x)),None)
  if not name:
   name='Our Father' if first.startswith('Our Father') else 'Examination & confession' if 'Our help' in first else 'Opening' if 'come to my assistance' in first else 'Gospel' if 'Gospel' in first or 'Evangélii' in first else 'Verse & response'
 translated(e)
 if first.startswith('Nocturn') and len(e)!=len(l):name=first
 if first.startswith('Canticum '):name='Canticle'
 if len(e)!=len(l) or name=='Invitatory' or name.startswith('Reading '):
  return [[name,e,l]]
 pieces=[];start=0;current=name
 for i,x in enumerate(e):
  new=None;skip=False
  if name in ('Magnificat','Benedictus') and i==1:new=name;skip=x.startswith('Canticle')
  elif x.startswith('Ant.'):new='Antiphon' if i<2 or current=='Commemoration' else 'Repeat antiphon'
  elif re.match(r'^Psalm \d',x):new=x.split(' [')[0];skip=True
  elif x.startswith(('Canticle of ','Canticum ','Canticle ','Song of ')) and '[' in x:new=x.split(' [')[0];skip=True
  elif x.startswith('Nocturn '):new=x
  elif x.startswith('℟.br.'):new='Short responsory'
  elif x=='Hymn':new='Hymn';skip=True
  elif 'Glory be to the Father' in x and current!='Short responsory':new='Glory be'
  elif x.startswith('Lord have mercy'):new='Kyrie'
  elif x.startswith('Our Father') and current!='Our Father':new='Our Father'
  elif x.startswith('Let us pray') and current!='Marian antiphon':new='Collect'
  elif x.startswith('℣. O Lord, hear my prayer'):new='Verse & response' if current=='Our Father' else 'Dismissal'
  elif x.startswith('℣. Let us bless the Lord'):new='Dismissal'
  elif x.startswith('℣. May the souls'):new='Faithful departed'
  elif x.startswith('℣. Turn us then'):new='Turn us, O God'
  elif x.startswith('℣.') and current in ['Hymn','Little chapter'] and i>1:new='Verse & response'
  elif x.startswith('I confess to'):new='Confession'
  elif x.startswith('Commemoration'):new='Commemoration'
  elif x.startswith('Benediction.') and h==7:new='Blessing'
  if new and new!=current:
   if i>start:pieces.append([current,e[start:i],l[start:i]])
   current=new
   start=i+int(skip)
 if start<len(e):pieces.append([current,e[start:],l[start:]])
 return pieces
def build(d,h):
 t,rows=parse(cache/f'{d}-{hours[h]}.html')
 steps=[]
 for l,e in rows:
  if h==2 and e[0].startswith('Martyrology'):break
  if h==2 and e[-1].startswith('Then the Martyrology'):l=l[:-1];e=e[:-1]
  if e[0]=='Conclusion' and len(e)>7 and e[7].startswith('Then, in the public'):l=l[:7];e=e[:7]
  steps.extend(group(h,l,e))
 for name,e,l in steps:
  assert e and l and not any('is missing!' in s or s=='...' for s in e+l),(d,h,name,e[:2])
 return [t,steps]
if __name__=='__main__':
 folder=Path('texts');folder.mkdir(exist_ok=True)
 for h in range(8):
  units=[];ids={};entries={}
  for d in days:
   title,steps=build(d,h)
   indexes=[]
   for step in steps:
    key=str(step)
    if key not in ids:ids[key]=len(units);units.append(step)
    indexes.append(ids[key])
   entries[str(d)]=[title,indexes]
  print(h,len(units),collections.Counter(x[0] for x in units).most_common(4))
  (folder/f'{h}.json').write_text(json.dumps([entries,units],ensure_ascii=False,separators=(',',':')))
