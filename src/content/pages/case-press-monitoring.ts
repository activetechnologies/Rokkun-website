/** Case study for enterprises: camera AI on moulding presses. Sources: the client's own defect rates and Rokkun's white papers. The client is not named. */
import type { PageContent } from '@/content/types';

export const content = {
  meta: {
    title: 'Case study: defective parts from 15% to 11% | Rokkun',
    description: 'How a components manufacturer cut defective parts from 15% to 11% within six months, with cameras that show staff which press to clean.',
  },
  sections: {
    top: {
      eyebrow: 'Case study · Manufacturing',
      line1: 'Defective parts,',
      line2: 'from 15% to 11%.',
      lead: 'Cameras now show staff at a components manufacturer which press to clean, before it spoils parts.',
      button: 'Discuss your project',
    },
    facts: {
      client: 'Client',
      n1: 'Industry', t1: 'Manufacturing, components',
      n2: 'Region', t2: 'Asia',
      n3: 'Company', t3: 'Enterprise',
      n4: 'What we built', t4: 'Camera AI on moulding presses',
      n5: 'Time to result', t5: 'Within six months',
    },
    result: {
      eyebrow: 'The result',
      title: 'Four more good parts in every hundred.',
      lead: 'Each square is one part. The yellow ones are defective.',
      before: 'Before', after: 'After six months',
      good: 'good parts in every 100', bad: 'defective',
      f1: '118 to 112', t1: 'parts made for every 100 good ones',
      f2: 'About 4.5%', t2: 'less production cost on each good part, if defective parts are scrapped and before the cost of the system',
      note: 'The defect rates are measured. The other figures are worked out from them.',
      graphic: 'One hundred parts. Before, 15 were defective. After six months, 11 were.',
    },
    how: {
      eyebrow: 'How it works',
      title: 'From a camera to a clean press.',
      lead: 'Choose a step to see what the system does.',
      n1: 'It looks at the cutter', t1: 'A camera watches each press while it runs. The presses themselves stay as they were.',
      n2: 'It scores five zones', t2: 'Each zone gets its own score, so staff know where the debris is.',
      n3: 'It tells staff', t3: 'Every press shows as clean, needs cleaning or not checked. The team cleans the right one.',
      n4: 'Staff stop and clean', t4: 'A person stops the press, cleans it and starts it again.',
      screen: 'Press line', sample: 'Sample screen', debris: 'Debris, zone 4', stop: 'Press 07 stopped', stopText: 'Staff are cleaning it. A person restarts it.', scan: 'Checking press 07',
      zone: 'Zone', press: 'Press', clean: 'Clean', dirty: 'Needs cleaning', unseen: 'Not checked',
      graphic: 'Illustration of the monitoring screen: a camera view of a moulding press, a list of presses and a score for each of five zones.',
    },
    control: {
      eyebrow: 'Who decides',
      title: 'The system tells. People decide.',
      lead: 'Every action has one owner, so the plant stays in control.',
      hAction: 'Action', hOwner: 'Decided by', hHow: 'How it works',
      a1: 'Is there debris?', o1: 'The camera system', h1: 'It scores five zones and shows staff the result.',
      a2: 'Stop the press', o2: 'A person', h2: 'Staff stop the press that the screen names.',
      a3: 'Clean and restart', o3: 'A person', h3: 'The system has no control over the press.',
      say: 'When the camera’s view is poor, the screen says “not checked”.',
      sayText: 'It never calls a press clean because it saw nothing.',
    },
    rollout: {
      eyebrow: 'The rollout',
      title: 'New eyes on the line. The same presses.',
      lead: 'The system informs people. It is in use today, and we still work on it.',
      n1: 'A screen people act on', t1: 'It went live as a screen. Staff read it and clean the press it names.',
      n2: 'No change to the press', t2: 'The cameras only watch, so the machines work as they did before.',
      n3: 'The same number throughout', t3: 'The defect rate was measured on the line before and after.',
      note: 'Other things may also have changed on the line in those six months, so we don’t credit every point to the cameras.',
    },
    end: {
      ask: 'Would you like to know who they are?',
      askText: 'Send a request. We tell you what we can share by email.',
      next: 'Next case study',
      all: 'All case studies',
      read: 'Read the story',
    },
    contact: {
      eyebrow: 'Your next step',
      title: 'Which number on your line should change?',
      text: 'Tell us what you measure today. We will tell you if a camera, a model or a simpler fix is the right start.',
      button: 'Discuss your project',
    },
  },
} satisfies PageContent;

export const tech = {
  eyebrow: 'Technologies',
  title: 'What it is built with.',
  layers: [
    { name: 'See', text: 'Watches the cutter', is: ['Industrial cameras', 'Computer vision', 'YOLO', 'OpenCV'] },
    { name: 'Decide', text: 'Scores each zone', is: ['Five-zone scoring', 'View-quality check', 'PyTorch', 'Python'] },
    { name: 'Show', text: 'Tells staff which press to clean', is: ['Live dashboard'] },
  ],
};
