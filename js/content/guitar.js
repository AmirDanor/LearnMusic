/* GUITAR COURSE */
MF.registerCourse({
  id: 'guitar',
  tag: { en: 'Guitar', he: 'גיטרה' },
  title: { en: 'Guitar', he: 'גיטרה' },
  summary: { en: 'Hands-on guitar lessons from your first note to improvising.', he: 'שיעורי גיטרה מעשיים מהתו הראשון ועד אלתור.' },
  lessons: [

/* ------------------------------------------------------------------ */
{ id: 'meet-guitar', minutes: 7,
  en: { title: 'Meet Your Guitar', summary: 'Types of guitars, the parts you need to know, and what to buy first.',
  body: `
<h3>Which guitar?</h3>
<ul>
  <li><strong>Acoustic (steel strings)</strong>: loud on its own, great for strumming songs. Strings are firmer on the fingertips.</li>
  <li><strong>Classical (nylon strings)</strong>: softest on the fingers, warm sound, wider neck. Excellent for beginners and for classical or flamenco styles.</li>
  <li><strong>Electric</strong>: thin neck and light strings make notes easy to press. Needs an amplifier (or headphone amp). Best for rock, blues and metal.</li>
</ul>
<div class="callout tip"><strong>The best guitar to learn on is the one you will actually pick up.</strong> Choose the style of music you love. Just make sure the strings sit low enough over the neck (a "good setup"); a badly set up guitar is the number-one reason beginners give up.</div>
<h3>Parts of the guitar</h3>
<table>
<tr><th>Part</th><th>What it does</th></tr>
<tr><td><strong>Headstock &amp; tuning pegs</strong></td><td>Tighten or loosen strings to change their pitch.</td></tr>
<tr><td><strong>Nut</strong></td><td>The small ridge where strings leave the headstock.</td></tr>
<tr><td><strong>Neck &amp; fretboard</strong></td><td>Where your left hand (for right-handed players) presses the strings.</td></tr>
<tr><td><strong>Frets</strong></td><td>Metal bars along the neck. Each fret raises the pitch by one half step.</td></tr>
<tr><td><strong>Body, sound hole / pickups</strong></td><td>Acoustic: the hollow body amplifies sound. Electric: pickups send the sound to the amp.</td></tr>
<tr><td><strong>Bridge</strong></td><td>Anchors the other end of the strings.</td></tr>
</table>
<h3>Starter kit</h3>
<ul>
  <li>A clip-on tuner (or a tuner app)</li>
  <li>A few picks (thin or medium to start)</li>
  <li>A strap if you will stand</li>
  <li>Spare strings, they break eventually</li>
</ul>
<div class="callout goal"><strong>You've got it when</strong> you can point to the headstock, nut, frets, bridge and the six strings of your guitar and say what each does.</div>` },
  he: { title: 'מכירים את הגיטרה', summary: 'סוגי גיטרות, החלקים שחשוב להכיר, ומה לקנות קודם.',
  body: `
<h3>איזו גיטרה?</h3>
<ul>
  <li><strong>אקוסטית (מיתרי פלדה)</strong>: חזקה גם בלי הגברה, מצוינת לפריטת שירים. המיתרים קשים יותר לקצות האצבעות.</li>
  <li><strong>קלאסית (מיתרי ניילון)</strong>: הכי עדינה לאצבעות, צליל חם, צוואר רחב יותר. מצוינת למתחילים ולסגנונות קלאסי ופלמנקו.</li>
  <li><strong>חשמלית</strong>: צוואר דק ומיתרים קלים מקלים על הלחיצה. דורשת מגבר (או מגבר אוזניות). הכי מתאימה לרוק, בלוז ומטאל.</li>
</ul>
<div class="callout tip"><strong>הגיטרה הטובה ביותר ללמוד עליה היא זו שתרצו לאחוז בה בפועל.</strong> בחרו לפי סוג המוזיקה שאתם אוהבים. רק ודאו שהמיתרים נמוכים מספיק מעל הצוואר ("כיוונון נכון" של הגיטרה); גיטרה שלא כוונה היטב היא הסיבה מספר אחת שמתחילים מוותרים.</div>
<h3>חלקי הגיטרה</h3>
<table>
<tr><th>חלק</th><th>מה הוא עושה</th></tr>
<tr><td><strong>ראש הגיטרה ומפתחות כיוון</strong></td><td>מותחים או משחררים מיתרים כדי לשנות את הגובה שלהם.</td></tr>
<tr><td><strong>האוכף (Nut)</strong></td><td>הרכס הקטן שבו המיתרים יוצאים מראש הגיטרה.</td></tr>
<tr><td><strong>צוואר ופינגרבורד</strong></td><td>המקום שבו היד השמאלית (אצל ימנים) לוחצת על המיתרים.</td></tr>
<tr><td><strong>סריגים (Frets)</strong></td><td>פסי מתכת לאורך הצוואר. כל סריג מעלה את הצליל בחצי טון.</td></tr>
<tr><td><strong>גוף, חור התהודה / פיקאפים</strong></td><td>באקוסטית: הגוף החלול מגביר את הצליל. בחשמלית: הפיקאפים שולחים את הצליל למגבר.</td></tr>
<tr><td><strong>גשר</strong></td><td>מעגן את הקצה השני של המיתרים.</td></tr>
</table>
<h3>ערכת התחלה</h3>
<ul>
  <li>מכוון קליפס (או אפליקציית כיוון)</li>
  <li>כמה פלקטרונים (קוביות נגינה), דקים או בינוניים להתחלה</li>
  <li>רצועה, אם תנגנו בעמידה</li>
  <li>מיתרים להחלפה, הם בסוף נקרעים</li>
</ul>
<div class="callout goal"><strong>הבנתם כשאתם</strong> מצביעים על ראש הגיטרה, האוכף, הסריגים, הגשר ושישה המיתרים ואומרים מה כל אחד עושה.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'tuning-posture', minutes: 9,
  en: { title: 'Tuning, Posture and Holding the Pick', summary: 'Know the six strings, tune up, sit comfortably and hold the pick the right way.',
  body: `
<h3>The six strings</h3>
<p>From the thickest (lowest in pitch) to the thinnest (highest) the strings are:</p>
<pre class="tab">6th  5th  4th  3rd  2nd  1st
 E    A    D    G    B    e</pre>
<p>Memory phrase: <strong>E</strong>very <strong>A</strong>wesome <strong>D</strong>ude <strong>G</strong>ets <strong>B</strong>ig <strong>E</strong>ars. Note the numbering: the <em>thinnest</em> string is string 1. Click to hear each open string:</p>
{{strings}}
<h3>Tuning</h3>
<ol>
  <li>Use a clip-on tuner or phone app (search "guitar tuner").</li>
  <li>Pluck one string at a time. The tuner shows if you are flat (too low) or sharp (too high).</li>
  <li>Turn the tuning peg slowly. <strong>Tune up to the note from below</strong>; if you overshoot, drop under it and come up again. This keeps the string stable.</li>
  <li>New strings go out of tune a lot at first. That is normal.</li>
</ol>
<div class="callout tip">Tune <strong>every time</strong> you play. An out-of-tune guitar trains your ear badly and makes even perfect chords sound wrong.</div>
<h3>Posture</h3>
<ul>
  <li>Sit up straight on the front of a chair, feet flat. No slouching.</li>
  <li>For right-handers, rest the guitar body on your right thigh. The neck points slightly upward, not straight out.</li>
  <li>Keep shoulders relaxed. Your fretting hand thumb rests behind the neck, roughly behind the index/middle finger.</li>
  <li>Strumming forearm rests on the upper edge of the guitar body.</li>
</ul>
<h3>Holding the pick</h3>
<p>Pinch the pick between the pad of your thumb and the side of your index finger, pointing the tip out. Only a few millimeters of the tip should show. Hold it firmly enough not to drop, loosely enough that it can flex.</p>
<p>Fingers are numbered for the fretting hand: <strong>1 = index, 2 = middle, 3 = ring, 4 = pinky</strong>. The thumb is not used for numbering.</p>
<div class="callout goal"><strong>You've got it when</strong> you can name the six strings from low to high, tune your guitar alone, and play each open string cleanly with a down-stroke of the pick.</div>` },
  he: { title: 'כיוון, ישיבה ואחיזת הפלקטרון', summary: 'מכירים את שישה המיתרים, מכוונים, יושבים נכון ואוחזים את הפלקטרון.',
  body: `
<h3>שישה המיתרים</h3>
<p>מהעבה ביותר (הנמוך בגובה) ועד הדק ביותר (הגבוה) המיתרים הם:</p>
<pre class="tab">6th  5th  4th  3rd  2nd  1st
 E    A    D    G    B    e</pre>
<p>שימו לב למספור: המיתר <em>הדק ביותר</em> הוא מיתר מספר 1. אפשר לזכור את הסדר כך: מי־לה־רה־סול־סי־מי (E A D G B E). לחצו כדי לשמוע כל מיתר פתוח:</p>
{{strings}}
<h3>כיוון</h3>
<ol>
  <li>השתמשו במכוון קליפס או באפליקציה בטלפון (חפשו "guitar tuner").</li>
  <li>פרטו מיתר אחד בכל פעם. המכוון מראה אם אתם נמוכים מדי או גבוהים מדי.</li>
  <li>סובבו את מפתח הכיוון לאט. <strong>כוונו כלפי מעלה אל התו</strong>; אם עברתם אותו, רדו מתחתיו ועלו שוב. כך המיתר מתייצב.</li>
  <li>מיתרים חדשים יוצאים מכיוון הרבה בהתחלה. זה נורמלי.</li>
</ol>
<div class="callout tip">כוונו <strong>בכל פעם</strong> שאתם מנגנים. גיטרה לא מכוונת מאמנת את האוזן לא נכון וגורמת אפילו לאקורדים מושלמים להישמע שגויים.</div>
<h3>ישיבה</h3>
<ul>
  <li>שבו זקוף על קצה הכיסא, כפות רגליים על הרצפה. בלי להתכופף.</li>
  <li>אצל ימנים, גוף הגיטרה נח על הירך הימנית. הצוואר מצביע מעט כלפי מעלה, לא ישר קדימה.</li>
  <li>כתפיים רפויות. אגודל היד הלוחצת נח מאחורי הצוואר, בערך מול האצבע המורה והאמצעית.</li>
  <li>אמת היד המפרטת נחה על הקצה העליון של גוף הגיטרה.</li>
</ul>
<h3>אחיזת הפלקטרון</h3>
<p>צובטים את הפלקטרון בין כרית האגודל לצד האצבע המורה, כשהקצה מכוון החוצה. רק כמה מילימטרים מהקצה צריכים להיראות. אוחזים חזק מספיק כדי שלא ייפול, ורפוי מספיק כדי שיוכל להתכופף מעט.</p>
<p>אצבעות היד הלוחצת ממוספרות: <strong>1 = מורה, 2 = אמצעית, 3 = קמיצה, 4 = זרת</strong>. האגודל לא ממוספר.</p>
<div class="callout goal"><strong>הבנתם כשאתם</strong> אומרים את שמות שישה המיתרים מנמוך לגבוה, מכוונים את הגיטרה לבד, ומנגנים כל מיתר פתוח נקי בתנועת פריטה כלפי מטה.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'practice', minutes: 7,
  en: { title: 'How to Practice (So You Actually Improve)', summary: 'A simple routine, healthy habits and the mistakes to avoid.',
  body: `
<p>Progress on guitar depends far more on <strong>how</strong> you practice than on how much talent you have.</p>
<h3>The golden rules</h3>
<ul>
  <li><strong>Little and often.</strong> 15–20 minutes every day beats 2 hours once a week. Your brain and fingers learn while you rest.</li>
  <li><strong>Slow is fast.</strong> Play slowly enough to be perfect. Speed arrives on its own. Use the metronome.</li>
  <li><strong>One new thing at a time.</strong> Isolate the hard part, repeat it, then put it back into context.</li>
  <li><strong>Accuracy first.</strong> Repeating a mistake trains the mistake.</li>
</ul>
<h3>A 20-minute routine</h3>
<table>
<tr><th>Minutes</th><th>What</th></tr>
<tr><td>2</td><td>Tune and warm up (open strings, easy finger exercise)</td></tr>
<tr><td>8</td><td>New skill from the roadmap</td></tr>
<tr><td>5</td><td>Review something from earlier lessons</td></tr>
<tr><td>5</td><td>Play a song or riff you enjoy. Fun keeps you going!</td></tr>
</table>
<h3>What to expect</h3>
<ul>
  <li><strong>Sore fingertips</strong> for the first 2–3 weeks are normal. Calluses form and the pain goes away. Stop if you feel sharp pain in the wrist or hand; relax your grip and check your posture.</li>
  <li>Chords will buzz and sound ugly at first. Everybody goes through this.</li>
  <li>There will be a plateau where nothing seems to improve. Keep practicing; the jump comes.</li>
</ul>
<div class="callout tip">Record yourself on your phone once a week. You will hear things you cannot hear while playing, and in a month you can compare and see real progress.</div>
{{metronome}}
<div class="callout goal"><strong>You've got it when</strong> you have picked a daily time and place for practice, and your guitar is somewhere you can grab it easily (on a stand, not in a case under the bed).</div>` },
  he: { title: 'איך מתרגלים (כדי באמת להשתפר)', summary: 'שגרה פשוטה, הרגלים בריאים והטעויות שכדאי להימנע מהן.',
  body: `
<p>ההתקדמות בגיטרה תלויה הרבה יותר ב<strong>איך</strong> מתרגלים מאשר בכמה כישרון יש לכם.</p>
<h3>כללי הזהב</h3>
<ul>
  <li><strong>מעט ובתדירות גבוהה.</strong> 15–20 דקות כל יום עדיפות על שעתיים פעם בשבוע. המוח והאצבעות לומדים גם בזמן המנוחה.</li>
  <li><strong>לאט זה מהר.</strong> נגנו לאט מספיק כדי שיהיה מושלם. המהירות תגיע לבד. השתמשו במטרונום.</li>
  <li><strong>דבר חדש אחד בכל פעם.</strong> בודדים את החלק הקשה, חוזרים עליו, ואז מחזירים אותו להקשר.</li>
  <li><strong>דיוק קודם.</strong> חזרה על טעות מאמנת את הטעות.</li>
</ul>
<h3>שגרה של 20 דקות</h3>
<table>
<tr><th>דקות</th><th>מה</th></tr>
<tr><td>2</td><td>כיוון וחימום (מיתרים פתוחים, תרגיל אצבעות קל)</td></tr>
<tr><td>8</td><td>מיומנות חדשה מהמסלול</td></tr>
<tr><td>5</td><td>חזרה על משהו משיעורים קודמים</td></tr>
<tr><td>5</td><td>נגינת שיר או ריף שאתם נהנים ממנו. כיף שומר עליכם בתנועה!</td></tr>
</table>
<h3>למה לצפות</h3>
<ul>
  <li><strong>קצות אצבעות כואבים</strong> בשבועיים־שלושה הראשונים זה נורמלי. נוצרים יבלות והכאב חולף. עצרו אם מרגישים כאב חד בשורש כף היד או ביד; הרפו את האחיזה ובדקו ישיבה.</li>
  <li>אקורדים יזמזמו וישמעו מכוערים בהתחלה. כולם עוברים את זה.</li>
  <li>תהיה תקופה של תקיעות שבה נדמה שדבר לא משתפר. המשיכו לתרגל; הקפיצה תגיע.</li>
</ul>
<div class="callout tip">הקליטו את עצמכם בטלפון פעם בשבוע. תשמעו דברים שלא שומעים תוך כדי נגינה, ובעוד חודש תוכלו להשוות ולראות התקדמות אמיתית.</div>
{{metronome}}
<div class="callout goal"><strong>הבנתם כשאתם</strong> קובעים שעה ומקום קבועים לתרגול, והגיטרה נמצאת במקום שקל לתפוס אותה (על סטנד, לא בנרתיק מתחת למיטה).</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'first-notes', minutes: 10,
  en: { title: 'Your First Notes on the Fretboard', summary: 'Frets, finger numbers and playing single notes cleanly.',
  body: `
<p>Each fret you press raises the string by one <strong>half step</strong> (see the Notes lesson). Fret <strong>0</strong> means the open string, fret 1 is the first metal bar from the headstock, and so on.</p>
<p>This is the first five frets of the neck. Click any dot:</p>
{{fretboard:5|all}}
<h3>How to press a fret</h3>
<ol>
  <li>Place the <strong>tip</strong> of your finger on the string, just <strong>behind</strong> the fret wire (towards the headstock), not on top of it.</li>
  <li>Press firmly enough to remove any buzz, but no harder.</li>
  <li>Keep your fingers curved like a claw so they don't touch neighboring strings.</li>
  <li>Use <strong>one finger per fret</strong>: finger 1 plays fret 1, finger 2 plays fret 2 and so on.</li>
</ol>
<h3>The first notes</h3>
<p>On the thinnest string (1st, high e), you can already play three notes of the E-minor family and of "Mi Fa Sol":</p>
<pre class="tab">e|--0--1--3--
   E  F  G</pre>
<h3>The "spider" exercise</h3>
<p>Place fingers 1-2-3-4 on frets 1-2-3-4 of the 6th string and play each note with a downstroke. Then move to the next string, and the next, until the first string. Go slowly and listen for buzzes. Then reverse.</p>
<pre class="tab">E|--1--2--3--4--
A|--1--2--3--4--
D|--1--2--3--4--
G|--1--2--3--4--
B|--1--2--3--4--
e|--1--2--3--4--</pre>
<div class="callout tip">Keep the metronome slow (60 BPM) and play one note per click. If a note buzzes, move your finger closer to the fret wire.</div>
{{metronome}}
<div class="callout goal"><strong>You've got it when</strong> you can play the spider exercise on all six strings without buzzing notes at 60 BPM.</div>` },
  he: { title: 'התווים הראשונים על הצוואר', summary: 'סריגים, מספרי אצבעות וניגון תווים בודדים בצורה נקייה.',
  body: `
<p>כל סריג שלוחצים מעלה את המיתר בחצי טון (ראו שיעור התווים). סריג <strong>0</strong> פירושו מיתר פתוח, סריג 1 הוא פס המתכת הראשון מראש הגיטרה, וכן הלאה.</p>
<p>אלה חמשת הסריגים הראשונים בצוואר. לחצו על כל נקודה:</p>
{{fretboard:5|all}}
<h3>איך לוחצים סריג</h3>
<ol>
  <li>הניחו את <strong>קצה</strong> האצבע על המיתר, ממש <strong>מאחורי</strong> פס המתכת (לכיוון ראש הגיטרה), לא עליו.</li>
  <li>לחצו מספיק חזק כדי להעלים זמזום, אבל לא יותר.</li>
  <li>שמרו על אצבעות מקושתות כמו טופר, כדי שלא יגעו במיתרים השכנים.</li>
  <li>השתמשו ב<strong>אצבע אחת לכל סריג</strong>: אצבע 1 לסריג 1, אצבע 2 לסריג 2 וכן הלאה.</li>
</ol>
<h3>התווים הראשונים</h3>
<p>על המיתר הדק ביותר (מיתר 1, e גבוה) אפשר כבר לנגן שלושה תווים: מי, פה וסול.</p>
<pre class="tab">e|--0--1--3--
   E  F  G</pre>
<h3>תרגיל ה"עכביש"</h3>
<p>הניחו אצבעות 1-2-3-4 על סריגים 1-2-3-4 של המיתר השישי ונגנו כל תו בפריטה כלפי מטה. עברו למיתר הבא, ולבא אחריו, עד המיתר הראשון. לאט, והקשיבו לזמזומים. אחר כך חזרו בכיוון ההפוך.</p>
<pre class="tab">E|--1--2--3--4--
A|--1--2--3--4--
D|--1--2--3--4--
G|--1--2--3--4--
B|--1--2--3--4--
e|--1--2--3--4--</pre>
<div class="callout tip">השאירו את המטרונום איטי (60 BPM) ונגנו תו אחד לכל נקישה. אם תו מזמזם, קרבו את האצבע לפס המתכת.</div>
{{metronome}}
<div class="callout goal"><strong>הבנתם כשאתם</strong> מנגנים את תרגיל העכביש על כל שישה המיתרים בלי תווים מזמזמים ב־60 BPM.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'tab-diagrams', minutes: 8,
  en: { title: 'Reading Tab and Chord Diagrams', summary: 'Guitar\'s own shorthand: tablature and chord boxes.',
  body: `
<h3>Tablature (tab)</h3>
<p>Tab shows <em>where</em> to put your fingers instead of which note it is. It has <strong>six lines, one per string</strong>. The <strong>bottom line is the lowest string (6th, thick E)</strong>. A number is the fret to press; <strong>0</strong> is an open string.</p>
<pre class="tab">e|-----------------0--1--3--|
B|-----------0--1--3---------|
G|-----0--2------------------|
D|--0-------------------------|
A|---------------------------|
E|---------------------------|</pre>
<p>Read left to right. Numbers stacked vertically are played together (a chord). Note that tab doesn't tell you rhythm precisely, so always listen to the original too.</p>
<h3>Chord diagrams</h3>
<p>A chord diagram is a picture of the neck as if you were looking at it from the front, with the headstock at the top:</p>
<ul>
  <li><strong>Vertical lines</strong> are strings: the left line is the thickest low E, the right line is the thin high e.</li>
  <li><strong>Horizontal lines</strong> are frets. The thick top line is the nut.</li>
  <li><strong>Dots</strong> show where to press. The number in the dot is the finger.</li>
  <li><strong>○</strong> above a string: play it open. <strong>×</strong>: do not play that string.</li>
</ul>
{{chord:Em}}
<p>The diagram above is <strong>E minor</strong>: fingers 2 and 3 press the A and D strings at fret 2, and all six strings ring. Click it to hear.</p>
<div class="callout note"><strong>Tab vs. staff:</strong> tab is great for guitar and quick to learn. Standard notation (the staff) shows rhythm and exact notes and works for every instrument. You will learn both on this path.</div>
<div class="callout goal"><strong>You've got it when</strong> you can read the Em diagram, point to the strings it uses, and play the tab example above.</div>` },
  he: { title: 'קריאת טאבים ודיאגרמות אקורדים', summary: 'הקיצור של הגיטרה: טבלאטורה וקופסאות אקורדים.',
  body: `
<h3>טבלאטורה (טאב)</h3>
<p>טאב מראה <em>איפה</em> לשים את האצבעות במקום לציין איזה תו זה. יש בו <strong>שישה קווים, אחד לכל מיתר</strong>. <strong>הקו התחתון הוא המיתר הנמוך (מיתר 6, E עבה)</strong>. המספר הוא הסריג ללחיצה; <strong>0</strong> הוא מיתר פתוח.</p>
<pre class="tab">e|-----------------0--1--3--|
B|-----------0--1--3---------|
G|-----0--2------------------|
D|--0-------------------------|
A|---------------------------|
E|---------------------------|</pre>
<p>קוראים משמאל לימין, גם בעברית. מספרים אחד מעל השני מנגנים יחד (אקורד). שימו לב שטאב לא מציין קצב בדיוק, ולכן תמיד הקשיבו גם להקלטה המקורית.</p>
<h3>דיאגרמות אקורדים</h3>
<p>דיאגרמת אקורד היא תמונה של הצוואר כאילו מסתכלים עליו מלפנים, כשראש הגיטרה למעלה:</p>
<ul>
  <li><strong>קווים אנכיים</strong> הם מיתרים: הקו השמאלי הוא ה־E הנמוך והעבה, הקו הימני הוא ה־e הדק והגבוה.</li>
  <li><strong>קווים אופקיים</strong> הם סריגים. הקו העבה למעלה הוא האוכף.</li>
  <li><strong>נקודות</strong> מראות איפה ללחוץ. המספר בנקודה הוא האצבע.</li>
  <li><strong>○</strong> מעל מיתר: מנגנים אותו פתוח. <strong>×</strong>: לא מנגנים את המיתר.</li>
</ul>
{{chord:Em}}
<p>הדיאגרמה למעלה היא <strong>E מינור</strong>: אצבעות 2 ו־3 לוחצות על מיתרי A ו־D בסריג 2, וכל שישה המיתרים מצלצלים. לחצו כדי לשמוע.</p>
<div class="callout note"><strong>טאב מול חמשה:</strong> טאב מצוין לגיטרה וקל ללמוד. כתב תווים רגיל (חמשה) מראה קצב ותווים מדויקים ומתאים לכל כלי. בדרך הזו תלמדו את שניהם.</div>
<div class="callout goal"><strong>הבנתם כשאתם</strong> קוראים את דיאגרמת Em, מצביעים על המיתרים שבהם היא משתמשת, ומנגנים את דוגמת הטאב שלמעלה.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'first-chords', minutes: 12,
  en: { title: 'Your First Chords', summary: 'Em, Am, E, A and D: five shapes that unlock hundreds of songs.',
  body: `
<p>Start with the easiest chords. Click each one to hear what you are aiming for.</p>
<h3>Em and Am</h3>
{{chords:Em,Am}}
<p><strong>Em</strong> needs only two fingers. <strong>Am</strong> is the same shape moved one string down, plus the index finger on the B string.</p>
<h3>E, A and D</h3>
{{chords:E,A,D}}
<p><strong>E</strong> is Em plus one finger. <strong>A</strong> uses three fingers in a row on fret 2 (some players use one finger as a mini-barre). <strong>D</strong> forms a small triangle on the top three strings.</p>
<h3>Making chords clean</h3>
<ul>
  <li><strong>Arch your fingers</strong> so each fingertip presses straight down, not flat.</li>
  <li><strong>Check each string.</strong> Pick the strings one by one: do all ring clearly? Fix the one that buzzes.</li>
  <li><strong>Avoid the muted strings.</strong> A and D chords do not use the 6th string. Start your strum from the right string.</li>
  <li>Press <strong>just behind the fret wire</strong>.</li>
</ul>
<div class="callout tip">Chord progression idea to test with: <code>Em – Am – Em – Am</code>. Give each chord 4 beats (one bar) and count aloud.</div>
<div class="callout goal"><strong>You've got it when</strong> you can place each of the five chords in under 3 seconds and all strings ring without buzz.</div>` },
  he: { title: 'האקורדים הראשונים שלכם', summary: 'Em, Am, E, A ו־D: חמש צורות שפותחות מאות שירים.',
  body: `
<p>מתחילים באקורדים הכי קלים. לחצו על כל אחד כדי לשמוע למה אתם מכוונים.</p>
<h3>Em ו־Am</h3>
{{chords:Em,Am}}
<p>ל־<strong>Em</strong> צריך רק שתי אצבעות. <strong>Am</strong> היא אותה צורה שזזה מיתר אחד למטה, בתוספת האצבע המורה על מיתר B.</p>
<h3>E, A ו־D</h3>
{{chords:E,A,D}}
<p><strong>E</strong> הוא Em בתוספת אצבע אחת. <strong>A</strong> משתמש בשלוש אצבעות ברצף על סריג 2 (יש נגנים שמשתמשים באצבע אחת כבר מיני). <strong>D</strong> יוצר משולש קטן על שלושת המיתרים העליונים.</p>
<h3>איך לגרום לאקורדים להישמע נקי</h3>
<ul>
  <li><strong>קשתו את האצבעות</strong> כך שכל קצה אצבע לוחץ ישר למטה, לא בשכיבה.</li>
  <li><strong>בדקו כל מיתר.</strong> פרטו את המיתרים אחד אחד: האם כולם מצלצלים בבירור? תקנו את זה שמזמזם.</li>
  <li><strong>הימנעו מהמיתרים המושתקים.</strong> באקורדים A ו־D לא משתמשים במיתר השישי. התחילו את הפריטה מהמיתר הנכון.</li>
  <li>לחצו <strong>ממש מאחורי פס הסריג</strong>.</li>
</ul>
<div class="callout tip">רעיון למהלך לתרגול: <code>Em – Am – Em – Am</code>. תנו לכל אקורד 4 פעמות (תיבה אחת) וספרו בקול.</div>
<div class="callout goal"><strong>הבנתם כשאתם</strong> מניחים כל אחד מחמשת האקורדים תוך פחות מ־3 שניות וכל המיתרים מצלצלים בלי זמזום.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'strumming', minutes: 10,
  en: { title: 'Strumming and Keeping Time', summary: 'Down-strokes, up-strokes and the pattern that fits hundreds of songs.',
  body: `
<p>Your strumming hand is the <strong>engine of rhythm</strong>. The golden rule: <strong>keep it moving</strong>, like a pendulum, down on the beats and up in between, even when you do not hit the strings.</p>
<h3>Step 1: Down on every beat</h3>
<p>Use just Em. Play one down-stroke per beat, counting 1 2 3 4, at 60 BPM:</p>
{{strum:D - D - D - D -}}
<h3>Step 2: Down and up</h3>
<p>Add up-strokes on the "&": down-up, down-up, all eight eighth-notes:</p>
{{strum:D U D U D U D U}}
<h3>Step 3: The classic pattern</h3>
<p>Now let some up-strokes "miss" (the hand still moves, but doesn't touch the strings). This pattern fits countless songs:</p>
{{strum:D - D U - U D U}}
<p><strong>D</strong> = down, <strong>U</strong> = up, <strong>·</strong> = hand moves but misses. Count "1 and 2 and 3 and 4 and".</p>
<h3>Tips</h3>
<ul>
  <li>Strum from the <strong>wrist</strong> with a loose forearm movement, not from the elbow.</li>
  <li>Down-strokes tend to be a bit louder and bassier; up-strokes lighter, using only the top 3–4 strings.</li>
  <li>If you lose your place, <strong>never stop the hand</strong>. Keep the motion and rejoin on the next beat 1.</li>
</ul>
{{metronome}}
<div class="callout goal"><strong>You've got it when</strong> you can play the Step 3 pattern on Em for a full minute at 70 BPM without stopping your strumming hand.</div>` },
  he: { title: 'פריטה והחזקת קצב', summary: 'פריטה למטה ולמעלה והדפוס שמתאים למאות שירים.',
  body: `
<p>יד הפריטה היא <strong>מנוע הקצב</strong> שלכם. כלל הזהב: <strong>שמרו אותה בתנועה</strong>, כמו מטוטלת, למטה על הפעמות ולמעלה ביניהן, גם כשלא פוגעים במיתרים.</p>
<h3>שלב 1: למטה על כל פעמה</h3>
<p>השתמשו ב־Em בלבד. פריטה אחת כלפי מטה לכל פעמה, ספרו 1 2 3 4, ב־60 BPM:</p>
{{strum:D - D - D - D -}}
<h3>שלב 2: למטה ולמעלה</h3>
<p>מוסיפים פריטות כלפי מעלה על ה"ו": למטה־למעלה, למטה־למעלה, שמונה שמיניות:</p>
{{strum:D U D U D U D U}}
<h3>שלב 3: הדפוס הקלאסי</h3>
<p>עכשיו נותנים לחלק מהפריטות כלפי מעלה "להחטיא" (היד ממשיכה לנוע אבל לא נוגעת במיתרים). הדפוס הזה מתאים לאינספור שירים:</p>
{{strum:D - D U - U D U}}
<p><strong>D</strong> = למטה, <strong>U</strong> = למעלה, <strong>·</strong> = היד נעה ומחטיאה. ספרו "1 ו 2 ו 3 ו 4 ו".</p>
<h3>טיפים</h3>
<ul>
  <li>פרטו מ<strong>שורש כף היד</strong> בתנועת אמה רפויה, לא מהמרפק.</li>
  <li>פריטות כלפי מטה נוטות להיות חזקות ובסיסיות יותר; כלפי מעלה קלות יותר, ורק על 3–4 המיתרים העליונים.</li>
  <li>אם איבדתם את המקום, <strong>לעולם אל תעצרו את היד</strong>. המשיכו בתנועה והצטרפו בפעמה 1 הבאה.</li>
</ul>
{{metronome}}
<div class="callout goal"><strong>הבנתם כשאתם</strong> מנגנים את דפוס שלב 3 על Em במשך דקה שלמה ב־70 BPM בלי לעצור את יד הפריטה.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'chord-changes', minutes: 12,
  en: { title: 'Changing Chords and Your First Song', summary: 'Add C and G, and learn the secret to smooth chord changes.',
  body: `
<p>Switching chords on time is the hardest skill in the first months. The good news: there are tricks.</p>
<h3>Two more chords: G and C</h3>
{{chords:G,C}}
<p>Take your time with these two; they are wider shapes. For G many players use fingers 2-1-3 (shown) or 3-2-4.</p>
<h3>The secrets of fast changes</h3>
<ol>
  <li><strong>Move all fingers together</strong> in one motion, as a shape, instead of one by one.</li>
  <li><strong>Look for anchors.</strong> If a finger is on the same string and fret in both chords, leave it there. Em → Am keeps nothing, but Am → C keeps the index finger on B string fret 1.</li>
  <li><strong>Lift just enough.</strong> Fingertips should hover close to the strings between chords.</li>
  <li><strong>Look ahead.</strong> Think of the next chord before the bar ends.</li>
  <li><strong>Drill:</strong> in one minute, count how many clean changes you can do from chord A to chord B. Try to beat your score tomorrow.</li>
</ol>
<h3>Your first progression</h3>
<p>This four-chord pattern (G – Em – C – D, which is <strong>I – vi – IV – V</strong> in G) sounds like a thousand songs. One bar per chord, strumming <code>D - D U - U D U</code>:</p>
{{chords:G,Em,C,D}}
<pre class="tab">| G      | Em     | C      | D      |</pre>
<div class="callout tip">It is OK to <strong>pause</strong> during the change at first. Keep the beat steady and let the pause shrink as you improve. A steady rhythm with a missed upstroke beats stopping the strum.</div>
<div class="callout goal"><strong>You've got it when</strong> you can play G – Em – C – D, one bar each, four times through at 60 BPM without stopping.</div>` },
  he: { title: 'החלפת אקורדים והשיר הראשון', summary: 'מוסיפים C ו־G, ולומדים את הסוד להחלפות חלקות.',
  body: `
<p>החלפת אקורדים בזמן היא המיומנות הקשה ביותר בחודשים הראשונים. החדשות הטובות: יש טריקים.</p>
<h3>שני אקורדים נוספים: G ו־C</h3>
{{chords:G,C}}
<p>קחו זמן עם שניהם; הצורות רחבות יותר. ב־G נגנים רבים משתמשים באצבעות 2-1-3 (כפי שמוצג) או 3-2-4.</p>
<h3>סודות להחלפות מהירות</h3>
<ol>
  <li><strong>הזיזו את כל האצבעות יחד</strong> בתנועה אחת, כצורה, ולא אחת אחת.</li>
  <li><strong>חפשו עוגנים.</strong> אם אצבע נמצאת על אותו מיתר ואותו סריג בשני האקורדים, השאירו אותה במקום. במעבר Em ← Am אין עוגן, אבל ב־Am ← C האצבע המורה נשארת על מיתר B סריג 1.</li>
  <li><strong>הרימו רק כמה שצריך.</strong> קצות האצבעות צריכים להימצא קרוב למיתרים בין האקורדים.</li>
  <li><strong>הסתכלו קדימה.</strong> חשבו על האקורד הבא עוד לפני סוף התיבה.</li>
  <li><strong>תרגיל:</strong> במשך דקה, ספרו כמה החלפות נקיות אתם מצליחים בין אקורד A לאקורד B. נסו לשבור את השיא מחר.</li>
</ol>
<h3>המהלך הראשון שלכם</h3>
<p>המהלך הזה בן ארבעה אקורדים (G – Em – C – D, שהוא <strong>I – vi – IV – V</strong> ב־G) נשמע כמו אלף שירים. תיבה לכל אקורד, פריטה <code>D - D U - U D U</code>:</p>
{{chords:G,Em,C,D}}
<pre class="tab">| G      | Em     | C      | D      |</pre>
<div class="callout tip">בהתחלה מותר <strong>לעצור</strong> רגע בזמן ההחלפה. שמרו על פעמה יציבה ותנו להפסקה להצטמצם עם הזמן. קצב יציב עם פריטה כלפי מעלה שהוחטאה עדיף על עצירת הפריטה.</div>
<div class="callout goal"><strong>הבנתם כשאתם</strong> מנגנים G – Em – C – D, תיבה לאקורד, ארבע פעמים ברצף ב־60 BPM בלי לעצור.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'fretboard-notes', minutes: 12,
  en: { title: 'Learning the Notes on the Fretboard', summary: 'Find any natural note on the E and A strings, and how octave shapes work.',
  body: `
<p>Now your theory knowledge meets the guitar. This map shows the natural notes (no sharps or flats) across the first 12 frets. Click to hear them.</p>
{{fretboard:12|natural}}
<h3>Start with two strings</h3>
<p>The 6th (low E) and 5th (A) strings are the most useful because chord roots usually live there. Notice the pattern: the natural notes are 2 frets apart, except for <strong>E–F</strong> and <strong>B–C</strong>, which are 1 fret apart, exactly like the keyboard.</p>
<pre class="tab">Low E string:  E(0) F(1) G(3) A(5) B(7) C(8) D(10) E(12)
A string:      A(0) B(2) C(3) D(5) E(7) F(8) G(10) A(12)</pre>
<h3>Handy tricks</h3>
<ul>
  <li><strong>Fret 12 = the open string again</strong>, one octave higher.</li>
  <li><strong>Fret markers</strong> (dots) at 3, 5, 7, 9 and 12 are your landmarks.</li>
  <li><strong>Octave shape:</strong> a note on the 6th string at fret X is repeated 2 strings higher (4th string) at fret X+2. Example: A is 6th string fret 5 and 4th string fret 7.</li>
  <li><strong>Sharps and flats</strong> are the frets in between. F♯ is fret 2 on the low E string.</li>
</ul>
<h3>How to practice</h3>
<p>Pick a note (say, "C") and find it on the 6th string, then the 5th, as fast as you can. Next day, a new note. Pair it with the note-reading quiz so you connect <em>staff → name → fret</em>.</p>
<div class="callout goal"><strong>You've got it when</strong> you can find any natural note on the low E and A strings within a few seconds.</div>` },
  he: { title: 'לומדים את התווים על הצוואר', summary: 'מוצאים כל תו טבעי על מיתרי E ו־A, ואיך עובדות צורות האוקטבה.',
  body: `
<p>עכשיו הידע התיאורטי שלכם פוגש את הגיטרה. המפה הזו מציגה את התווים הטבעיים (בלי דיאזים ובמולים) לאורך 12 הסריגים הראשונים. לחצו כדי לשמוע.</p>
{{fretboard:12|natural}}
<h3>מתחילים משני מיתרים</h3>
<p>המיתר השישי (E נמוך) והחמישי (A) הכי שימושיים, כי שורשי האקורדים בדרך כלל יושבים שם. שימו לב לדפוס: התווים הטבעיים רחוקים 2 סריגים זה מזה, חוץ מ־<strong>E–F</strong> ו־<strong>B–C</strong> שרחוקים סריג אחד, בדיוק כמו במקלדת.</p>
<pre class="tab">Low E string:  E(0) F(1) G(3) A(5) B(7) C(8) D(10) E(12)
A string:      A(0) B(2) C(3) D(5) E(7) F(8) G(10) A(12)</pre>
<h3>טריקים שימושיים</h3>
<ul>
  <li><strong>סריג 12 = שוב המיתר הפתוח</strong>, אוקטבה אחת למעלה.</li>
  <li><strong>סימני סריג</strong> (נקודות) ב־3, 5, 7, 9 ו־12 הם נקודות הציון שלכם.</li>
  <li><strong>צורת אוקטבה:</strong> תו על המיתר השישי בסריג X חוזר שני מיתרים למעלה (מיתר 4) בסריג X+2. למשל: A הוא מיתר 6 סריג 5 ומיתר 4 סריג 7.</li>
  <li><strong>דיאזים ובמולים</strong> הם הסריגים שביניהם. F♯ הוא סריג 2 על מיתר E הנמוך.</li>
</ul>
<h3>איך מתרגלים</h3>
<p>בחרו תו (נניח "C") ומצאו אותו על המיתר השישי, ואז על החמישי, הכי מהר שאפשר. למחרת, תו חדש. שלבו עם חידון קריאת התווים כדי לחבר <em>חמשה ← שם ← סריג</em>.</p>
<div class="callout goal"><strong>הבנתם כשאתם</strong> מוצאים כל תו טבעי על מיתרי E ו־A הנמוכים תוך כמה שניות.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'power-barre', minutes: 13,
  en: { title: 'Power Chords and Barre Chords', summary: 'Movable shapes: play any chord, anywhere on the neck.',
  body: `
<h3>Power chords: two notes, huge sound</h3>
<p>A <strong>power chord</strong> has only the root and the fifth (written "5"). Without a 3rd it is neither major nor minor, so it works in any context, and sounds strong with distortion. Play only the strings shown:</p>
{{chords:E5,A5,D5,G5}}
<p>The shape with the root on the 6th string is <strong>movable</strong>: the fretted note is the root. Slide it up and down the neck and the chord name follows the root note (use the fretboard lesson to find it).</p>
<p>With the root on the 6th string, the shape is the root plus the notes two frets higher on the next two strings:</p>
<pre class="tab">D|--5--7--
A|--5--7--
E|--3--5--   G5, A5
</pre>
<h3>Barre chords</h3>
<p>A <strong>barre</strong> means pressing all strings with the flat of your index finger. It unlocks every major and minor chord in every key. The first one most players learn is F:</p>
{{chords:F,Bm}}
<h3>Tips for the barre</h3>
<ul>
  <li>Use the <strong>bony side</strong> of the index finger, not the soft pad.</li>
  <li>Thumb behind the neck, roughly opposite the middle finger. Squeeze lightly, do not crush.</li>
  <li>Place it close to the fret wire. Avoid the finger joint lying exactly on a string.</li>
  <li>Expect it to take weeks. It is the biggest hurdle in the early learning curve, and that is normal.</li>
</ul>
<div class="callout tip"><strong>Easier F:</strong> start with <code>Fmaj7</code> (xx3210) or play only the top four strings of F with a partial barre. Both are valid stepping stones.</div>
{{chords:Fmaj7}}
<div class="callout goal"><strong>You've got it when</strong> you can play a power chord on any root on the 6th string, and make F ring at least half-cleanly.</div>` },
  he: { title: 'פאוור קורדס ואקורדי בר', summary: 'צורות ניידות: מנגנים כל אקורד, בכל מקום על הצוואר.',
  body: `
<h3>פאוור קורדס: שני תווים, צליל ענק</h3>
<p>ל<strong>פאוור קורד</strong> יש רק שורש וקווינטה (נכתב "5"). בלי טרצה הוא לא מז׳ור ולא מינור, ולכן הוא עובד בכל הקשר ונשמע חזק עם דיסטורשן. נגנו רק את המיתרים המוצגים:</p>
{{chords:E5,A5,D5,G5}}
<p>הצורה ששורשה על המיתר השישי היא <strong>ניידת</strong>: התו הלחוץ הוא השורש. החליקו אותה למעלה ולמטה על הצוואר ושם האקורד עוקב אחרי תו השורש (השתמשו בשיעור התווים על הצוואר כדי למצוא אותו).</p>
<pre class="tab">D|--5--7--
A|--5--7--
E|--3--5--   G5, A5
</pre>
<h3>אקורדי בר</h3>
<p><strong>בר</strong> פירושו לחיצה על כל המיתרים עם צד האצבע המורה. הוא פותח כל אקורד מז׳ור ומינור בכל סולם. הראשון שרוב הנגנים לומדים הוא F:</p>
{{chords:F,Bm}}
<h3>טיפים לבר</h3>
<ul>
  <li>השתמשו ב<strong>צד הגרמי</strong> של האצבע המורה, לא בכרית הרכה.</li>
  <li>האגודל מאחורי הצוואר, בערך מול האצבע האמצעית. לחצו בעדינות, בלי למחוץ.</li>
  <li>הניחו קרוב לפס הסריג. הימנעו ממצב שבו מפרק האצבע נמצא בדיוק על מיתר.</li>
  <li>צפו שזה ייקח שבועות. זה המכשול הגדול בעקומת הלמידה המוקדמת, וזה נורמלי.</li>
</ul>
<div class="callout tip"><strong>F קל יותר:</strong> התחילו עם <code>Fmaj7</code> (xx3210) או נגנו רק ארבעת המיתרים העליונים של F עם בר חלקי. שניהם שלבי ביניים לגיטימיים.</div>
{{chords:Fmaj7}}
<div class="callout goal"><strong>הבנתם כשאתם</strong> מנגנים פאוור קורד על כל שורש במיתר השישי, וגורמים ל־F לצלצל לפחות חצי נקי.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'songs', minutes: 10,
  en: { title: 'Learning Real Songs', summary: 'How to pick songs, read chord charts, and use a capo.',
  body: `
<p>Songs are the reason you started. Here is how to learn them efficiently.</p>
<h3>Choosing a first song</h3>
<ul>
  <li>Pick a song with <strong>3–4 chords</strong> you already know.</li>
  <li>Search for "easy [song name] chords", or "beginner chords" for your favourite artist.</li>
  <li>Slower songs are easier. Do not start with a fast rock tune.</li>
</ul>
<h3>Step by step</h3>
<ol>
  <li><strong>Listen first.</strong> Know how it should sound. Tap the beat.</li>
  <li><strong>Learn the chords</strong> in the order they appear. Write them as Roman numerals if you can, to see the pattern.</li>
  <li><strong>Practice changes</strong> between the trickiest pair of chords, slowly.</li>
  <li><strong>Find the strum pattern.</strong> Start with simple downstrokes and add up-strokes.</li>
  <li><strong>Play along</strong> with the recording at reduced speed (many video players can slow audio down).</li>
</ol>
<h3>Reading a chord chart</h3>
<pre class="tab">Verse:   | G     | D     | Em    | C     |
Chorus:  | C     | G     | D     | G     |</pre>
<p>Each box is one bar. Many songs are just 4 or 8 bars repeating.</p>
<h3>The same progression everywhere</h3>
<p>Once you know the pattern I – V – vi – IV, you can play it in different keys:</p>
{{chords:C,G,Am,F}}
{{chords:G,D,Em,C}}
{{chords:D,A,Bm,G}}
<h3>The capo</h3>
<p>A <strong>capo</strong> is a clamp that presses all strings at one fret, raising the pitch. Put it on fret 2 and play "G" shapes, and you will hear A. It lets you match a singer's range without learning new shapes.</p>
<div class="callout goal"><strong>You've got it when</strong> you can play one full song, start to finish, along with the recording.</div>` },
  he: { title: 'לומדים שירים אמיתיים', summary: 'איך בוחרים שירים, קוראים טבלת אקורדים ומשתמשים בקאפו.',
  body: `
<p>שירים הם הסיבה שהתחלתם. כך לומדים אותם ביעילות.</p>
<h3>בחירת שיר ראשון</h3>
<ul>
  <li>בחרו שיר עם <strong>3–4 אקורדים</strong> שאתם כבר מכירים.</li>
  <li>חפשו "easy [שם השיר] chords" או "beginner chords" של האמן האהוב עליכם.</li>
  <li>שירים איטיים קלים יותר. אל תתחילו משיר רוק מהיר.</li>
</ul>
<h3>צעד אחר צעד</h3>
<ol>
  <li><strong>הקשיבו קודם.</strong> דעו איך זה אמור להישמע. הקישו את הפעמה.</li>
  <li><strong>למדו את האקורדים</strong> לפי סדר הופעתם. רשמו אותם כספרות רומיות אם אפשר, כדי לראות את הדפוס.</li>
  <li><strong>תרגלו החלפות</strong> בין זוג האקורדים הקשה ביותר, לאט.</li>
  <li><strong>מצאו את דפוס הפריטה.</strong> התחילו בפריטות פשוטות כלפי מטה והוסיפו פריטות כלפי מעלה.</li>
  <li><strong>נגנו יחד</strong> עם ההקלטה במהירות מופחתת (בנגני וידאו רבים אפשר להאט שמע).</li>
</ol>
<h3>קריאת טבלת אקורדים</h3>
<pre class="tab">Verse:   | G     | D     | Em    | C     |
Chorus:  | C     | G     | D     | G     |</pre>
<p>כל תא הוא תיבה אחת. שירים רבים הם בסך הכול 4 או 8 תיבות שחוזרות.</p>
<h3>אותו מהלך בכל מקום</h3>
<p>אחרי שמכירים את הדפוס I – V – vi – IV אפשר לנגן אותו בסולמות שונים:</p>
{{chords:C,G,Am,F}}
{{chords:G,D,Em,C}}
{{chords:D,A,Bm,G}}
<h3>הקאפו</h3>
<p><strong>קאפו</strong> הוא מלחציים שלוחץ את כל המיתרים בסריג אחד ומעלה את הצליל. שימו אותו על סריג 2 ונגנו צורות "G", ותשמעו A. הוא מאפשר להתאים לטווח הקול של זמר בלי ללמוד צורות חדשות.</p>
<div class="callout goal"><strong>הבנתם כשאתם</strong> מנגנים שיר שלם, מההתחלה ועד הסוף, יחד עם ההקלטה.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'pentatonic', minutes: 12,
  en: { title: 'The Pentatonic Box', summary: 'Your first lead-guitar scale, in the position every guitarist learns first.',
  body: `
<p>You met the <strong>minor pentatonic</strong> in the theory lessons: A C D E G. Here is its best-known position, called <strong>Box 1</strong>, at the 5th fret:</p>
{{fretboard:12|hl:A,C,D,E,G|5-8}}
<pre class="tab">e|--5--8--
B|--5--8--
G|--5--7--
D|--5--7--
A|--5--7--
E|--5--8--</pre>
<p>Play it slowly from the low E string up: <strong>5 8, 5 7, 5 7, 5 7, 5 8, 5 8</strong>, then back down. Use finger 1 for fret 5, finger 4 for fret 8 and finger 3 for fret 7 (or finger 2 on a tidier hand).</p>
<h3>Why this works</h3>
<ul>
  <li>The orange dots are <strong>A</strong>, the root. When you end phrases on A, the solo feels "resolved".</li>
  <li>Move the whole pattern up or down to change key. Root on the low E string fret 3 = G minor pentatonic; fret 7 = B minor pentatonic.</li>
  <li>The same notes work with <strong>C major</strong> chords (relative major) in a major-ish feel.</li>
</ul>
<h3>The blue note</h3>
<p>Add one extra note, the <strong>♭5</strong> (A string, fret 6), as a passing note between D and E, and you get the <strong>blues scale</strong>, the sound of countless blues solos.</p>
<h3>Practice plan</h3>
<ol>
  <li>Up and down the box with the metronome at 60 BPM, eighth notes.</li>
  <li>Play two notes per string, then three.</li>
  <li>Pick a favourite note and always return to it.</li>
</ol>
<div class="callout goal"><strong>You've got it when</strong> you can play Box 1 at 80 BPM, up and down, with clean, evenly timed notes.</div>` },
  he: { title: 'תבנית הפנטטוניקה', summary: 'סולם הלידים הראשון שלכם, במיקום שכל גיטריסט לומד ראשון.',
  body: `
<p>הכרתם את ה<strong>פנטטוני המינורי</strong> בשיעורי התיאוריה: A C D E G. הנה המיקום הכי מוכר שלו, ה<strong>תבנית הראשונה (Box 1)</strong>, בסריג 5:</p>
{{fretboard:12|hl:A,C,D,E,G|5-8}}
<pre class="tab">e|--5--8--
B|--5--8--
G|--5--7--
D|--5--7--
A|--5--7--
E|--5--8--</pre>
<p>נגנו לאט ממיתר E הנמוך כלפי מעלה: <strong>5 8, 5 7, 5 7, 5 7, 5 8, 5 8</strong>, ואז חזרה למטה. אצבע 1 לסריג 5, אצבע 4 לסריג 8, ואצבע 3 לסריג 7 (או אצבע 2 ביד מסודרת יותר).</p>
<h3>למה זה עובד</h3>
<ul>
  <li>הנקודות הכתומות הן <strong>A</strong>, השורש. כשמסיימים משפטים על A, הסולו מרגיש "פתור".</li>
  <li>מזיזים את כל התבנית למעלה או למטה כדי להחליף סולם. שורש על מיתר E הנמוך בסריג 3 = G מינור פנטטוני; סריג 7 = B מינור פנטטוני.</li>
  <li>אותם תווים עובדים גם עם אקורדי <strong>C מז׳ור</strong> (המז׳ור היחסי) בתחושה יותר מז׳ורית.</li>
</ul>
<h3>תו הבלוז</h3>
<p>הוסיפו תו אחד, ה־<strong>♭5</strong> (מיתר A, סריג 6), כתו מעבר בין D ל־E, ותקבלו את <strong>סולם הבלוז</strong>, הצליל של אינספור סולואי בלוז.</p>
<h3>תוכנית תרגול</h3>
<ol>
  <li>למעלה ולמטה בתבנית עם מטרונום ב־60 BPM, שמיניות.</li>
  <li>נגנו שני תווים לכל מיתר, אחר כך שלושה.</li>
  <li>בחרו תו אהוב וחזרו אליו תמיד.</li>
</ol>
<div class="callout goal"><strong>הבנתם כשאתם</strong> מנגנים את תבנית 1 ב־80 BPM, למעלה ולמטה, עם תווים נקיים ובתזמון אחיד.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'techniques', minutes: 10,
  en: { title: 'Techniques That Add Expression', summary: 'Hammer-ons, pull-offs, slides, bends, vibrato and palm muting.',
  body: `
<p>These techniques make a guitar "sing". Practice each one in the pentatonic box.</p>
<table>
<tr><th>Technique</th><th>Tab symbol</th><th>How</th></tr>
<tr><td><strong>Hammer-on</strong></td><td><code>5h7</code></td><td>Pick fret 5, then bring another finger down hard on fret 7 without picking again.</td></tr>
<tr><td><strong>Pull-off</strong></td><td><code>7p5</code></td><td>Pick fret 7, then pull the finger off sideways so the lower note sounds.</td></tr>
<tr><td><strong>Slide</strong></td><td><code>5/7</code> <code>7\\5</code></td><td>Keep the pressure and glide to the new fret.</td></tr>
<tr><td><strong>Bend</strong></td><td><code>7b9</code></td><td>Push the string upward to raise the pitch (a full-step bend: 2 frets).</td></tr>
<tr><td><strong>Vibrato</strong></td><td><code>7~</code></td><td>Shake the string slightly while holding the note.</td></tr>
<tr><td><strong>Palm mute</strong></td><td><code>P.M.</code></td><td>Rest the edge of your strumming palm lightly on the strings near the bridge for a chunky muted sound.</td></tr>
</table>
<h3>Example lick</h3>
<pre class="tab">e|-----------------------8b10--8--5-----|
B|--------5h8--8p5-------------------8--|
G|--5h7---------------------------------|</pre>
<h3>Tips</h3>
<ul>
  <li>For <strong>bends</strong>, use several fingers behind the bending finger to help push (e.g., ring finger bends with middle and index behind it).</li>
  <li>Check your pitch: bend slowly and compare with the fret you are aiming at.</li>
  <li>Learn <strong>one technique per week</strong>. Do not rush them all.</li>
</ul>
<div class="callout goal"><strong>You've got it when</strong> you can play a hammer-on, pull-off and slide with an even volume to the picked note.</div>` },
  he: { title: 'טכניקות שמוסיפות הבעה', summary: 'האמר־און, פול־אוף, גלישה, בנד, ויברטו ופאלם מיוט.',
  body: `
<p>הטכניקות האלה גורמות לגיטרה "לשיר". תרגלו כל אחת מהן בתבנית הפנטטונית.</p>
<table>
<tr><th>טכניקה</th><th>סימן בטאב</th><th>איך</th></tr>
<tr><td><strong>האמר־און</strong></td><td dir="ltr"><code>5h7</code></td><td>מפרטים סריג 5, ואז מורידים אצבע נוספת בחוזקה על סריג 7 בלי לפרוט שוב.</td></tr>
<tr><td><strong>פול־אוף</strong></td><td dir="ltr"><code>7p5</code></td><td>מפרטים סריג 7, ואז מושכים את האצבע הצידה כך שהתו הנמוך יצלצל.</td></tr>
<tr><td><strong>גלישה (Slide)</strong></td><td dir="ltr"><code>5/7</code> <code>7\\5</code></td><td>שומרים על הלחץ וגולשים לסריג החדש.</td></tr>
<tr><td><strong>בנד</strong></td><td dir="ltr"><code>7b9</code></td><td>דוחפים את המיתר כלפי מעלה כדי להעלות את הגובה (בנד של טון שלם: 2 סריגים).</td></tr>
<tr><td><strong>ויברטו</strong></td><td dir="ltr"><code>7~</code></td><td>מנדנדים מעט את המיתר בזמן שמחזיקים את התו.</td></tr>
<tr><td><strong>פאלם מיוט</strong></td><td dir="ltr"><code>P.M.</code></td><td>מניחים בעדינות את קצה כף היד המפרטת על המיתרים ליד הגשר לצליל מוחנק ומלא גוף.</td></tr>
</table>
<h3>ליק לדוגמה</h3>
<pre class="tab">e|-----------------------8b10--8--5-----|
B|--------5h8--8p5-------------------8--|
G|--5h7---------------------------------|</pre>
<h3>טיפים</h3>
<ul>
  <li>בשביל <strong>בנדים</strong> השתמשו בכמה אצבעות מאחורי האצבע שמכופפת כדי לעזור בדחיפה (למשל הקמיצה מכופפת, והאמצעית והמורה מאחוריה).</li>
  <li>בדקו גובה: כופפו לאט והשוו לסריג שאליו אתם מכוונים.</li>
  <li>למדו <strong>טכניקה אחת בשבוע</strong>. אל תמהרו עם כולן.</li>
</ul>
<div class="callout goal"><strong>הבנתם כשאתם</strong> מנגנים האמר־און, פול־אוף וגלישה עם עוצמה אחידה ביחס לתו שנפרט.</div>` }
},

/* ------------------------------------------------------------------ */
{ id: 'improvise-next', minutes: 10,
  en: { title: 'Your First Improvisation and Where to Go Next', summary: 'Solo over a backing groove, then choose your next adventure.',
  body: `
<p>Improvising is simply making up a melody on the spot, using notes that fit. You already have the tools: the A minor pentatonic scale and a few chords.</p>
<h3>Step 1: A backing groove</h3>
<p>Play (or find a backing track in A minor, or A blues) with these chords, a bar each, looping:</p>
{{chords:Am,G,F,E}}
<h3>Step 2: Solo ideas</h3>
<ul>
  <li><strong>Talk in sentences.</strong> Play a short phrase, rest, answer it with another. Silence is powerful.</li>
  <li><strong>Repeat a motif.</strong> Play a 3-note idea, then play it again, then change the last note.</li>
  <li><strong>Land on the root (A)</strong> to end phrases.</li>
  <li><strong>Use the techniques:</strong> a bend, a slide or a bit of vibrato on the held note.</li>
  <li><strong>Call and response</strong> with the backing track, or with a friend.</li>
</ul>
{{scalefinder}}
<h3>🎉 You reached 100%</h3>
<p>You now know the musical alphabet, how to read the staff and rhythm, chords, scales and progressions, and you can strum, change chords, play power chords, and solo. That is a real foundation. Here is where to go next:</p>
<ul>
  <li><strong>More chords:</strong> 7ths, sus, add9, minor 7ths, barre shapes on the A string.</li>
  <li><strong>The CAGED system</strong> and more scale positions across the whole neck.</li>
  <li><strong>Fingerstyle:</strong> picking with your fingers for folk, classical or pop accompaniments.</li>
  <li><strong>Ear training:</strong> learn songs by listening.</li>
  <li><strong>Play with others:</strong> a jam session, a band, an open mic. The fastest way to improve.</li>
  <li><strong>Find a teacher</strong> to give feedback on technique, even for a few lessons.</li>
</ul>
<div class="callout goal"><strong>Final goal:</strong> play a full solo over a 12-bar blues or the Am – G – F – E loop using only the minor pentatonic scale. Congratulations!</div>` },
  he: { title: 'האלתור הראשון שלכם ולאן ממשיכים', summary: 'מנגנים סולו מעל גרוב, ובוחרים את ההרפתקה הבאה.',
  body: `
<p>אלתור הוא פשוט המצאת מלודיה במקום, עם תווים שמתאימים. כבר יש לכם את הכלים: הסולם הפנטטוני של A מינור וכמה אקורדים.</p>
<h3>שלב 1: גרוב ליווי</h3>
<p>נגנו (או מצאו רצועת ליווי ב־A מינור, או A בלוז) עם האקורדים האלה, תיבה לכל אחד, בלולאה:</p>
{{chords:Am,G,F,E}}
<h3>שלב 2: רעיונות לסולו</h3>
<ul>
  <li><strong>דברו במשפטים.</strong> נגנו משפט קצר, הניחו הפסקה, ענו עליו במשפט אחר. שקט הוא עוצמתי.</li>
  <li><strong>חזרו על מוטיב.</strong> נגנו רעיון של 3 תווים, נגנו אותו שוב, ואז שנו את התו האחרון.</li>
  <li><strong>נחתו על השורש (A)</strong> כדי לסיים משפטים.</li>
  <li><strong>השתמשו בטכניקות:</strong> בנד, גלישה או מעט ויברטו על התו הארוך.</li>
  <li><strong>קול ותגובה</strong> עם רצועת הליווי, או עם חבר.</li>
</ul>
{{scalefinder}}
<h3>🎉 הגעתם ל־100%</h3>
<p>אתם מכירים עכשיו את האלפבית המוזיקלי, יודעים לקרוא חמשה וקצב, אקורדים, סולמות ומהלכים, ואתם יכולים לפרוט, להחליף אקורדים, לנגן פאוור קורדס ולנגן סולו. זו תשתית אמיתית. הנה לאן אפשר להמשיך:</p>
<ul>
  <li><strong>עוד אקורדים:</strong> ספטימות, sus, add9, מינור 7, צורות בר על מיתר A.</li>
  <li><strong>שיטת CAGED</strong> ועוד מיקומי סולם לאורך כל הצוואר.</li>
  <li><strong>פינגרסטייל:</strong> פריטה באצבעות לליווי פולק, קלאסי או פופ.</li>
  <li><strong>אימון אוזן:</strong> לומדים שירים מהאזנה.</li>
  <li><strong>נגנו עם אחרים:</strong> ג'ם, להקה, במה פתוחה. הדרך המהירה ביותר להשתפר.</li>
  <li><strong>מצאו מורה</strong> שייתן משוב על הטכניקה, אפילו לכמה שיעורים.</li>
</ul>
<div class="callout goal"><strong>המטרה הסופית:</strong> לנגן סולו מלא מעל בלוז 12 תיבות או מעל הלולאה Am – G – F – E בעזרת הסולם הפנטטוני המינורי בלבד. כל הכבוד!</div>` }
}

  ]
});
