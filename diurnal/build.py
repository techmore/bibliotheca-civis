"""Rebuild the downloadable inserts and reading page with Python 3 and reportlab."""
from pathlib import Path
import os,html
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import letter,A4
from reportlab.lib.utils import simpleSplit
os.chdir(Path(__file__).resolve().parent)
ink='#212e2b'; rub='#912e23'; gold='#aa874c'
colors=dict(Red=rub,Yellow='#d6a21d',Green='#296746',Black='#222222',Purple='#674180',White='#efece2')
cards=[]
def card(group,title,foot,rows,start=1):
    items=[]
    for line in rows.strip().splitlines():
        name,page,cue=line.split('|')
        items.append((name,page,cue))
    cards.append((group,title,foot,items,start))
g='Vespers   /   15 Dec 2026   /   Advent III'
gl='Glory be|Yellow 220+|Glory be to the Father … world without end. Amen.'
card(g,'Opening & psalm 129','Continue on 02   ·   Keep the yellow ribbon.',f"""
Preparation · optional|Red 1|Open, O Lord, my lips … through Christ our Lord. Amen.
Opening|Red 1|O God, come to my assistance … make haste to help me.
Glory be|Red 1|Glory be to the Father … Amen. Alleluia.
Antiphon|Yellow 220|Out of the depths … unto thee, O Lord.
Psalm 129|Yellow 220+|Out of the depths … from all his iniquities.
{gl}
Repeat antiphon|Yellow 220+|Out of the depths … unto thee, O Lord.
""")
card(g,'Psalms 130 & 131','Continue on 03   ·   Yellow, then green.',f"""
Antiphon|Yellow 220+|Let Israel hope in the Lord.
Psalm 130|Yellow 220+|Lord, my heart is not exalted … from henceforth now and for ever.
{gl}
Repeat antiphon|Yellow 220+|Let Israel hope in the Lord.
Antiphon|Yellow 220+|And all his meekness.
Psalm 131|Yellow 220+|O Lord, remember David … upon him will my sanctification flourish.
{gl}
Repeat antiphon|Yellow 220+|And all his meekness.
""",8)
card(g,'Psalm 132 & Advent','Continue on 04   ·   Find Tuesday at 42*.',f"""
Antiphon|Yellow 220+|Behold how good … to dwell together in unity.
Psalm 132|Yellow 220+|Behold how good … and life for evermore.
{gl}
Repeat antiphon|Yellow 220+|Behold how good … to dwell together in unity.
Little chapter|Green 15*|The sceptre shall not be taken away … Thanks be to God.
Short response|Green 15*–17*|Show us, O Lord … Show us, O Lord, thy mercy.
Hymn|Green 15*–17*|Creator of the stars of night … Amen.
Verse & reply|Green 17*|Drop down dew, ye heavens … bring forth a Saviour.
""",16)
card(g,'Magnificat & close','End of Tuesday Vespers   ·   15 December only.',"""
Antiphon|Black 42*|Arise, arise, O Jerusalem … captive daughter of Sion.
Magnificat|Purple 209–210|My soul doth magnify the Lord … to Abraham and his seed for ever.
Glory be|Purple 210|Glory be to the Father … world without end. Amen.
Repeat antiphon|Black 42*|Arise, arise, O Jerusalem … captive daughter of Sion.
Kyrie|Purple 210|Lord, have mercy … Lord, have mercy.
Our Father|Purple 210|Our Father … deliver us from evil.
Verse & reply|Purple 210|O Lord, hear my prayer … let my cry come unto thee.
Collect III|White 11*|Let us pray. Incline thine ear … world without end. Amen.
Verse & reply|Purple 210–211|O Lord, hear my prayer … let my cry come unto thee.
Dismissal|Purple 210–211|Let us bless the Lord … Thanks be to God.
Faithful departed|Purple 211|May the souls … rest in peace. Amen.
""",24)
card('Day hours   /   Dawn','Lauds','Weekday pattern   ·   See 14 for page starts.',"""
Opening|1|O God, come to my assistance … Alleluia.
Psalm 66|38 or 58|May God have mercy on us … all the ends of the earth. Add Glory be.
Morning psalms|See card 14|Follow the printed antiphons, psalms and Old Testament canticle. On a weekday use the ferial canticle unless directed otherwise.
Psalms 148–150|Day|Praise the Lord from the heavens … let every spirit praise the Lord. One Glory be at the end.
Chapter to verse|Day or Proper|Chapter … Thanks be to God. Short response, hymn, then verse and reply.
Benedictus|56 or 73|Antiphon, then Blessed be the Lord God of Israel … the way of peace. Glory be. Repeat antiphon.
Close|75+|Lord, have mercy … rest in peace. Amen. Use today’s collect.
""")
card('Day hours   /   Early morning','Prime','Use Prime’s own prayer even on feast days.',"""
Opening|1|O God, come to my assistance … Alleluia.
Hymn|1–2 or 146|Now that the daylight fills the sky … Amen.
Antiphon|Day or Proper|Say the whole line marked Ant. once before the psalms.
Psalms|See card 14|Follow the printed psalms or sections. Add Glory be … Amen after each.
Repeat antiphon|Day or Proper|Return to the same line. Say it in full.
Chapter & verse|7|To the King of ages … Thanks be to God. Arise, O Christ … deliver us for thy name’s sake.
Close|8–9|Lord, have mercy … Our Father. Use the printed prayer, O Lord God almighty … Amen. Finish through rest in peace. Amen.
""")
for title,time,hymn,pages,ps,first,last in [
('Terce','Midmorning','Come, Holy Ghost','151 152 162 164 183 184','119–121','In my trouble I cried','I have sought good things for thee'),
('Sext','Midday','O God of might','155 156 169 171 190 191','122–124','To thee have I lifted up my eyes','peace upon Israel'),
('None','Midafternoon','O God, creator of all things','159 160 176 178 196 198','125–127','When the Lord brought back','peace upon Israel')]:
    a,b,c,d,e,f=pages.split()
    card('Day hours   /   '+time,title,'Page key   ·   Sunday   /   Monday   /   Tue–Sat',f"""
Opening|1|O God, come to my assistance … Alleluia.
Hymn|{a} / {c} / {e}|{hymn} … Amen.
Antiphon|Day or Proper|Say the assigned antiphon once before the group.
Psalms|{b} / {d} / {f}|Sun and Mon use the sections of Psalm 118. Tue–Sat use Psalms {ps}, {first} … {last}. Add Glory be after each section or psalm.
Repeat antiphon|Day or Proper|Say the same antiphon once after the group.
Chapter & verse|Day or Proper|Read the short lesson … Thanks be to God. Say both the verse and its reply.
Close|154–155|Lord, have mercy … Our Father. At Let us pray, use today’s collect. Return and finish through rest in peace. Amen.
""")
card('Day hours   /   Evening','Vespers','See 01–04 for a complete Advent example.',"""
Opening|1|O God, come to my assistance … Alleluia.
Four psalms|See card 14|For each, say the full antiphon, the psalm, Glory be … Amen, then the same antiphon again.
Chapter|Day or Proper|Read the short lesson … Thanks be to God.
Short response|Day or Proper|Follow the repeated phrases. At Glory be stop after Holy Ghost, then repeat the full response.
Hymn & verse|Day or Proper|Sing or read through Amen. Say the verse and its reply.
Magnificat|209–210|Say today’s antiphon. My soul doth magnify the Lord … his seed for ever. Glory be. Repeat the antiphon.
Close|210–211|Lord, have mercy … Our Father. Use today’s collect at Let us pray. Return and finish through rest in peace. Amen.
""")
card('Day hours   /   Bedtime','Compline','No antiphons around the three psalms.',"""
Blessing & lesson|256|Ask for a blessing. Brethren, be sober … Thanks be to God.
Help & examen|257|Our help is in the name of the Lord … heaven and earth. Pause to review the day.
Confession|258–259|I confess … Amen. Alone, use extra chorum.
Opening|259|Turn us, O God … then O God, come to my assistance … Alleluia.
Psalms 4, 90, 133|260–262|When I called … He that dwelleth … Behold now, bless the Lord. Add Glory be after each.
Hymn to verse|263|Before the close of day … Amen. Chapter and reply. Keep us, O Lord … protect us.
Close & blessing|264–265|Skip the Preces. Visit, we beseech thee … then the blessing.
Marian antiphon|265–269|Use the season’s antiphon, verse and prayer.
""")
card('Night office   /   Separate book','Matins','Use a Monastic Breviary or Monastic 1963 online.',"""
Find the text|Outside the Diurnal|Choose Matins for the date. The Diurnal begins with the day hours. This is a weekday map.
Opening|Matins|Follow the introduction, including O Lord, open my lips … my mouth shall declare thy praise.
Invitatory|Psalms 3 & 94|Psalm 3, then Come, let us praise the Lord … with the repeated invitatory. Continue with the hymn.
First nocturn|Weekday|Follow the first six psalms, then the appointed reading or readings and responses.
Second nocturn|Weekday|Follow the next six psalms and the short chapter. Use the printed conclusion for that day.
Sundays & feasts|Check the date|Sundays and major feasts use a third nocturn. Follow the longer order in your Matins text.
""")
card('First steps   /   Reading the book','Find your place','Follow the headings if a page number differs.',"""
Choose a date|Calendar|Look up the day before setting ribbons. Check for first Vespers of tomorrow’s Sunday or feast.
Psalter|220|Plain numbers mark the weekly cycle. Look for the hour and weekday. A plus sign here means continue forward.
Season|15*|A star beside a page number sends you to the Proper of Time. Advent begins this section.
Saints|[ ]|Square brackets mark the Proper of Saints. Find the feast by its month and day.
Common|( )|Round brackets mark shared texts, for example those for an apostle. Use them when directed.
Day or Proper|On these cards|Day means the weekly text. Proper means the text assigned to this season, feast or date. Use it for the parts specified.
""")
days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
starts=[(39,146,203),(59,3,212),(76,10,220),(89,16,226),(102,21,235),(118,25,243),(133,32,249)]
card('Ribbon guide   /   Weekly psalter','Weekday starts','Last three numbers   ·   Terce / Sext / None hymns', '\n'.join(f'{day}|Vespers {c}|Lauds {a}   ·   Prime {b}   ·   {low}' for day,(a,b,c),low in zip(days,starts,['151 / 155 / 159','162 / 169 / 176']+['183 / 190 / 196']*5)))
card('Ribbon guide   /   Evening','Set six ribbons','Use a wipeable pen on the laminated blanks.',"""
Opening|Red 1|O God, come to my assistance … Alleluia. In penitential seasons check the replacement.
Psalms|Yellow ____|Choose the Vespers page on card 14. Check for a feast or seasonal antiphons.
Chapter to verse|Green ____|Mark the day’s chapter, response, hymn and verse. Advent weekdays often use 15*–17*.
Antiphon|Black ____|Find the Magnificat antiphon. Read it before and after the canticle. From 17–23 December see 35*–36*.
Magnificat|Purple 209|Continue to the close on 210–211, pausing at Let us pray.
Collect|White ____|Mark the prayer for the day. After the collect and any commemorations return to purple.
""")
card('Seasonal calendar   /   2026–27','The church year','Selected dates   ·   Check the calendar for feasts.',"""
Advent|29 Nov 2026|On 17–23 December use the O antiphons at Vespers. Look for the special weekday psalm antiphons from 37*.
Christmas|25 Dec|Use the Nativity and octave. Epiphany falls on 6 January 2027.
Septuagesima|24 Jan|After first Vespers replace Alleluia with Praise be to thee, O Lord, King of everlasting glory until Easter.
Lent|10 Feb|Ash Wednesday begins Lent. Check the weekday prayers. Palm Sunday is 21 March. Holy Week has special offices.
Easter|28 Mar|Follow the octave before using the ordinary Eastertide directions. Ascension falls on 6 May.
Pentecost|16 May|Follow the octave. Trinity Sunday is 23 May. Check the Sunday number and any feast each week.
Advent|28 Nov 2027|Begin a new liturgical year.
""")
# Divide the continuous 34-step example at natural pauses.
a,b,c,d=[x[3] for x in cards[:4]]
for j,(items,caption,foot) in enumerate([(a,'Opening & psalm 129','Continue on 02   ·   Keep the yellow ribbon.'),(b,'Psalms 130 & 131','Continue on 03   ·   Yellow, then green.'),(c+d[:1],'Psalm 132 & Advent','Continue on 04   ·   Turn to purple 209.'),(d[1:],'Magnificat & close','End of Tuesday Vespers   ·   15 December only.')]):
    cards[j]=(g,caption,foot,items,1+sum(len(x[3]) for x in cards[:j]))
