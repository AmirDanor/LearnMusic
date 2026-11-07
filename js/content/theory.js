/* GENERIC MUSIC THEORY COURSE — works for any instrument. */
MF.registerCourse({
  id: 'theory',
  tag: { en: 'Theory', he: 'תיאוריה' },
  title: { en: 'Music Foundations', he: 'יסודות המוזיקה' },
  summary: { en: 'The musical alphabet, reading notes, rhythm, scales, keys and chords.',
             he: 'האלפבית המוזיקלי, קריאת תווים, קצב, סולמות, סולמות-בית ואקורדים.' },
  lessons: [

/* ------------------------------------------------------------------ */
{ id: 'how-music-works', minutes: 6,
  en: { title: 'How Music Works', summary: 'Rhythm, melody and harmony: the three ingredients behind every song.',
  body: `
<p>Music is sound organized in time. Strip any song down and you will find the same three ingredients:</p>
<ul>
  <li><strong>Rhythm</strong>: <em>when</em> sounds happen. The beat you tap your foot to.</li>
  <li><strong>Melody</strong>: <em>which</em> notes, one after another. The part you hum.</li>
  <li><strong>Harmony</strong>: notes played <em>together</em>. On guitar these are your chords.</li>
</ul>
<h3>So what is "music theory"?</h3>
<p>Theory is not a set of rules you must obey. It is simply <strong>names for patterns that already exist</strong> in the music you love. Once you can name a pattern, you can recognize it, remember it and reuse it.</p>
<h3>And what is notation?</h3>
<p>Notation (sheet music and guitar tab) is a way of writing music down, the way letters write down speech. You can play by ear without it, but reading gives you access to every book, teacher and band in the world.</p>
<div class="callout note"><strong>How this path works:</strong> you will not study theory for months before touching your instrument. The roadmap alternates between playing and theory, so each idea is used right away.</div>
<div class="callout goal"><strong>Try it now:</strong> put on a song you know well. Tap the beat (rhythm). Hum the tune (melody). Then listen to what the guitar or piano plays underneath (harmony). You just analysed a song.</div>` },
  he: { title: 'איך מוזיקה עובדת', summary: 'קצב, מלודיה והרמוניה: שלושת המרכיבים שמאחורי כל שיר.',
  body: `
<p>מוזיקה היא צליל מאורגן בזמן. אם מפרקים כל שיר, מוצאים בו את אותם שלושה מרכיבים:</p>
<ul>
  <li><strong>קצב</strong>: <em>מתי</em> הצלילים קורים. הפעמה שמקישים איתה ברגל.</li>
  <li><strong>מלודיה</strong>: <em>אילו</em> תווים, בזה אחר זה. החלק שמזמזמים.</li>
  <li><strong>הרמוניה</strong>: תווים שמנגנים <em>יחד</em>. בגיטרה אלה האקורדים.</li>
</ul>
<h3>אז מהי "תורת המוזיקה"?</h3>
<p>תיאוריה היא לא רשימת חוקים שחייבים לציית להם. היא פשוט <strong>שמות לדפוסים שכבר קיימים</strong> במוזיקה שאתם אוהבים. כשיש שם לדפוס, אפשר לזהות אותו, לזכור אותו ולהשתמש בו שוב.</p>
<h3>ומהי תווים (נוטציה)?</h3>
<p>כתב תווים וטאבים לגיטרה הם דרך לכתוב מוזיקה, כמו שאותיות כותבות דיבור. אפשר לנגן בלי זה, אבל קריאה פותחת בפניכם כל ספר, מורה ולהקה בעולם.</p>
<div class="callout note"><strong>איך המסלול בנוי:</strong> לא תלמדו תיאוריה חודשים לפני שתיגעו בכלי. המסלול מתחלף בין נגינה לתיאוריה, וכל רעיון משמש אתכם מיד.</div>
<div class="callout goal"><strong>נסו עכשיו:</strong> הפעילו שיר שאתם מכירים היטב. הקישו את הפעמה (קצב). זמזמו את המנגינה (מלודיה). ואז הקשיבו למה שהגיטרה או הפסנתר מנגנים מתחתיה (הרמוניה). בדיוק ניתחתם שיר.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'notes', minutes: 10,
  en: { title: 'The Musical Alphabet: Notes', summary: 'Seven letters, twelve notes, sharps, flats and half steps.',
  body: `
<p>Music uses just <strong>seven letter names</strong>, repeated over and over:</p>
<p style="font-size:1.4rem;font-weight:700;letter-spacing:.2em">A B C D E F G</p>
<p>After G we go back to A, higher in pitch. The distance from one note to the next note of the same name is called an <strong>octave</strong>. They sound like the "same" note, one higher.</p>
<h3>The piano keyboard is the best map</h3>
<p>The white keys are the seven letters. The black keys are the notes in between. Click the keys to listen.</p>
{{keys}}
<h3>Sharps and flats</h3>
<p>A <strong>sharp (♯)</strong> raises a note by one step on the keyboard, a <strong>flat (♭)</strong> lowers it. The black key between C and D is <strong>C♯</strong> (C sharp) or <strong>D♭</strong> (D flat). Same key, two names.</p>
<h3>Half steps and whole steps</h3>
<ul>
  <li>The smallest distance in Western music is a <strong>half step</strong> (semitone): from a key to the very next key, black or white.</li>
  <li>Two half steps make a <strong>whole step</strong>.</li>
  <li>Notice: there is <strong>no black key between B and C</strong>, nor between E and F. Those pairs are already half steps apart.</li>
</ul>
<p>All twelve notes in order (then it repeats):</p>
<pre class="tab">C  C♯  D  D♯  E  F  F♯  G  G♯  A  A♯  B  (C ...)</pre>
<h3>Do-Re-Mi names</h3>
<p>Many countries name notes with syllables instead of letters. Chord charts and guitar books almost always use letters, so learn both:</p>
<table><tr><th>Letter</th><td>C</td><td>D</td><td>E</td><td>F</td><td>G</td><td>A</td><td>B</td></tr>
<tr><th>Syllable</th><td>Do</td><td>Re</td><td>Mi</td><td>Fa</td><td>Sol</td><td>La</td><td>Si / Ti</td></tr></table>
<div class="callout goal"><strong>You've got it when</strong> you can recite the 12 notes up and down, and know that B–C and E–F are half steps with no note in between.</div>` },
  he: { title: 'האלפבית המוזיקלי: התווים', summary: 'שבע אותיות, שנים־עשר תווים, דיאזים, במולים וחצאי טונים.',
  body: `
<p>במוזיקה יש רק <strong>שבעה שמות של אותיות</strong>, שחוזרים שוב ושוב:</p>
<p style="font-size:1.4rem;font-weight:700;letter-spacing:.2em;direction:ltr;text-align:start">A B C D E F G</p>
<p>אחרי G חוזרים ל־A, בגובה צליל גבוה יותר. המרחק בין תו לתו הבא באותו שם נקרא <strong>אוקטבה</strong>. הם נשמעים כמו אותו תו, רק גבוה יותר.</p>
<h3>מקלדת הפסנתר היא המפה הכי טובה</h3>
<p>המקשים הלבנים הם שבע האותיות. המקשים השחורים הם התווים שביניהם. לחצו על המקשים כדי לשמוע.</p>
{{keys}}
<h3>דיאז ובמול</h3>
<p><strong>דיאז (♯)</strong> מעלה תו בצעד אחד על המקלדת, <strong>במול (♭)</strong> מוריד אותו. המקש השחור בין C ל־D הוא <strong>C♯</strong> (דו דיאז) או <strong>D♭</strong> (רה במול). אותו מקש, שני שמות.</p>
<h3>חצי טון וטון שלם</h3>
<ul>
  <li>המרחק הקטן ביותר במוזיקה המערבית הוא <strong>חצי טון</strong>: ממקש למקש הצמוד אליו, שחור או לבן.</li>
  <li>שני חצאי טון הם <strong>טון שלם</strong>.</li>
  <li>שימו לב: <strong>אין מקש שחור בין B ל־C</strong>, וגם לא בין E ל־F. הזוגות האלה כבר רחוקים חצי טון.</li>
</ul>
<p>כל שנים־עשר התווים לפי הסדר (ואז זה חוזר):</p>
<pre class="tab">C  C♯  D  D♯  E  F  F♯  G  G♯  A  A♯  B  (C ...)</pre>
<h3>שמות דו־רה־מי</h3>
<p>בישראל רגילים לקרוא לתווים בהברות במקום באותיות. בטבלאות אקורדים ובספרי גיטרה כמעט תמיד משתמשים באותיות, ולכן כדאי לדעת את שתי השיטות:</p>
<table><tr><th>אות</th><td dir="ltr">C</td><td dir="ltr">D</td><td dir="ltr">E</td><td dir="ltr">F</td><td dir="ltr">G</td><td dir="ltr">A</td><td dir="ltr">B</td></tr>
<tr><th>הברה</th><td>דו</td><td>רה</td><td>מי</td><td>פה</td><td>סול</td><td>לה</td><td>סי</td></tr></table>
<div class="callout goal"><strong>הבנתם כשאתם</strong> מסוגלים לומר את 12 התווים למעלה ולמטה, וזוכרים שבין B ל־C ובין E ל־F יש חצי טון בלבד ואין תו באמצע.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'staff', minutes: 12,
  en: { title: 'Reading Notes on the Staff', summary: 'The five lines, the treble clef and how to read any note in seconds.',
  body: `
<p>Sheet music is written on a <strong>staff</strong>: five lines and four spaces. A note's <em>height</em> on the staff tells you its pitch: higher on the page means higher in sound.</p>
<h3>The treble clef</h3>
<p>The curly symbol at the start is the <strong>treble clef</strong> (G clef). It curls around the second line from the bottom and says "this line is G". Guitar, violin, flute and the right hand of the piano all read treble clef.</p>
<h3>Notes on the lines</h3>
<p>From bottom to top the lines are <strong>E G B D F</strong>. A classic memory phrase: <em>Every Good Boy Does Fine</em>.</p>
{{staff:E4,G4,B4,D5,F5|names}}
<h3>Notes in the spaces</h3>
<p>From bottom to top the spaces spell <strong>F A C E</strong>, as in the word "face".</p>
{{staff:F4,A4,C5,E5|names}}
<h3>Ledger lines and sharps</h3>
<p>For notes above or below the staff we add short <strong>ledger lines</strong>. <strong>Middle C</strong> sits on its own ledger line just below the staff.</p>
{{staff:C4,D4,E4,F4,G4,A4,B4,C5|names}}
<p>A sharp or flat symbol placed before a note raises or lowers it by a half step:</p>
{{staff:F4,F#4,B4,Bb4|names}}
<div class="callout tip"><strong>Guitar quirk:</strong> guitar music is written one octave <em>higher</em> than it really sounds. This is only a notation convenience; you read it exactly the same way.</div>
<h3>Practice</h3>
<p>Do not try to memorize everything at once. Spend 3 minutes a day with the quiz below, starting with the easy range. Speed comes by itself.</p>
{{notequiz}}
<div class="callout goal"><strong>You've got it when</strong> you can name any note between E4 and F5 almost instantly. Guitarists often play from tab, but reading the staff lets you learn from any sheet music and understand theory visually.</div>` },
  he: { title: 'קריאת תווים על החמשה', summary: 'חמשת הקווים, מפתח סול ואיך לקרוא כל תו תוך שניות.',
  body: `
<p>תווים כותבים על <strong>חמשה</strong>: חמישה קווים וארבעה רווחים. <em>הגובה</em> של התו על החמשה אומר מה גובה הצליל: גבוה יותר בדף משמעו גבוה יותר בצליל.</p>
<h3>מפתח סול</h3>
<p>הסימן המסולסל בתחילת החמשה נקרא <strong>מפתח סול</strong>. הוא מתכרבל סביב הקו השני מלמטה ואומר "הקו הזה הוא G (סול)". גיטרה, כינור, חליל והיד הימנית בפסנתר קוראים במפתח סול.</p>
<h3>תווים על הקווים</h3>
<p>מלמטה למעלה הקווים הם <strong>E G B D F</strong> (מי, סול, סי, רה, פה). שימו לב שהחמשה נקראת תמיד משמאל לימין, גם בעברית.</p>
{{staff:E4,G4,B4,D5,F5|names}}
<h3>תווים ברווחים</h3>
<p>מלמטה למעלה הרווחים הם <strong>F A C E</strong> (פה, לה, דו, מי). קל לזכור: זה כמו המילה האנגלית "face".</p>
{{staff:F4,A4,C5,E5|names}}
<h3>קווי עזר ודיאזים</h3>
<p>לתווים שמעל החמשה או מתחתיה מוסיפים <strong>קווי עזר</strong> קצרים. ה<strong>דו המרכזי</strong> (Middle C) יושב על קו עזר משלו, ממש מתחת לחמשה.</p>
{{staff:C4,D4,E4,F4,G4,A4,B4,C5|names}}
<p>סימן דיאז או במול לפני תו מעלה או מוריד אותו בחצי טון:</p>
{{staff:F4,F#4,B4,Bb4|names}}
<div class="callout tip"><strong>מוזרות של הגיטרה:</strong> תווים לגיטרה נכתבים אוקטבה אחת <em>גבוה</em> יותר ממה שהם נשמעים. זו רק נוחות בכתיבה; קוראים אותם בדיוק אותו דבר.</div>
<h3>תרגול</h3>
<p>אל תנסו לשנן הכול בבת אחת. הקדישו 3 דקות ביום לחידון שלמטה, והתחילו בטווח הקל. המהירות תבוא לבד.</p>
{{notequiz}}
<div class="callout goal"><strong>הבנתם כשאתם</strong> מזהים כמעט מיד כל תו בין E4 ל־F5. גיטריסטים רבים מנגנים מטאבים, אבל קריאת חמשה מאפשרת ללמוד מכל תווים ולהבין תיאוריה בצורה חזותית.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'rhythm', minutes: 10,
  en: { title: 'Rhythm: Beat, Tempo and Note Values', summary: 'How to count time and read how long each note lasts.',
  body: `
<p>Rhythm is the part of music you feel with your body. Three words to know:</p>
<ul>
  <li><strong>Beat</strong>: the steady pulse. The thing you tap your foot to.</li>
  <li><strong>Tempo</strong>: how fast the beat is, measured in <strong>BPM</strong> (beats per minute). 60 BPM is one beat per second.</li>
  <li><strong>Rhythm</strong>: the pattern of long and short sounds <em>on top of</em> the beat.</li>
</ul>
<h3>Note values</h3>
<p>Every note shape says how many beats it lasts. Each value is half of the one above it:</p>
<table>
<tr><th>Name</th><th>Beats</th><th>Counting</th></tr>
<tr><td>Whole note</td><td>4</td><td>1 - - -</td></tr>
<tr><td>Half note</td><td>2</td><td>1 -</td></tr>
<tr><td>Quarter note</td><td>1</td><td>1</td></tr>
<tr><td>Eighth note</td><td>½</td><td>1 &amp;</td></tr>
<tr><td>Sixteenth note</td><td>¼</td><td>1 e &amp; a</td></tr>
</table>
<h3>Rests, dots and ties</h3>
<ul>
  <li>A <strong>rest</strong> is silence with the same lengths as notes (quarter rest = one beat of silence). Silence is part of the rhythm!</li>
  <li>A <strong>dot</strong> after a note adds half of its value: a dotted half note lasts 3 beats.</li>
  <li>A <strong>tie</strong> joins two notes into one longer sound.</li>
</ul>
<h3>Counting aloud</h3>
<p>Count "1 2 3 4" steadily. To fit eighth notes, say "1 and 2 and 3 and 4 and". Counting out loud is the most effective rhythm skill you can train. Try it with the metronome:</p>
{{metronome}}
<div class="callout goal"><strong>You've got it when</strong> you can clap steady quarter notes along with the metronome at 70 BPM and then double them into eighth notes without stumbling.</div>` },
  he: { title: 'קצב: פעמה, טמפו וערכי תווים', summary: 'איך סופרים זמן וקוראים כמה זמן נמשך כל תו.',
  body: `
<p>קצב הוא החלק במוזיקה שמרגישים בגוף. שלושה מושגים שכדאי להכיר:</p>
<ul>
  <li><strong>פעמה</strong> (Beat): הדופק היציב. מה שמקישים איתו ברגל.</li>
  <li><strong>טמפו</strong>: כמה מהירה הפעמה, נמדדת ב־<strong>BPM</strong> (פעמות לדקה). 60 BPM הן פעמה אחת בשנייה.</li>
  <li><strong>קצב</strong> (Rhythm): דפוס הצלילים הארוכים והקצרים <em>מעל</em> הפעמה.</li>
</ul>
<h3>ערכי תווים</h3>
<p>צורת התו קובעת כמה פעמות הוא נמשך. כל ערך הוא חצי מהערך שמעליו:</p>
<table>
<tr><th>שם</th><th>פעמות</th><th>ספירה</th></tr>
<tr><td>תו שלם</td><td>4</td><td>1 - - -</td></tr>
<tr><td>חצי</td><td>2</td><td>1 -</td></tr>
<tr><td>רבע</td><td>1</td><td>1</td></tr>
<tr><td>שמינית</td><td>½</td><td>1 ו</td></tr>
<tr><td>שישה־עשרית</td><td>¼</td><td>1 ה ו ת</td></tr>
</table>
<h3>הפסקות, נקודות וקשתות</h3>
<ul>
  <li><strong>הפסקה</strong> היא שתיקה, באותם אורכים כמו התווים (הפסקת רבע = פעמה אחת של שקט). גם שקט הוא חלק מהקצב!</li>
  <li><strong>נקודה</strong> אחרי תו מוסיפה חצי מערכו: חצי עם נקודה נמשך 3 פעמות.</li>
  <li><strong>קשת קישור</strong> מחברת שני תווים לצליל אחד ארוך.</li>
</ul>
<h3>סופרים בקול</h3>
<p>ספרו "1 2 3 4" ביציבות. כדי להכניס שמיניות אומרים "1 ו 2 ו 3 ו 4 ו". ספירה בקול היא מיומנות הקצב היעילה ביותר שאפשר לאמן. נסו עם המטרונום:</p>
{{metronome}}
<div class="callout goal"><strong>הבנתם כשאתם</strong> מוחאים כפיים רבעים יציבים יחד עם המטרונום ב־70 BPM, ואז מכפילים אותם לשמיניות בלי להיתקע.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'time-signatures', minutes: 8,
  en: { title: 'Bars and Time Signatures', summary: 'How beats are grouped and what 4/4 or 3/4 means.',
  body: `
<p>Music is divided into small equal chunks called <strong>bars</strong> (or <em>measures</em>), separated by vertical bar lines. Each bar holds a fixed number of beats.</p>
<h3>Reading a time signature</h3>
<p>At the start of a piece you will see two stacked numbers, like <strong>4/4</strong>.</p>
<ul>
  <li><strong>Top number</strong>: how many beats in each bar.</li>
  <li><strong>Bottom number</strong>: which note gets one beat (4 = quarter note).</li>
</ul>
<table>
<tr><th>Time signature</th><th>Feels like</th><th>Count</th></tr>
<tr><td><strong>4/4</strong></td><td>Most pop, rock, blues. Steady and square.</td><td>1 2 3 4</td></tr>
<tr><td><strong>3/4</strong></td><td>Waltz. A gentle "sway".</td><td>1 2 3</td></tr>
<tr><td><strong>6/8</strong></td><td>Two big beats, each split into three. Rolling feel.</td><td>1 2 3 4 5 6</td></tr>
</table>
<h3>Strong and weak beats</h3>
<p>Beat <strong>1</strong> is the strongest (the "downbeat"). In 4/4, beat 3 is medium and beats 2 and 4 are lighter. Many songs put the snare drum on 2 and 4, which is the <em>backbeat</em>.</p>
<p>Set the metronome below to 3 beats and listen to the waltz, then to 4. Notice how the high click marks beat 1.</p>
{{metronome}}
<div class="callout goal"><strong>You've got it when</strong> you can tap along to a favourite song and tell whether it is in 3 or 4 by feeling where the strong beat returns.</div>` },
  he: { title: 'תיבות ומשקלים', summary: 'איך מקבצים פעמות ומה אומרים 4/4 או 3/4.',
  body: `
<p>מוזיקה מחולקת למקטעים שווים וקטנים שנקראים <strong>תיבות</strong>, המופרדים בקווי תיבה אנכיים. בכל תיבה יש מספר קבוע של פעמות.</p>
<h3>קריאת משקל</h3>
<p>בתחילת יצירה רואים שני מספרים זה מעל זה, למשל <strong>4/4</strong>.</p>
<ul>
  <li><strong>המספר העליון</strong>: כמה פעמות יש בכל תיבה.</li>
  <li><strong>המספר התחתון</strong>: איזה תו שווה פעמה אחת (4 = תו רבע).</li>
</ul>
<table>
<tr><th>משקל</th><th>איך זה מרגיש</th><th>ספירה</th></tr>
<tr><td dir="ltr"><strong>4/4</strong></td><td>רוב הפופ, הרוק והבלוז. יציב ו"מרובע".</td><td>1 2 3 4</td></tr>
<tr><td dir="ltr"><strong>3/4</strong></td><td>ואלס. נדנוד עדין.</td><td>1 2 3</td></tr>
<tr><td dir="ltr"><strong>6/8</strong></td><td>שתי פעמות גדולות, כל אחת מתחלקת לשלוש. תחושה מתגלגלת.</td><td>1 2 3 4 5 6</td></tr>
</table>
<h3>פעמות חזקות וחלשות</h3>
<p>פעמה <strong>1</strong> היא החזקה ביותר ("דאונביט"). ב־4/4 פעמה 3 בינונית, ופעמות 2 ו־4 קלות יותר. בהרבה שירים התוף הקטן נופל על 2 ו־4, וזה נקרא <em>בקביט</em> (backbeat).</p>
<p>כוונו את המטרונום ל־3 פעמות והקשיבו לואלס, ואז ל־4. שימו לב איך הצליל הגבוה מסמן את פעמה 1.</p>
{{metronome}}
<div class="callout goal"><strong>הבנתם כשאתם</strong> מקישים יחד עם שיר אהוב ומבדילים אם הוא ב־3 או ב־4 לפי המקום שבו הפעמה החזקה חוזרת.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'major-scale', minutes: 10,
  en: { title: 'The Major Scale', summary: 'The seven-note ladder behind most melodies, and the pattern that builds it.',
  body: `
<p>A <strong>scale</strong> is a set of notes arranged from low to high. The <strong>major scale</strong> is the familiar "Do-Re-Mi-Fa-Sol-La-Ti-Do" and sounds bright and resolved.</p>
<h3>The formula</h3>
<p>Every major scale uses the same pattern of whole (W) and half (H) steps:</p>
<pre class="tab">W - W - H - W - W - W - H</pre>
<p>Start on any note, follow the pattern, and you get that note's major scale. Starting on <strong>C</strong> it uses only the white keys:</p>
{{keys}}
<pre class="tab">C  D  E  F  G  A  B  C
 W  W  H  W  W  W  H</pre>
<h3>Scale degrees</h3>
<p>The notes are numbered 1 to 7. Note 1 is the <strong>root</strong> (tonic): the "home" note. Degree 5 is called the <strong>dominant</strong>, and degree 7 pulls strongly back to 1.</p>
<h3>Other keys</h3>
<p>Apply the formula from G: G A B C D E <strong>F♯</strong> G. The F must be sharp to keep the half step between 7 and 8. Every major scale just moves the same pattern to a new starting note.</p>
{{staff:C4,D4,E4,F4,G4,A4,B4,C5|names}}
<div class="callout goal"><strong>You've got it when</strong> you can spell C, G, D and F major from memory using the W-W-H pattern. (Hint: F major has one flat, B♭.)</div>` },
  he: { title: 'הסולם המז׳ורי', summary: 'סולם שבעת התווים שמאחורי רוב המלודיות, והדפוס שבונה אותו.',
  body: `
<p><strong>סולם</strong> הוא קבוצת תווים מסודרת מנמוך לגבוה. <strong>הסולם המז׳ורי</strong> הוא ה"דו־רה־מי־פה־סול־לה־סי־דו" המוכר, והוא נשמע בהיר ושלם.</p>
<h3>הנוסחה</h3>
<p>כל סולם מז׳ורי משתמש באותו דפוס של טונים שלמים (W) וחצאי טון (H):</p>
<pre class="tab">W - W - H - W - W - W - H</pre>
<p>מתחילים מכל תו, מקיימים את הדפוס, ומקבלים את הסולם המז׳ורי של אותו תו. מתחילים מ־<strong>C</strong> ומשתמשים רק במקשים הלבנים:</p>
{{keys}}
<pre class="tab">C  D  E  F  G  A  B  C
 W  W  H  W  W  W  H</pre>
<h3>דרגות הסולם</h3>
<p>התווים ממוספרים 1 עד 7. תו 1 הוא ה<strong>טוניקה</strong> (שורש): תו ה"בית". דרגה 5 נקראת <strong>דומיננטה</strong>, ודרגה 7 מושכת בחוזקה בחזרה אל 1.</p>
<h3>סולמות אחרים</h3>
<p>מפעילים את הנוסחה מ־G: G A B C D E <strong>F♯</strong> G. ה־F חייב להיות דיאז כדי לשמור על חצי הטון בין 7 ל־8. כל סולם מז׳ורי הוא בסך הכול אותו דפוס שזז לתו התחלה חדש.</p>
{{staff:C4,D4,E4,F4,G4,A4,B4,C5|names}}
<div class="callout goal"><strong>הבנתם כשאתם</strong> מצליחים לכתוב בעל־פה את הסולמות C, G, D ו־F מז׳ור לפי דפוס W-W-H. (רמז: ב־F מז׳ור יש במול אחד, B♭.)</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'intervals', minutes: 10,
  en: { title: 'Intervals', summary: 'The distance between two notes, the building block of melodies and chords.',
  body: `
<p>An <strong>interval</strong> is the distance between two notes. Name it by counting letters, including both ends: C to E is C-D-E, so a <strong>third</strong>. C to G is a <strong>fifth</strong>.</p>
<h3>Size in half steps</h3>
<table>
<tr><th>Interval</th><th>Half steps</th><th>Example from C</th></tr>
<tr><td>Minor 2nd</td><td>1</td><td>C – D♭</td></tr>
<tr><td>Major 2nd</td><td>2</td><td>C – D</td></tr>
<tr><td>Minor 3rd</td><td>3</td><td>C – E♭</td></tr>
<tr><td>Major 3rd</td><td>4</td><td>C – E</td></tr>
<tr><td>Perfect 4th</td><td>5</td><td>C – F</td></tr>
<tr><td>Perfect 5th</td><td>7</td><td>C – G</td></tr>
<tr><td>Minor 6th / Major 6th</td><td>8 / 9</td><td>C – A♭ / C – A</td></tr>
<tr><td>Minor 7th / Major 7th</td><td>10 / 11</td><td>C – B♭ / C – B</td></tr>
<tr><td>Octave</td><td>12</td><td>C – C</td></tr>
</table>
<h3>Major vs minor: the emotional switch</h3>
<p>The <strong>major 3rd</strong> sounds bright and happy; the <strong>minor 3rd</strong>, one half step smaller, sounds darker and sadder. That single half step is the difference between a major and a minor chord. Listen:</p>
{{staff:C4,E4,C4,Eb4|names}}
<p>(Click the staff to hear the notes in sequence.)</p>
<h3>Intervals on the guitar</h3>
<p>Because every fret is a half step, intervals become <em>shapes</em> you can see. Moving up 12 frets is an octave; a fifth is the shape of a power chord. You will use this on the fretboard soon.</p>
<div class="callout tip"><strong>Ear tip:</strong> link intervals to songs you know. The first two notes of the shark-movie theme are a minor 2nd; the first two of "Here Comes the Bride" are a perfect 4th.</div>
<div class="callout goal"><strong>You've got it when</strong> you can count any interval in half steps and tell a major 3rd from a minor 3rd by ear.</div>` },
  he: { title: 'מרווחים', summary: 'המרחק בין שני תווים, אבן הבניין של מלודיות ואקורדים.',
  body: `
<p><strong>מרווח</strong> הוא המרחק בין שני תווים. נותנים לו שם על ידי ספירת אותיות, כולל שני הקצוות: מ־C ל־E זה C-D-E, כלומר <strong>טרצה</strong> (שלישית). מ־C ל־G זה <strong>קווינטה</strong> (חמישית).</p>
<h3>גודל בחצאי טון</h3>
<table>
<tr><th>מרווח</th><th>חצאי טון</th><th>דוגמה מ־C</th></tr>
<tr><td>סקונדה קטנה</td><td>1</td><td dir="ltr">C – D♭</td></tr>
<tr><td>סקונדה גדולה</td><td>2</td><td dir="ltr">C – D</td></tr>
<tr><td>טרצה קטנה</td><td>3</td><td dir="ltr">C – E♭</td></tr>
<tr><td>טרצה גדולה</td><td>4</td><td dir="ltr">C – E</td></tr>
<tr><td>קוורטה זכה</td><td>5</td><td dir="ltr">C – F</td></tr>
<tr><td>קווינטה זכה</td><td>7</td><td dir="ltr">C – G</td></tr>
<tr><td>סקסטה קטנה / גדולה</td><td>8 / 9</td><td dir="ltr">C – A♭ / C – A</td></tr>
<tr><td>ספטימה קטנה / גדולה</td><td>10 / 11</td><td dir="ltr">C – B♭ / C – B</td></tr>
<tr><td>אוקטבה</td><td>12</td><td dir="ltr">C – C</td></tr>
</table>
<h3>מז׳ור מול מינור: המתג הרגשי</h3>
<p><strong>הטרצה הגדולה</strong> נשמעת בהירה ושמחה; <strong>הטרצה הקטנה</strong>, קטנה בחצי טון, נשמעת כהה ועצובה יותר. חצי הטון הבודד הזה הוא ההבדל בין אקורד מז׳ור לאקורד מינור. הקשיבו:</p>
{{staff:C4,E4,C4,Eb4|names}}
<p>(לחצו על החמשה כדי לשמוע את התווים ברצף.)</p>
<h3>מרווחים בגיטרה</h3>
<p>מכיוון שכל סריג הוא חצי טון, מרווחים הופכים ל<em>צורות</em> שרואים. עלייה של 12 סריגים היא אוקטבה; קווינטה היא הצורה של פאוור קורד. עוד מעט תשתמשו בזה על הצוואר.</p>
<div class="callout tip"><strong>טיפ לאוזן:</strong> קשרו מרווחים לשירים שאתם מכירים. שני התווים הראשונים בנושא של סרט הכריש הם סקונדה קטנה; שני התווים הראשונים ב"הנה הכלה" הם קוורטה זכה.</div>
<div class="callout goal"><strong>הבנתם כשאתם</strong> סופרים כל מרווח בחצאי טון ומבדילים באוזן בין טרצה גדולה לקטנה.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'keys', minutes: 9,
  en: { title: 'Keys and Key Signatures', summary: 'What it means for a song to be "in G", and why some keys are friendlier on guitar.',
  body: `
<p>A song is said to be <strong>in a key</strong> when its notes mostly come from one scale, and one note feels like "home". A song in <strong>G major</strong> uses the G major scale and feels settled when it lands on G.</p>
<h3>Key signature</h3>
<p>Instead of writing a sharp every time, sheet music puts the sharps or flats once at the start, next to the clef. This is the <strong>key signature</strong>. It tells you which key you are in.</p>
<table>
<tr><th>Key</th><th>Sharps / flats</th></tr>
<tr><td>C major</td><td>none</td></tr>
<tr><td>G major</td><td>1 sharp: F♯</td></tr>
<tr><td>D major</td><td>2 sharps: F♯ C♯</td></tr>
<tr><td>A major</td><td>3 sharps: F♯ C♯ G♯</td></tr>
<tr><td>E major</td><td>4 sharps: F♯ C♯ G♯ D♯</td></tr>
<tr><td>F major</td><td>1 flat: B♭</td></tr>
</table>
<h3>The circle of fifths (a peek)</h3>
<p>Move up a fifth (C → G → D → A → E) and you gain one sharp each time. Move down a fifth (C → F → B♭) and you gain a flat. Musicians draw this as a circle, the famous <em>circle of fifths</em>. You do not need to memorize it now.</p>
<h3>Relative minor</h3>
<p>Every major key shares its notes with a minor key that starts on its 6th degree. C major and <strong>A minor</strong> use the same notes. G major and E minor are partners too. You will explore this in the minor-scale lesson.</p>
<h3>Why guitarists love certain keys</h3>
<p>The easiest open chords live in <strong>G, C, D, A, E</strong> and <strong>Em, Am</strong>. Those keys use open strings, which ring beautifully. If a song is too high or low for your voice, a <strong>capo</strong> lets you change key without learning new chord shapes. This is called <em>transposing</em>.</p>
<div class="callout goal"><strong>You've got it when</strong> you know that "G major" means "the notes of the G scale, with G as home" and can tell that a key signature with one sharp is G major (or E minor).</div>` },
  he: { title: 'סולמות־בית וסימני מפתח', summary: 'מה זה אומר ששיר "בסול מז׳ור", ולמה סולמות מסוימים נוחים יותר בגיטרה.',
  body: `
<p>אומרים ששיר הוא <strong>בסולם מסוים</strong> כשרוב התווים שלו מגיעים מסולם אחד, ותו אחד מרגיש כמו "בית". שיר ב<strong>סול מז׳ור</strong> משתמש בסולם סול מז׳ור ומרגיש נח כשהוא נוחת על G.</p>
<h3>סימני מפתח</h3>
<p>במקום לכתוב דיאז בכל פעם, בתווים כותבים את הדיאזים או הבמולים פעם אחת בתחילת השורה, ליד המפתח. אלה <strong>סימני המפתח</strong>. הם אומרים באיזה סולם אנחנו.</p>
<table>
<tr><th>סולם</th><th>דיאזים / במולים</th></tr>
<tr><td dir="ltr">C major</td><td>אין</td></tr>
<tr><td dir="ltr">G major</td><td dir="ltr">1 sharp: F♯</td></tr>
<tr><td dir="ltr">D major</td><td dir="ltr">2 sharps: F♯ C♯</td></tr>
<tr><td dir="ltr">A major</td><td dir="ltr">3 sharps: F♯ C♯ G♯</td></tr>
<tr><td dir="ltr">E major</td><td dir="ltr">4 sharps: F♯ C♯ G♯ D♯</td></tr>
<tr><td dir="ltr">F major</td><td dir="ltr">1 flat: B♭</td></tr>
</table>
<h3>מעגל הקווינטות (הצצה)</h3>
<p>כשעולים קווינטה (C ← G ← D ← A ← E) מקבלים דיאז נוסף בכל פעם. כשיורדים קווינטה (C ← F ← B♭) מקבלים במול נוסף. מוזיקאים מציירים זאת כמעגל, המפורסם <em>מעגל הקווינטות</em>. אין צורך לשנן אותו עכשיו.</p>
<h3>מינור יחסי</h3>
<p>לכל סולם מז׳ור יש סולם מינור עם אותם תווים, שמתחיל בדרגה השישית שלו. C מז׳ור ו־<strong>A מינור</strong> משתמשים באותם תווים. גם G מז׳ור ו־E מינור הם זוג. נחקור זאת בשיעור על הסולם המינורי.</p>
<h3>למה גיטריסטים אוהבים סולמות מסוימים</h3>
<p>האקורדים הפתוחים הקלים ביותר חיים ב־<strong>G, C, D, A, E</strong> וב־<strong>Em, Am</strong>. הסולמות האלה משתמשים במיתרים פתוחים שמצלצלים יפה. אם שיר גבוה או נמוך מדי לקול שלכם, <strong>קאפו</strong> מאפשר להחליף סולם בלי ללמוד צורות אקורדים חדשות. זה נקרא <em>טרנספוזיציה</em>.</p>
<div class="callout goal"><strong>הבנתם כשאתם</strong> יודעים ש"G מז׳ור" פירושו "התווים של סולם סול, כשסול הוא הבית", ושסימן מפתח עם דיאז אחד הוא G מז׳ור (או E מינור).</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'chords', minutes: 10,
  en: { title: 'How Chords Are Built', summary: 'Stack thirds, get triads. Major, minor, sevenths and how to read chord names.',
  body: `
<p>A <strong>chord</strong> is three or more notes played together. The simplest chord, a <strong>triad</strong>, is made by taking a scale note, skipping one, taking the next, skipping one, taking the next. In other words: degrees <strong>1 – 3 – 5</strong>.</p>
<h3>Major and minor triads</h3>
<table>
<tr><th>Chord</th><th>Recipe</th><th>Notes</th><th>Sound</th></tr>
<tr><td><strong>C major</strong></td><td>major 3rd + minor 3rd</td><td>C E G</td><td>bright</td></tr>
<tr><td><strong>C minor</strong></td><td>minor 3rd + major 3rd</td><td>C E♭ G</td><td>dark</td></tr>
<tr><td><strong>A minor</strong></td><td>minor 3rd + major 3rd</td><td>A C E</td><td>dark</td></tr>
</table>
<p>The only difference between major and minor is the middle note (the 3rd): lower it a half step and the chord turns minor.</p>
<h3>Reading chord names</h3>
<ul>
  <li><code>C</code> = C major. A letter alone means major.</li>
  <li><code>Am</code> = A minor. A small "m" means minor.</li>
  <li><code>G7</code> = G dominant seventh. Adds a bluesy, tense 4th note, wanting to move on.</li>
  <li><code>Cmaj7</code> = C major seventh. Adds a dreamy, soft 4th note.</li>
  <li><code>Dsus4</code> = replaces the 3rd with the 4th. Open and unresolved.</li>
</ul>
<p>Try these on guitar later. Click a chord to hear it:</p>
{{chords:C,Am,G7,Fmaj7}}
<h3>Chord shapes on guitar</h3>
<p>Guitar chord diagrams are simply different ways of arranging those same notes across the strings. Em, for example, contains only the notes E, G and B (spread over six strings).</p>
<div class="callout goal"><strong>You've got it when</strong> you can spell the notes of C, G, D, Am and Em, and explain in one sentence why a minor chord sounds sadder than a major one.</div>` },
  he: { title: 'איך בונים אקורדים', summary: 'מערימים טרצות, מקבלים טריאדות. מז׳ור, מינור, ספטימות ואיך לקרוא שמות אקורדים.',
  body: `
<p><strong>אקורד</strong> הוא שלושה תווים או יותר שמנגנים יחד. האקורד הפשוט ביותר, <strong>טריאדה</strong>, נבנה כך: לוקחים תו מהסולם, מדלגים על אחד, לוקחים את הבא, מדלגים על אחד, לוקחים את הבא. כלומר דרגות <strong>1 – 3 – 5</strong>.</p>
<h3>טריאדות מז׳ור ומינור</h3>
<table>
<tr><th>אקורד</th><th>מתכון</th><th>תווים</th><th>צליל</th></tr>
<tr><td dir="ltr"><strong>C major</strong></td><td>טרצה גדולה + קטנה</td><td dir="ltr">C E G</td><td>בהיר</td></tr>
<tr><td dir="ltr"><strong>C minor</strong></td><td>טרצה קטנה + גדולה</td><td dir="ltr">C E♭ G</td><td>כהה</td></tr>
<tr><td dir="ltr"><strong>A minor</strong></td><td>טרצה קטנה + גדולה</td><td dir="ltr">A C E</td><td>כהה</td></tr>
</table>
<p>ההבדל היחיד בין מז׳ור למינור הוא התו האמצעי (הטרצה): מורידים אותו בחצי טון והאקורד נהיה מינורי.</p>
<h3>קריאת שמות אקורדים</h3>
<ul>
  <li><code>C</code> = דו מז׳ור. אות לבדה פירושה מז׳ור.</li>
  <li><code>Am</code> = לה מינור. האות m הקטנה פירושה מינור.</li>
  <li><code>G7</code> = סול ספטימה דומיננטית. מוסיפה תו רביעי בלוזי ומתוח שרוצה להמשיך הלאה.</li>
  <li><code>Cmaj7</code> = דו מז׳ור ספטימה. מוסיפה תו רביעי חולמני ורך.</li>
  <li><code>Dsus4</code> = מחליפה את הטרצה בקוורטה. תחושה פתוחה ולא פתורה.</li>
</ul>
<p>נסו אותם בגיטרה בהמשך. לחצו על אקורד כדי לשמוע אותו:</p>
{{chords:C,Am,G7,Fmaj7}}
<h3>צורות אקורדים בגיטרה</h3>
<p>דיאגרמות האקורדים בגיטרה הן פשוט דרכים שונות לסדר את אותם תווים לאורך המיתרים. ל־Em, למשל, יש רק את התווים E, G ו־B (מפוזרים על פני שישה מיתרים).</p>
<div class="callout goal"><strong>הבנתם כשאתם</strong> כותבים את התווים של C, G, D, Am ו־Em, ומסבירים במשפט אחד למה אקורד מינורי נשמע עצוב יותר ממז׳ורי.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'progressions', minutes: 10,
  en: { title: 'Chord Progressions', summary: 'The chords that belong to a key, Roman numerals, and the patterns behind thousands of songs.',
  body: `
<p>A <strong>chord progression</strong> is a sequence of chords. Songs are built from progressions the way sentences are built from words.</p>
<h3>Chords of a key</h3>
<p>Build a triad on each note of a scale (using only that scale's notes) and you get seven chords. In C major:</p>
<table>
<tr><th>Degree</th><td>I</td><td>ii</td><td>iii</td><td>IV</td><td>V</td><td>vi</td><td>vii°</td></tr>
<tr><th>Chord</th><td>C</td><td>Dm</td><td>Em</td><td>F</td><td>G</td><td>Am</td><td>B dim</td></tr>
<tr><th>Quality</th><td>major</td><td>minor</td><td>minor</td><td>major</td><td>major</td><td>minor</td><td>dim.</td></tr>
</table>
<p>The pattern is always <strong>major – minor – minor – major – major – minor – diminished</strong>, in every key. Capital Roman numerals are major chords, small ones are minor.</p>
<h3>Why Roman numerals?</h3>
<p>They describe a progression <em>in any key</em>. "I – V – vi – IV" is C – G – Am – F in C, but G – D – Em – C in G. Once you learn the numbers, you can transpose any song.</p>
<h3>Famous progressions</h3>
<ul>
  <li><strong>I – V – vi – IV</strong>: used in an astonishing number of pop songs.</li>
  <li><strong>I – IV – V</strong>: the backbone of rock'n'roll, folk and country.</li>
  <li><strong>ii – V – I</strong>: the classic jazz cadence.</li>
  <li><strong>12-bar blues</strong>: I I I I / IV IV I I / V IV I V.</li>
</ul>
<p>I – V – vi – IV in the key of G (click to hear each chord):</p>
{{chords:G,D,Em,C}}
<p>And in the key of C:</p>
{{chords:C,G,Am,F}}
<div class="callout tip"><strong>Tension and release:</strong> the V chord creates tension, and going back to I feels like coming home. That feeling drives almost all Western music.</div>
<div class="callout goal"><strong>You've got it when</strong> you can write the I, IV, V and vi chords in C, G and D, and explain what "I – IV – V in A" means.</div>` },
  he: { title: 'מהלכי אקורדים', summary: 'האקורדים ששייכים לסולם, ספרות רומיות, והדפוסים שמאחורי אלפי שירים.',
  body: `
<p><strong>מהלך אקורדים</strong> הוא רצף של אקורדים. שירים בנויים ממהלכים כמו שמשפטים בנויים ממילים.</p>
<h3>אקורדים של סולם</h3>
<p>בונים טריאדה על כל תו בסולם (באמצעות תווי הסולם בלבד) ומקבלים שבעה אקורדים. ב־C מז׳ור:</p>
<table>
<tr><th>דרגה</th><td>I</td><td>ii</td><td>iii</td><td>IV</td><td>V</td><td>vi</td><td>vii°</td></tr>
<tr><th>אקורד</th><td dir="ltr">C</td><td dir="ltr">Dm</td><td dir="ltr">Em</td><td dir="ltr">F</td><td dir="ltr">G</td><td dir="ltr">Am</td><td dir="ltr">B dim</td></tr>
<tr><th>סוג</th><td>מז׳ור</td><td>מינור</td><td>מינור</td><td>מז׳ור</td><td>מז׳ור</td><td>מינור</td><td>מוקטן</td></tr>
</table>
<p>הדפוס תמיד <strong>מז׳ור – מינור – מינור – מז׳ור – מז׳ור – מינור – מוקטן</strong>, בכל סולם. ספרות רומיות גדולות הן אקורדי מז׳ור, וקטנות הן מינור.</p>
<h3>למה ספרות רומיות?</h3>
<p>הן מתארות מהלך <em>בכל סולם</em>. "I – V – vi – IV" הוא C – G – Am – F ב־C, אבל G – D – Em – C ב־G. אחרי שלומדים את המספרים אפשר להעביר כל שיר לסולם אחר.</p>
<h3>מהלכים מפורסמים</h3>
<ul>
  <li><strong>I – V – vi – IV</strong>: בשימוש במספר מדהים של שירי פופ.</li>
  <li><strong>I – IV – V</strong>: עמוד השדרה של רוק־נ'רול, פולק וקאנטרי.</li>
  <li><strong>ii – V – I</strong>: הסיום הקלאסי של הג'אז.</li>
  <li><strong>בלוז 12 תיבות</strong>: I I I I / IV IV I I / V IV I V.</li>
</ul>
<p>I – V – vi – IV בסולם G (לחצו כדי לשמוע כל אקורד):</p>
{{chords:G,D,Em,C}}
<p>ובסולם C:</p>
{{chords:C,G,Am,F}}
<div class="callout tip"><strong>מתח ושחרור:</strong> אקורד V יוצר מתח, והחזרה ל־I מרגישה כמו חזרה הביתה. התחושה הזו מניעה כמעט את כל המוזיקה המערבית.</div>
<div class="callout goal"><strong>הבנתם כשאתם</strong> כותבים את אקורדי I, IV, V ו־vi ב־C, G ו־D, ומסבירים מה פירוש "I – IV – V ב־A".</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'minor', minutes: 10,
  en: { title: 'Minor Scales and the Pentatonic', summary: 'The darker sibling of the major scale, and the five-note scale every guitarist uses.',
  body: `
<p>The <strong>natural minor scale</strong> has a different step pattern, giving a darker, more emotional sound:</p>
<pre class="tab">W - H - W - W - H - W - W</pre>
<pre class="tab">A  B  C  D  E  F  G  A</pre>
<p>Compared with a major scale, the 3rd, 6th and 7th notes are lowered by a half step.</p>
<h3>Relative minor</h3>
<p>A minor has exactly the same notes as C major, just starting from A. That is why Am is the "sad cousin" of C. To find the relative minor of any major key, go to its 6th degree.</p>
<h3>Chords of A minor</h3>
<p>Am, Bdim, C, Dm, Em, F, G. The same chords as C major, but now Am feels like home.</p>
<h3>The pentatonic scale</h3>
<p>"Penta" means five. Take the minor scale and remove two notes (2nd and 6th) and you get the <strong>minor pentatonic</strong>: <strong>A C D E G</strong>. It is a five-note scale with no "awkward" notes, so nearly everything you play over it sounds good. This is the scale behind countless rock, blues and pop solos.</p>
{{fretboard:12|hl:A,C,D,E,G}}
<p>The orange circles are the root note, A. Click any dot to hear it. You will learn the most important position of this scale in the guitar lessons.</p>
<div class="callout goal"><strong>You've got it when</strong> you know that A minor and C major share the same seven notes, and you can list the five notes of the A minor pentatonic.</div>` },
  he: { title: 'סולמות מינוריים ופנטטוניקה', summary: 'האח הכהה של הסולם המז׳ורי, וסולם חמשת התווים שכל גיטריסט משתמש בו.',
  body: `
<p>ל<strong>סולם המינור הטבעי</strong> יש דפוס צעדים אחר, שנותן צליל כהה ורגשי יותר:</p>
<pre class="tab">W - H - W - W - H - W - W</pre>
<pre class="tab">A  B  C  D  E  F  G  A</pre>
<p>בהשוואה לסולם מז׳ור, התווים השלישי, השישי והשביעי מורדים בחצי טון.</p>
<h3>מינור יחסי</h3>
<p>ל־A מינור יש בדיוק אותם תווים כמו ל־C מז׳ור, רק שמתחילים מ־A. לכן Am הוא "בן הדוד העצוב" של C. כדי למצוא את המינור היחסי של סולם מז׳ור, עוברים לדרגה השישית שלו.</p>
<h3>אקורדים של A מינור</h3>
<p dir="ltr" style="text-align:start">Am, Bdim, C, Dm, Em, F, G.</p>
<p>אותם אקורדים כמו ב־C מז׳ור, אבל עכשיו Am מרגיש כמו בית.</p>
<h3>הסולם הפנטטוני</h3>
<p>"פנטה" פירושו חמש. מסירים מסולם המינור שני תווים (השני והשישי) ומקבלים את ה<strong>פנטטוני המינורי</strong>: <strong dir="ltr">A C D E G</strong>. זה סולם של חמישה תווים בלי תווים "מביכים", ולכן כמעט כל מה שמנגנים מעליו נשמע טוב. זה הסולם שמאחורי אינספור סולואים של רוק, בלוז ופופ.</p>
{{fretboard:12|hl:A,C,D,E,G}}
<p>העיגולים הכתומים הם תו השורש, A. לחצו על כל נקודה כדי לשמוע אותה. את המיקום החשוב ביותר של הסולם הזה תלמדו בשיעורי הגיטרה.</p>
<div class="callout goal"><strong>הבנתם כשאתם</strong> יודעים ש־A מינור ו־C מז׳ור חולקים אותם שבעה תווים, ויכולים לרשום את חמשת התווים של הפנטטוני של A מינור.</div>` }
}

  ]
});
