/*
  INSTRUMENT REGISTRY
  -------------------
  Each instrument has a roadmap made of stages. Each stage lists steps as "courseId/lessonId".
  A roadmap may freely mix generic lessons (theory/...) with instrument lessons (guitar/...).
  The percentage shown to the learner is computed automatically from the number of steps.

  To add piano or drums later:
    1. create js/content/piano.js that calls MF.registerCourse({ id:'piano', ... lessons:[...] })
    2. add <script src="js/content/piano.js"> in index.html
    3. change the placeholder below to available:true and give it `stages`.
*/
MF.registerInstrument({
  id: 'guitar',
  icon: '🎸',
  available: true,
  title: { en: 'Guitar', he: 'גיטרה' },
  tagline: { en: 'Acoustic, electric or classical — from your first note to playing real songs and soloing.',
             he: 'אקוסטית, חשמלית או קלאסית – מהתו הראשון ועד נגינת שירים אמיתיים וסולואים.' },
  stages: [
    { id: 's1',
      title: { en: 'First touch', he: 'המפגש הראשון' },
      desc: { en: 'Meet your guitar, tune it, and build healthy habits before anything else.',
              he: 'מכירים את הגיטרה, מכוונים אותה ובונים הרגלים בריאים לפני כל דבר אחר.' },
      steps: ['guitar/meet-guitar', 'theory/how-music-works', 'guitar/tuning-posture', 'guitar/practice'] },
    { id: 's2',
      title: { en: 'Notes, tab & rhythm', he: 'תווים, טאבים וקצב' },
      desc: { en: 'Play your first notes while learning the musical alphabet, reading the staff and counting beats.',
              he: 'מנגנים את התווים הראשונים, ותוך כדי לומדים את האלפבית המוזיקלי, קריאת חמשה וספירת קצב.' },
      steps: ['theory/notes', 'guitar/first-notes', 'guitar/tab-diagrams', 'theory/staff', 'theory/rhythm', 'theory/time-signatures'] },
    { id: 's3',
      title: { en: 'Chords & strumming', he: 'אקורדים ופריטה' },
      desc: { en: 'Your first chords, a strumming hand that keeps time, and clean chord changes.',
              he: 'האקורדים הראשונים, יד פריטה שמחזיקה קצב, והחלפות אקורדים נקיות.' },
      steps: ['guitar/first-chords', 'guitar/strumming', 'guitar/chord-changes'] },
    { id: 's4',
      title: { en: 'Theory that unlocks the fretboard', he: 'התיאוריה שפותחת את הצוואר' },
      desc: { en: 'Scales, intervals, keys and chords — and how they map onto the guitar neck.',
              he: 'סולמות, מרווחים, סולמות-בית ואקורדים – ואיך כל זה מתיישב על צוואר הגיטרה.' },
      steps: ['theory/major-scale', 'guitar/fretboard-notes', 'theory/intervals', 'theory/keys', 'theory/chords'] },
    { id: 's5',
      title: { en: 'Level up your playing', he: 'עולים רמה' },
      desc: { en: 'Power chords, barre chords, chord progressions and learning real songs.',
              he: 'פאוור קורדס, אקורדי בר, מהלכי אקורדים ולימוד שירים אמיתיים.' },
      steps: ['guitar/power-barre', 'theory/progressions', 'guitar/songs'] },
    { id: 's6',
      title: { en: 'Lead playing & beyond', he: 'נגינת לידים והלאה' },
      desc: { en: 'Minor scales, the pentatonic box, expressive techniques and your first improvisation.',
              he: 'סולמות מינוריים, תבנית הפנטטוניקה, טכניקות הבעה והאלתור הראשון שלכם.' },
      steps: ['theory/minor', 'guitar/pentatonic', 'guitar/techniques', 'guitar/improvise-next'] }
  ]
});

// Placeholders: shown as "coming soon" on the home page.
MF.registerInstrument({ id: 'piano', icon: '🎹', available: false,
  title: { en: 'Piano', he: 'פסנתר' },
  tagline: { en: 'Keys, hands together, reading both clefs.', he: 'קלידים, שתי ידיים יחד וקריאת שני המפתחות.' } });
MF.registerInstrument({ id: 'drums', icon: '🥁', available: false,
  title: { en: 'Drums', he: 'תופים' },
  tagline: { en: 'Groove, rudiments and keeping the band together.', he: 'גרוב, רודימנטס והחזקת הלהקה יחד.' } });
