/** The four steps of Rokkun MOVE™ as every stage page shows them (src/components/shared/MoveSection.tsx, `MoveCard` in src/components/phone/kit.tsx). A page adds its own headline and lead line. */
export const moveSteps = [
  { name: 'Measure', route: 'ai-strategy', when: 'The first step', text: 'Find where AI pays back, and agree the number it has to move.', link: 'Start with AI strategy' },
  { name: 'Organise', route: 'data-and-systems', when: 'Once the investment is approved', text: 'Get the data and systems behind that use case ready.', link: 'Prepare your data' },
  { name: 'Validate', route: 'put-ai-to-work', when: 'Once your data is ready', text: 'Put AI into live work and prove it against your baseline.', link: 'Put AI to work' },
  { name: 'Evolve', route: 'run-and-scale', when: 'Once the return is proven', text: 'Roll it out team by team, then start the next use case.', link: 'Run and scale' },
] as const;

export const moveWords = { eyebrow: 'Where this fits', here: 'You are here' } as const;

/** One page's place in the journey: `here` counts from 0, `link` leads down the page. */
export type MovePlace = { here: number; title: string; lead: string; link: { label: string; to: string } };

export const stepsFor = ({ here, link }: MovePlace) =>
  moveSteps.map((s, i) => (i === here ? { ...s, when: moveWords.here, link: link.label, to: link.to } : { ...s, to: null }));
