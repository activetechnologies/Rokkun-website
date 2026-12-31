/** Guide "RAG or fine-tuning". To check the figures again: arxiv.org/abs/2312.05934 (Ovadia and others, "Fine-Tuning or Retrieval?"), nexaex.in/blog/rag-vs-fine-tuning-business-ai (July 2026), jktechhub.com/blog/llm-integration-cost-architecture-india (October 2026). */
import { checkWords, type GuideContent } from './types';

export const guide: GuideContent = {
  meta: {
    title: 'RAG vs fine-tuning: when to use which, and the cost | Rokkun',
    description: 'RAG vs fine-tuning in plain words: which problem each one solves, prices in India, how a RAG system works, and a check whether your documents are ready.',
  },
  need: 'RAG or fine-tuning',
  hero: {
    eyebrow: 'Guide',
    title: 'RAG vs fine-tuning: when to use which one',
    lead: 'RAG lets a model look things up in your documents before it answers. Fine-tuning trains it on examples of the behaviour you want. Most companies need RAG first. Fine-tuning helps when the facts are right but the answers are slow, costly or in the wrong form.',
    button: 'Ask about your use',
    facts: ['For CTOs, product heads and founders', 'Prices checked on 25 December 2026'],
  },
  blocks: [
    {
      type: 'table', id: 'compare', chapter: 'Side by side', eyebrow: 'RAG vs fine-tuning', title: 'RAG and fine-tuning side by side: seven points that decide',
      lead: 'RAG stands for retrieval-augmented generation. Think of RAG as giving a clever new colleague the right file, and of fine-tuning as months of practice in one kind of work.',
      head: ['Point', 'RAG', 'Fine-tuning'], strong: 0,
      rows: [
        { cells: ['What it changes', 'What the model knows at that moment', 'How the model writes, sorts or decides'] },
        { cells: ['When facts change', 'Replace the document, and the next answer is right', 'Train again'] },
        { cells: ['Source of an answer', 'Can be shown with a link', 'Cannot be shown'] },
        { cells: ['Access rights', 'Each user sees only answers from files they may open', 'Everyone sees what was trained in'] },
        { cells: ['What you need', 'Documents that are current and readable', 'Hundreds of good examples of input and result'] },
        { cells: ['Cost of one answer', 'Higher, because documents are sent along each time', 'Can be lower, with a small model of your own'] },
        { cells: ['Typical mistake', 'It finds the wrong passage', 'It sounds right and invents a fact'] },
      ],
    },
    {
      type: 'table', id: 'choose', chapter: 'Which one?', eyebrow: 'Choose by problem', title: 'What is wrong with the answers today? Start from that point',
      lead: 'The question “RAG or fine-tuning” is easier once you know what goes wrong. Collect twenty bad answers, sort them into these rows, and see which row fills up first.',
      head: ['What you see', 'What helps', 'Why'], strong: 1,
      rows: [
        { cells: ['It does not know our products, prices or rules', 'RAG', 'The facts are missing, and they change'] },
        { cells: ['It knows, but answers in the wrong form or tone', 'Better instructions, then fine-tuning', 'A few examples in the instructions often solve it'] },
        { cells: ['It is right, but too slow or too expensive', 'Fine-tune a small model', 'A small model that does one task well replaces a large one'] },
        { cells: ['It misreads our special terms or codes', 'RAG with a glossary, then fine-tuning', 'Try the cheap way first'] },
        { cells: ['It needs live data, such as an order status', 'A connection to the system', 'Neither RAG nor training holds today’s status'] },
        { cells: ['It needs our facts and our way of working', 'Both', 'Fine-tuning for the way, RAG for the facts'] },
      ],
      note: 'Researchers at Microsoft compared both for adding knowledge in 2023. RAG gave clearly better results than fine-tuning on the same texts, also for facts that the model had seen before.',
      noteSource: 1,
    },
    {
      type: 'flow', id: 'how', chapter: 'How RAG works', eyebrow: 'RAG architecture', title: 'How a RAG system answers: the path of one question in detail',
      lead: 'Knowing the steps helps you to find the weak one. In our view, most bad answers start in the first or third step, and a larger model repairs neither of them.',
      items: [
        { name: 'Prepare', text: 'Documents are cleaned, split into passages and indexed, with their access rights.' },
        { name: 'Ask', text: 'The question is made clear, for example “it” becomes the product name.' },
        { name: 'Find', text: 'A search by meaning and by exact words returns the best passages.' },
        { name: 'Answer', text: 'The model writes from those passages only, and says so when they are not enough.' },
        { name: 'Show', text: 'The reader sees the answer with a link to its source.' },
        { name: 'Learn', text: 'Bad answers are collected and tested again after each change.' },
      ],
    },
    {
      type: 'bars', id: 'price', chapter: 'Prices', eyebrow: 'RAG and fine-tuning cost', title: 'What RAG and fine-tuning cost to build in India, compared',
      lead: 'The ranges come from Indian price lists of 2026. Our own fixed-price projects [start at ₹10 lakh in India](guide-software-development-rates). The model itself is the small part. Preparing documents or examples is the large one.',
      unit: '₹ lakh', max: 25, ticks: [0, 5, 10, 15, 20, 25],
      rows: [
        { name: 'Good instructions with a few examples', text: 'No search and no training. Try this for a week before anything else.', price: '₹1.5 lakh to ₹4 lakh', from: 1.5, to: 4, source: 2 },
        { name: 'RAG on one collection of documents', text: 'Search, answers with sources, access rights and tests.', price: '₹3 lakh to ₹8 lakh', time: '3 to 10 weeks', from: 3, to: 8, source: 2 },
        { name: 'Fine-tuning a model', text: 'Most of it is for making and checking the examples.', price: '₹3 lakh to ₹15 lakh', from: 3, to: 15, source: 3 },
        { name: 'Both, connected to your systems', text: 'With live data, several steps and approvals.', price: '₹8 lakh to ₹25 lakh', time: '10 to 24 weeks', from: 8, to: 25, source: 4 },
      ],
      notes: [
        { title: 'Monthly cost of RAG', text: '₹8,000 to ₹50,000 for the model, search index and hosting in a normal company. It grows with the number of questions and the length of the passages.', source: 3 },
        { title: 'Monthly cost of your own model', text: '₹25,000 to ₹1.5 lakh for a server with a graphics processor. It is paid also when nobody asks, so it suits heavy and steady use, or [data that has to stay with you](private-and-sovereign-ai).', source: 3 },
      ],
    },
    {
      type: 'check', id: 'ready', chapter: 'Check your documents', eyebrow: 'RAG readiness check', title: 'Are your documents ready for RAG? Tick what is true today',
      lead: 'RAG repeats what your documents say, and also what is wrong in them. Think of one collection, such as service manuals or HR rules, and answer for that collection alone.',
      items: [
        { text: 'We know which documents count', help: 'And where the current version is.', gap: 'Make a list of the documents that count, with one place for each.' },
        { text: 'Old versions are removed or marked', help: 'Otherwise the AI quotes them too.', gap: 'Archive old versions, so that the search cannot find them.' },
        { text: 'The text can be read by a computer', help: 'No photos of pages, or they were scanned with text recognition.', gap: 'Run text recognition on scans and check the tables by eye.' },
        { text: 'We have 50 real questions with the right answers', help: 'From emails, tickets or calls.', gap: 'Collect 50 real questions and let an expert write the answers.' },
        { text: 'We know who may see what', help: 'Such as salaries, prices or patient data.', gap: 'Write down who may see which folder before anything is indexed.' },
        { text: 'Someone keeps the documents up to date', help: 'By name, for each area.', gap: 'Name an owner for each group of documents.' },
        { text: 'People ask these questions often', help: 'At least every day.', gap: 'Pick a topic that people ask about daily. Rare questions do not pay back.' },
      ],
      levels: [
        { upTo: 2, title: 'Tidy up first', text: 'A month of sorting documents will help your people even without AI.' },
        { upTo: 4, title: 'Ready for a small test', text: 'Take the cleanest 100 documents and the 50 questions, and see how far you get.' },
        { upTo: 6, title: 'Nearly ready', text: 'Begin, and close the gaps below in the first weeks.' },
        { upTo: 7, title: 'Ready for RAG', text: 'You also have what you need to test any supplier: your own questions with the right answers.' },
      ],
      ...checkWords, sentence: 'From the RAG readiness check: {n} of {total}. Not in place yet: {gaps}.',
    },
    {
      type: 'table', id: 'repair', chapter: 'Fix bad answers', eyebrow: 'When RAG disappoints', title: 'Your RAG gives bad answers? Look for the cause in this order',
      lead: 'Open ten bad answers and look at the passages that the search returned. This one habit tells you in an hour which part to repair, and it often saves a needless change of model.',
      head: ['What you find', 'Likely cause', 'First repair'], strong: 1,
      rows: [
        { cells: ['The right passage is not in any document', 'A gap in your knowledge', 'Write the missing page'] },
        { cells: ['It exists, but was not found', 'Search', 'Add search by exact words, and change how texts are split'] },
        { cells: ['An old version was found', 'Document care', 'Remove it, and sort results by date'] },
        { cells: ['The passage was right, the answer wrong', 'Instructions or model', 'Ask it to quote first and answer second'] },
        { cells: ['The table was read wrongly', 'Preparation', 'Store tables as data and not as text'] },
      ],
      note: 'When the answers are right and you want the AI to act on them, the next step is an [AI agent](guide-ai-agents-for-business).',
    },
    {
      type: 'links', id: 'next', chapter: 'Read next', eyebrow: 'Read next', title: 'How we build it, and what to plan for the months afterwards',
      lead: 'If AI goes into your own product, begin with AI engineering. If it is for your staff, set the budget first. If your documents may not leave your servers, start with private AI.',
      items: [
        { name: 'AI knowledge base for company documents', text: 'Uses by team, access rights, and whether to buy or build.', to: 'guide-ai-knowledge-base-for-company-documents' },
        { name: 'AI engineering', text: 'RAG, fine-tuning, agents and testing for product teams.', to: 'ai-engineering' },
        { name: 'AI development cost in India', text: 'Price ranges, monthly costs and a payback calculator.', to: 'guide-ai-implementation-cost-india' },
        { name: 'Private and sovereign AI', text: 'Models that run where your data has to stay.', to: 'private-and-sovereign-ai' },
      ],
    },
  ],
  faq: {
    eyebrow: 'Questions', title: 'Common RAG questions',
    items: [
      { q: 'Models read very long texts now. Do we still need RAG?', a: 'For a few documents, no. Put them in the prompt. With thousands of pages RAG is still cheaper for each question and faster, it can respect access rights, and it can show the passage behind an answer.' },
      { q: 'Does RAG stop a model from inventing things?', a: 'It reduces it and does not end it. Two things help most: tell the model to say “I do not know” when the passages are not enough, and show the source, so that people can check. Then measure it with your own questions.' },
      { q: 'How many examples does fine-tuning need?', a: 'For sorting or extracting data, a few hundred good examples can be enough. For harder tasks, plan on thousands. Quality counts more than number: ten wrong examples teach the model ten mistakes.' },
      { q: 'Are our documents used to train the model?', a: 'With RAG, nothing is trained. The passages are sent to the model for each question. Check in the contract that the provider does not keep them or train on them, or run a model on your own servers.' },
      { q: 'Is RAG the same as an AI agent?', a: 'No. RAG finds and answers. An agent decides on steps and acts, and it often uses RAG as one of its tools.', link: { label: 'Read the guide to AI agents', to: 'guide-ai-agents-for-business' } },
    ],
  },
  sources: {
    eyebrow: 'Sources', title: 'Where the comparison and the prices in this guide come from', lead: 'The study tested general knowledge with the models of 2023. We think its direction still holds. Prices are what suppliers publish about themselves, and nobody has checked them.',
    items: [
      { by: 'Ovadia and others, Microsoft, December 2023', what: 'Fine-Tuning or Retrieval? Comparing Knowledge Injection in LLMs.' },
      { by: 'A software supplier in India, October 2026', what: 'Price bands for connecting language models to business software.' },
      { by: 'A software supplier in India, July 2026', what: 'Build and monthly costs of RAG and fine-tuning.' },
      { by: 'Suppliers in India', what: 'The price lists behind our guide “AI development cost in India”, 2026. Ranges are our summary.' },
    ],
  },
  enquiry: {
    title: 'Ask about your use',
    text: 'Tell us what the AI should answer or do, and what it gets wrong today. We will say which way we would go, and why.',
    question: 'What should the AI know or do?',
    example: 'For example: our support team searches 4,000 pages of manuals. We want answers with the page number.',
  },
};
