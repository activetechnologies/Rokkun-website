/** Words the phone layouts of the MOVE pages share (src/components/phone). Each page's own words stay in its content file. */
export const phoneWords = {
  move: 'Rokkun MOVE™',
  next: 'Next:',
  backTo: 'Back to',
  close: 'Close',
  chapters: 'Chapters',
  onThisPage: 'On this page',
  here: 'You’re here',
  whitePaper: 'White paper',
  getInTouch: 'Get in touch',
  onicx: 'Rokkun ONICX™',
  seeLayers: 'See all the layers',
  onicxNote: 'One request runs bottom to top through the layers that are built',
  stages: [
    { letter: 'M', name: 'Measure', route: 'ai-strategy' },
    { letter: 'O', name: 'Organise', route: 'data-and-systems' },
    { letter: 'V', name: 'Validate', route: 'put-ai-to-work' },
    { letter: 'E', name: 'Evolve', route: 'run-and-scale' },
  ],
} as const;
