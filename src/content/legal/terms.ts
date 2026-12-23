/**
 * Terms and conditions for using the website: all words. Client work has its own signed agreement.
 * Draft until a lawyer approves it (facts.legalText in company.ts). Update `updated` with every change.
 */
import { company } from '@/content/site/company';
import type { LegalDoc } from './types';

export const terms: LegalDoc = {
  meta: {
    title: 'Terms and conditions | Rokkun',
    description: 'The terms for using the Rokkun website: enquiries, job applications, AI features, ownership of content, our responsibility to you and governing law.',
  },
  title: 'Terms and conditions',
  lead: 'The terms for using this website. Work we do for clients has its own signed agreement.',
  updated: '2026-12-23',
  short: [
    'You can read, share and link to this website freely.',
    'The information here is general. Please talk to us before you rely on it for a decision.',
    'Sending an enquiry does not commit you or us to anything.',
    'Indian law applies, and you keep any consumer rights you have where you live.',
  ],
  sections: [
    {
      id: 'about', title: 'About these terms', blocks: [
        `This website is run by ${company.legalName} (“Rokkun”, “we”, “us”). By using it, you agree to these terms. If you do not agree with them, please do not use the website.`,
        { offices: true },
        'Our [Privacy policy](privacy) explains how we handle personal data.',
      ],
    },
    {
      id: 'using-the-website', title: 'Using this website', blocks: [
        'You may use this website for any lawful purpose. Please do not:',
        { list: [
          'try to break into it, overload it or get around its security',
          'send viruses, spam or anything unlawful or harmful through its forms',
          'pretend to be someone else, or send us other people’s personal data without their permission',
          'copy large parts of it by automated means without our written permission. Search engines may index it as our robots.txt file allows.',
        ] },
        'We may block access when someone breaks these terms.',
      ],
    },
    {
      id: 'information', title: 'Information on this website', blocks: [
        'We take care to keep this website accurate and up to date, but it is general information. It is not technical, legal, financial or other professional advice for your situation.',
        'Samples, demonstrations and example figures show how something can work. They are not a promise that you will get the same result.',
      ],
    },
    {
      id: 'enquiries', title: 'Enquiries and proposals', blocks: [
        'Sending us an enquiry, or having a first conversation, does not create a contract. A project starts only when you and we have signed a written agreement. If that agreement differs from these terms, the agreement applies to the project.',
        'Please do not send confidential information through this website. If you need to share it, ask us for a confidentiality agreement first.',
      ],
    },
    {
      id: 'applications', title: 'Job applications', blocks: [
        'Roles on our [Careers](careers) page are invitations to apply, not offers of employment. Roles can change or close at any time. Please make sure that what you send us is true and your own.',
      ],
    },
    {
      id: 'ai-features', title: 'AI and automated features', blocks: [
        'Some features sort or summarise what you write. The contact form uses AI to summarise your message, and the Careers page matches your CV to roles using a set of rules. Both can make mistakes, so please check what they show you. Neither one decides whether we work with you or hire you.',
      ],
    },
    {
      id: 'ownership', title: 'Who owns the content', blocks: [
        'We or our licensors own the text, design, graphics, software and other content on this website. You may view it, print it for your own use, quote short parts with credit and link to any page.',
        'You need our written permission to republish it, sell it or present it as your own.',
        'You keep ownership of what you send us. You allow us to use it to reply to you and prepare a proposal, or to consider your application.',
      ],
    },
    {
      id: 'names-and-logos', title: 'Names and logos', blocks: [
        'The Rokkun name and logo belong to us. Other names and logos on this website belong to their owners. Showing them does not mean that those owners endorse us.',
      ],
    },
    {
      id: 'links', title: 'Links to other websites', blocks: [
        'Some links lead to websites that we do not control. We are not responsible for their content or for how they handle your data.',
      ],
    },
    {
      id: 'availability', title: 'Availability', blocks: [
        'We may change, pause or remove any part of this website without notice. We do not promise that it will always be available or free of errors.',
      ],
    },
    {
      id: 'responsibility', title: 'Our responsibility to you', blocks: [
        'This website is free to use and is provided as it is. As far as the law allows, we are not responsible for indirect loss, or for loss of profit, business or data, that comes from using the website or relying on it.',
        'Nothing in these terms limits responsibility that the law does not allow us to limit, such as responsibility for fraud, or for death or personal injury caused by negligence. Our responsibility for client work is set out in the agreement for that work.',
      ],
    },
    {
      id: 'law', title: 'Governing law', blocks: [
        'These terms are governed by the laws of India, and the courts in Bengaluru, Karnataka, deal with any dispute about them. If you are a consumer, you also keep the protection of any mandatory law of the country where you live, and you may be able to bring a claim there.',
        'If a court finds that one part of these terms does not apply, the rest still does.',
      ],
    },
    {
      id: 'changes', title: 'Changes to these terms', blocks: [
        'We may update these terms. The date at the top shows when we last changed them, and the version on this page applies when you use the website.',
      ],
    },
  ],
  contact: { title: 'Questions about these terms?', text: 'Send us a message or call our Bengaluru office, and we will help.' },
};