W,H=3.45*72,4.85*72
def pdf(size,filename):
    doc=canvas.Canvas(filename,pagesize=size)
    doc.setTitle('The Monastic Diurnal • 16 pocket inserts')
    sw,sh=size
    def write(x,y,s,font='Times-Roman',pt=10,col=ink,align='left'):
        doc.setFillColor(HexColor(col));doc.setFont(font,pt)
        {'right':doc.drawRightString,'center':doc.drawCentredString,'left':doc.drawString}[align](x,y,s)
    def line(x,y,x1,y1,col=gold,w=.4):
        doc.setStrokeColor(HexColor(col));doc.setLineWidth(w);doc.line(x,y,x1,y1)
    for ix,(group,title,foot,items,start) in enumerate(cards):
        j=ix%4
        if not j:
            write(sw/2,sh-20,'B I B L I O T H E C A    C I V I S     /     '+['TUESDAY VESPERS    •    15 DEC 2026','LAUDS TO SEXT','NONE TO MATINS','GUIDES AND CALENDAR'][ix//4], 'Helvetica-Bold',8,rub,'center')
            line(sw/2-36,17,sw/2+36,17,ink,.65)
            for x in (-36,36): line(sw/2+x,13,sw/2+x,21,ink,.65)
            write(sw/2-46,14,'1 inch   /   25.4 mm','Helvetica',8,ink,'right')
            write(sw/2+46,14,'100%   •   Cut on grey lines   •   '+str(ix//4+1)+' / 4','Helvetica',8)
        doc.saveState()
        doc.translate(sw/2+(-W-6 if j%2==0 else 6),sh/2+(6 if j<2 else -H-6))
        doc.setFillColor(HexColor('#fffcf3'));doc.setStrokeColor(HexColor('#938e84'));doc.setLineWidth(.4)
        doc.rect(0,0,W,H,fill=1)
        write(13,H-19,group.upper(),'Helvetica-Bold',7.6,rub)
        write(W-13,H-20,'%02d'%(ix+1),'Times-Bold',13,rub,'right')
        write(13,H-41,title,'Times-Roman',19.5)
        line(13,H-48,W-13,H-48)
        line(13,25,W-13,25)
        write(W/2,11,foot,'Times-Italic',8.8,ink,'center')
        assert doc.stringWidth(foot,'Times-Italic',8.8)<W-12
        for pt in (11.5,11,10.5,10,9.5,9):
            lead=pt*1.08
            lines=[simpleSplit(z,'Times-Roman',pt,W-40) for n,p,z in items]
            h=sum(12+len(l)*lead for l in lines)
            gap=(H-85-h)/(len(items)-1)
            if gap>=2:break
        print(ix+1,pt,round(gap,1))
        assert gap>=1
        y=H-63
        for k,((name,page,cue),parts) in enumerate(zip(items,lines)):
            color=page.split()[0]
            write(12,y,str(k+start)+'.','Times-Bold',10,rub)
            write(28,y,name,'Times-Bold',10.5)
            left=W-14-doc.stringWidth(page,'Helvetica-Bold',8.5)
            if color in colors:
                doc.setFillColor(HexColor(colors[color]));doc.setStrokeColor(HexColor('#ab9774'))
                doc.circle(left-7,y+3,3.2,fill=1,stroke=int(color=='White'))
            assert left-11>28+doc.stringWidth(name,'Times-Bold',10.5),name
            write(W-14,y,page,'Helvetica-Bold',8.5,rub,'right')
            y-=12
            for part in parts:
                write(28,y,part,pt=pt)
                y-=lead
            y-=gap
        doc.restoreState()
        if j==3:doc.showPage()
    doc.save()
pdf(letter,'diurnal-letter.pdf')
pdf(A4,'diurnal-a4.pdf')
def render(i):
    group,title,foot,items,start=cards[i]
    rows=''
    for title2,page,cue in items:
        mark=colors.get(page.split()[0])
        dot=f'<i style="background:{mark}"></i>' if mark else ''
        rows+=f'<li><strong>{title2}</strong><b>{dot}{page}</b><div>{cue}</div></li>'
    return f'<article id="card{i+1}"><small>{group} · {i+1:02}</small><h3>{title}</h3><ol start="{start}">{rows}</ol><em>{foot}</em></article>'
s=Path('guide.in').read_text()
for j in range(4):
    s=s.replace('%%'+str(j)+'%%',''.join(render(i) for i in range(j*4,j*4+4)))
Path('index.html').write_text(s.replace('%%pages%%',str(starts).replace('(','[').replace(')',']')))
