/**
 * Single source of truth for personal copy and links.
 *
 * Everything here should be TRUE and verifiable. Anything marked
 * `TODO(verify)` is a sensible default that Jaber should confirm or edit.
 * Empty strings hide the related UI (e.g. an empty social URL is not rendered).
 */

export const site = {
  name: 'Md Jaber',
  shortName: 'Jaber',
  title: 'MD Jaber: AI Automation & Implementation Specialist',
  cvUrl: '/md-jaber-cv.pdf',
  description:
    'Portfolio of MD Jaber, AI automation and implementation specialist in Bangladesh, remote. I build AI support agents and n8n automations: customer chat, order collection, outreach systems and WhatsApp automation.',
  // TODO(verify): location wording.
  location: 'Bangladesh, Remote',
  role: 'AI Automation & Implementation Specialist',
  // TODO(verify): this is the email on your account. Change it if you want a different public contact address.
  email: 'mdjaber.officials@gmail.com',
  // Shown in the nav + hero. Set to false to hide the badge.
  availableForWork: true,
  availabilityText: 'Open to remote junior roles and paid internships',


  // Leave a URL empty to hide that link.
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/jaber-flowtix/' },
    { label: 'GitHub', url: 'https://github.com/its-jaber' },
    { label: 'Facebook', url: '' },
    { label: 'WhatsApp', url: '' },
  ],
} as const;

/** Hero headline, split into lines for the reveal animation. `*text*` = serif accent. */
export const heroLines = ['I build AI agents', 'and n8n automations', 'for *real business work.*'];

export const heroIntro =
  'I built an AI support and order agent for online sellers. It answers product questions, never invents a price, handles bargaining within a limit, collects orders, and hands off to a human when needed. I am looking for a remote junior role, paid internship, or small paid trial.';

/** Short capability words for the marquee. */
export const marquee = [
  'AI support agents',
  'n8n automation',
  'WhatsApp automation',
  'Order collection',
  'Human handoff',
  'Google Sheets',
  'Prompt engineering',
];

/**
 * What Jaber actually does. Keep these honest: describe the work and the method,
 * never invented outcomes or a higher level of coding expertise than is true.
 */
export const capabilities = [
  {
    index: '01',
    title: 'AI support & order agents',
    body: 'AI chat assistants that answer product questions from seller data, never invent a price, handle bargaining within a limit, collect orders, and hand off to a human when needed.',
    tags: ['AI chat assistants', 'Guardrails', 'Human handoff'],
  },
  {
    index: '02',
    title: 'n8n workflow automation',
    body: 'Connected n8n workflows for leads, email, messaging, Google Sheets and operations, so repetitive copy-paste and follow-up steps run in one system.',
    tags: ['n8n', 'Google Sheets', 'Messenger'],
  },
  {
    index: '03',
    title: 'Outreach & ops systems',
    body: 'Lead generation, a personalized AI email writer, and an email sender working together in connected workflows. Systems I built, presented with no client or revenue claim.',
    tags: ['Lead generation', 'AI email writer', 'WhatsApp automation'],
  },
  {
    index: '04',
    title: 'Implementation & QA',
    body: 'Testing AI agents for wrong answers, price guard, error paths and human handoff, with daily reports. I am now strengthening APIs, webhooks, JSON and JavaScript.',
    tags: ['Agent testing', 'Daily reports', 'Prompt engineering'],
  },
];

/** How a project runs. */
export const process = [
  { step: 'Understand', body: 'Learn the business problem first: who the customers are, where time goes, and what a useful result looks like.' },
  { step: 'Map', body: 'Map the flow, data and guardrails before building, including when a human must take over.' },
  { step: 'Build', body: 'Build in small steps with n8n and AI tools, reviewing each step as it lands.' },
  { step: 'Test & hand off', body: 'Test error paths, wrong answers and handoff, then hand off with a clear daily report.' },
];

/** About paragraphs. */
export const about = [
  'I build practical AI systems for small businesses. My main project is an AI support and order agent for online sellers. It answers product questions, never invents a price, handles bargaining within a limit, collects orders, and hands off to a human when needed.',
  'I also built an n8n outreach system and a WhatsApp automation for doctors. I am strong in understanding business problems, prompting AI well, and building working systems with n8n and AI tools. I am now strengthening APIs, webhooks, JSON, and JavaScript.',
  'I am honest about my level: junior, no previous job experience, but I have built real systems end to end and I can start with a small paid trial task.',
];

/** Quick facts under the About copy. */
export const facts = [
  { label: 'Location', value: 'Bangladesh, remote' },
  { label: 'Focus', value: 'AI support agents · n8n automation · Implementation' },
  { label: 'Tools', value: 'n8n · AI chat assistants · Google Sheets · Codex · Claude · Cloudflare' },
  { label: 'Languages', value: 'Bangla native · English intermediate' },
  { label: 'Education', value: 'SSC 2023, GPA 4.00' },
] as const;
