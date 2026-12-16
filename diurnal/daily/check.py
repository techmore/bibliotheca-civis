import json,datetime
for h in range(8):
 dates,units=json.load(open(f'texts/{h}.json'))
 assert len(dates)==90
 for i,(d,(title,ids)) in enumerate(dates.items()):
  assert d==str(datetime.date(2026,12,16)+datetime.timedelta(i))
  parts=[units[j] for j in ids]
  names=[n for n,e,l in parts]
  assert names[0]=='Opening' and names[-1]=={7:'Marian antiphon',2:'Dismissal'}.get(h,'Faithful departed'),(d,h,names[-1])
  assert len(ids)>=10 and 'Collect' in names,(d,h)
  for n,e,l in parts:
   assert e and l and not any('is missing!' in line or line=='...' for line in l+e)
  if h in (1,6):assert ('Benedictus' if h==1 else 'Magnificat') in names
  if h==6 and '2026-12-17'<=d<='2026-12-23': print(d,parts[names.index('Magnificat')-1][1][0][:25])
print('All 720 offices checked')
