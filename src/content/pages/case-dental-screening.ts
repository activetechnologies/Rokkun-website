/** Case study for startups: a dental screening product, from raw images to launch. Source: Rokkun's healthcare use-case brief (Dec 2026). The client is not named. */
import type { PageContent } from '@/content/types';

export const content = {
  meta: {
    title: 'Case study: from phone photo to dental check | Rokkun',
    description: 'How we took a dental care startup from raw images to a launched AI product: 125,000 labelled images, a screening model and the platform clinics use.',
  },
  sections: {
    top: {
      eyebrow: 'Case study · Health startup',
      line1: 'From a phone photo',
      line2: 'to a dental check.',
      lead: 'A dental care startup had the idea and no usable data. We built the data, the model and the product.',
      button: 'Discuss your product',
    },
    facts: {
      client: 'Client',
      n1: 'Industry', t1: 'Healthcare, dental',
      n2: 'Region', t2: 'Asia Pacific',
      n3: 'Company', t3: 'Startup',
      n4: 'What we built', t4: 'Data, AI model and clinic platform',
      n5: 'Rules it meets', t5: 'HIPAA and medical device rules',
    },
    product: {
      eyebrow: 'The product',
      title: 'Three steps for the patient. No appointment needed.',
      n1: 'Take a photo', t1: 'The patient photographs their teeth on a phone, before any visit.',
      n2: 'The model checks it', t2: 'It looks for tooth decay, gum disease, plaque and wear, and says how sure it is.',
      n3: 'The dentist gets a rating', t3: 'A clear oral health rating arrives with the photo. The dentist decides what happens next.',
      camera: 'Hold still', checking: 'Checking 4 signs', sign: 'Look here', report: 'Oral health rating', score: 'Fair',
      s1: 'Tooth decay', s2: 'Gum disease', s3: 'Plaque', s4: 'Tooth wear', low: 'Low', look: 'Look closer',
      footer: 'A screening aid. Your dentist decides.', sample: 'Sample screen',
      graphic: 'Illustration of the app on a phone: a photo of teeth, the areas the model checks, and the rating the dentist receives.',
    },
    numbers: {
      f1: '125,000', t1: 'images labelled by practising dentists',
      f2: '95%+', t2: 'detection accuracy for key conditions, in our validation tests',
      f3: '1 team', t3: 'for the data, the model and the platform',
    },
    build: {
      eyebrow: 'The build',
      title: 'Each layer made the next one possible.',
      lead: 'No credible set of dental images could be bought, so the work began there.',
      n1: 'First 50,000 images', t1: 'Dentists label them to one shared guideline.',
      n2: '75,000 more', t2: 'We widen the set where the model needs more examples.',
      n3: 'The model', t3: 'An existing vision model, tuned on the dentists’ labels.',
      n4: 'The check', t4: 'Photo in, rating out, with a confidence score.',
      n5: 'The platform', t5: 'What clinics use to run virtual care.',
      l1: 'Images', l2: 'More images', l3: 'Model', l4: 'Check', l5: 'Platform',
      graphic: 'Five columns. Each one adds a layer to the one before: images, more images, model, check and platform.',
    },
    calls: {
      eyebrow: 'The decisions',
      title: 'Three calls that got it to market.',
      we: 'What we chose', not: 'The other option', why: 'What it gave the startup',
      a1: 'Tune an existing model', b1: 'Train one from scratch', c1: 'A shorter route to launch.',
      a2: 'Have dentists label every image', b2: 'Use general labellers', c2: 'Labels that a clinic can trust.',
      a3: 'Launch as a screening aid', b3: 'Promise a diagnosis', c3: 'A clear role for the AI, and the dentist in charge.',
    },
    live: {
      eyebrow: 'What it runs today',
      title: 'More than a model. A product clinics use.',
      lead: 'It launched, grew, and is now used by dental and orthodontic practices. We still work on it.',
      a: 'For patients', a1: 'Photos and forms before the visit', a2: 'Video consultations', a3: 'Chat with the dentist',
      b: 'For dentists', b1: 'Records and treatment history', b2: 'Screening reports that are easy to read', b3: 'Treatment followed between visits',
      c: 'For the clinic', c1: 'New enquiries on one dashboard', c2: 'Reminders by text and email', c3: 'Practice reports for the owner',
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
      title: 'What does your first release need to prove?',
      text: 'Show us what you have: an idea, a dataset or half a product. We will tell you what to build first.',
      button: 'Discuss your product',
    },
  },
} satisfies PageContent;

export const tech = {
  eyebrow: 'Technologies',
  title: 'What it is built with.',
  layers: [
    { name: 'Data', text: 'Images the model learns from', is: ['Image labelling', 'Dentist review', 'CVAT'] },
    { name: 'Model', text: 'Finds signs and rates them', is: ['Computer vision', 'Fine-tuning', 'Confidence scoring', 'PyTorch', 'Python'] },
    { name: 'Product', text: 'What patients and clinics use', is: ['Phone camera capture', 'Web platform', 'Video calls', 'Live chat', 'Text and email', 'React'] },
    { name: 'Protection', text: 'Keeps health data safe', is: ['HIPAA', 'AWS'] },
  ],
};
