'use strict'
// Plain-language notes for people who have never prayed the Office.
const hourNotes=[
 'The long night hour of psalms and readings. It needs a separate book, so beginners can leave it for later.',
 'Morning praise. Its high point is the Benedictus, the song of Zechariah.',
 'A short prayer for starting the day’s work.',
 'A short pause in the middle of the morning. The name means “third hour.”',
 'A short pause at midday. The name means “sixth hour.” This is the easiest place to start.',
 'A short pause in the afternoon. It rhymes with “bone” and means “ninth hour.”',
 'Evening prayer. Its high point is the Magnificat, the song of Mary.',
 'The last prayer before bed. It hardly changes, so it is easy to learn.'
]
const notes={
 'Opening':'A call for God’s help. Make the sign of the cross as you begin.',
 'Glory be':'A short verse of praise. It closes a psalm or finishes the opening.',
 'Hymn':'A short poem you can say or sing.',
 'Antiphon':'A short line that frames what comes next and gives it a theme.',
 'Repeat antiphon':'The same line again. It closes the psalm, group of psalms or song you just prayed.',
 'Little chapter':'A Bible reading of a verse or two. “Thanks be to God” is the reply.',
 'Short reading':'A brief warning from St Peter to stay awake and watchful.',
 'Short responsory':'An answer to the reading, with lines that repeat. Alone, say every line.',
 'Verse & response':'One line and its reply. Alone, say both.',
 'Benedictus':'The song of Zechariah from Luke 1, prayed every morning. Make the sign of the cross at the first words.',
 'Magnificat':'The song of Mary from Luke 1, prayed every evening. Make the sign of the cross at the first words.',
 'Kyrie':'A plea for mercy. It begins the closing prayers.',
 'Our Father':'The Lord’s Prayer.',
 'Collect':'The main prayer of the day or hour. It “collects” everyone’s prayers into one.',
 'Commemoration':'A brief remembrance of a second feast or season that falls today.',
 'Dismissal':'The closing lines: “Let us bless the Lord. Thanks be to God.”',
 'Faithful departed':'A one-line prayer for those who have died.',
 'Blessing':'A short request for God’s blessing.',
 'Examination & confession':'A quiet moment to look back over your day before you confess.',
 'Confession':'A prayer admitting your sins and asking for mercy.',
 'Turn us, O God':'A line and reply asking God to turn us back to him.',
 'Marian antiphon':'A closing song to Mary. It changes with the season.',
 'Invitatory':'Psalm 94, the call to prayer that starts the night hour.',
 'Gospel':'The Gospel reading of the day.'
}
// The Diurnal follows the Latin psalm numbers. Most modern Bibles count differently.
function modernPsalm(n){
 if(n<9||n>147)return ''
 return {9:'9–10',113:'114–115',114:'116:1–9',115:'116:10–19',146:'147:1–11',147:'147:12–20'}[n]||String(n+1)
}
function explain(name,before){
 const psalm=name.match(/^Psalm (\d+)(\()?/)
 if(psalm){
  const other=modernPsalm(Number(psalm[1]))
  return 'A prayer from the Book of Psalms'+(psalm[2]?', shown here in part':'')+'. Pause briefly at each star.'+(other?' Most modern Bibles call it Psalm '+other+'.':'')
 }
 if(/^Cantic/.test(name))return 'A song from the Bible that is not in the Book of Psalms. Pray it like a psalm.'
 if(name.startsWith('Nocturn'))return 'The start of a new section of the night hour.'
 if(name.startsWith('Reading'))return 'A longer reading. Read it slowly.'
 if(name==='Opening'&&before.includes('Turn us, O God'))return 'The usual opening of an hour. At Compline it comes after the confession.'
 if(name==='Opening'&&hour===7)return 'A request for God’s blessing on the night.'
 if(name==='Antiphon'&&before.includes('Commemoration'))return 'A short line in honour of the second feast or season.'
 return notes[name]||''
}
