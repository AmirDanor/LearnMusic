/* Global namespace + registries. Content files plug into this. */
window.MF = {
  courses: {},      // id -> course  (a set of lessons)
  instruments: [],  // list of instruments (each has a roadmap)
  widgets: {},      // interactive widgets usable in lessons as {{name:args}}
  cleanups: [],     // functions run on every page change (e.g. stop metronome)
  registerCourse(course) { this.courses[course.id] = course; },
  registerInstrument(inst) { this.instruments.push(inst); }
};
