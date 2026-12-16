from generate import *
import re,html,json,collections
def strip(s):
 return ' '.join(html.unescape(re.sub('<[^>]+>','',s)).split())
def parse(p):
 raw=p.read_text()
 title=strip(re.search(r'<P ALIGN=CENTER>(.*?)</P>',raw,re.I|re.S)[1])
 rows=[]
 for tr in re.findall(r'<TR>(.*?)</TR>',raw,re.I|re.S):
  cols=re.findall(r"<TD VALIGN='TOP'.*?</DIV>(.*?)</TD>",tr,re.I|re.S)
  if not cols:continue
  assert len(cols)==2,p
  def lines(col):
   return [v for x in re.split(r'<br\s*/?>',col,flags=re.I) if (v:=strip(x))]
  rows.append(list(map(lines,cols)))
 return title,rows
if __name__=='__main__':
 for h in hours:
  title,rows=parse(cache/f'{days[0]}-{h}.html')
  print(h,title)
  print([(len(l),len(e),e[0][:18] if e else '') for l,e in rows])
  if h=='Vespera':
   for l,e in rows:
    print('|'.join(x[:25] for x in e if not x[:1].isdigit()))
