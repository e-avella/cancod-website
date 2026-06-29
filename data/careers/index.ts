export interface CareerRole {
  id: string;
  fileLabel: string;
  title: string;
  description: string;
  tags: string[];
  applySubject: string;
}

export interface CareerPrinciple {
  number: string;
  title: string;
  description: string;
}

export interface CareerPerk {
  number: string;
  title: string;
  description: string;
}

export interface HiringStep {
  number: string;
  title: string;
  description: string;
}

export const careersPrinciples: CareerPrinciple[] = [
  {
    number: '// craft',
    title: 'Modern Shopify stack',
    description:
      'Liquid, OS 2.0, Functions, Hydrogen, React, and Remix — we work with the current tools, not legacy hacks.',
  },
  {
    number: '// people',
    title: 'Senior, supportive team',
    description:
      'Code review, pairing, and mentorship are part of how we work, not an afterthought.',
  },
  {
    number: '// balance',
    title: 'Sustainable pace',
    description:
      'We plan realistically and protect focus time. Crunch is a planning failure, not a badge of honor.',
  },
];

export const openRoles: CareerRole[] = [
  {
    id: 'senior-shopify-dev',
    fileLabel: 'senior-shopify-dev.role',
    title: 'Senior Shopify Developer',
    description:
      'Lead custom theme and app builds in Liquid, JavaScript, and the Shopify APIs, and mentor the rest of the team.',
    tags: ['Remote', 'Full-time', 'Engineering'],
    applySubject: 'Application — Senior Shopify Developer',
  },
  {
    id: 'app-developer',
    fileLabel: 'app-developer.role',
    title: 'Shopify App Developer',
    description:
      'Build private and public apps with React, Remix, and Shopify Functions, including checkout and admin extensions.',
    tags: ['Remote', 'Full-time', 'Engineering'],
    applySubject: 'Application — Shopify App Developer',
  },
  {
    id: 'ux-ui-designer',
    fileLabel: 'ux-ui-designer.role',
    title: 'UX/UI Designer',
    description:
      'Design conversion-focused storefronts, product pages, and brand experiences that hand off cleanly to development.',
    tags: ['Remote', 'Full-time', 'Design'],
    applySubject: 'Application — UX/UI Designer',
  },
  {
    id: 'qa-engineer',
    fileLabel: 'qa-engineer.role',
    title: 'QA Engineer',
    description:
      'Test stores across browsers, devices, and the full checkout flow, and help build out automated coverage.',
    tags: ['Remote', 'Full-time', 'Quality'],
    applySubject: 'Application — QA Engineer',
  },
  {
    id: 'project-manager',
    fileLabel: 'project-manager.role',
    title: 'Project Manager',
    description:
      'Own scope, timelines, and client communication across multiple Shopify builds running in parallel.',
    tags: ['Remote', 'Full-time', 'Client Success'],
    applySubject: 'Application — Project Manager',
  },
];

export const careerPerks: CareerPerk[] = [
  {
    number: '// 01',
    title: 'Remote-first',
    description:
      'Work from anywhere. We’re built async, with overlap hours that respect your time zone.',
  },
  {
    number: '// 02',
    title: 'Flexible hours',
    description:
      'Own your schedule. We care about what you ship, not when you’re online.',
  },
  {
    number: '// 03',
    title: 'Learning budget',
    description:
      'An annual budget for courses, conferences, and Shopify certifications.',
  },
  {
    number: '// 04',
    title: 'Top hardware',
    description:
      'The machine and tools you need to do your best work, on us.',
  },
  {
    number: '// 05',
    title: 'Paid time off',
    description: 'Generous PTO and the encouragement to actually use it.',
  },
  {
    number: '// 06',
    title: 'Real ownership',
    description:
      'Small team, direct impact. Your work ships to real, high-traffic stores.',
  },
];

export const hiringSteps: HiringStep[] = [
  {
    number: '01 / apply',
    title: 'Apply',
    description:
      'Send your CV and a note. A portfolio or GitHub helps for technical roles.',
  },
  {
    number: '02 / call',
    title: 'Intro call',
    description:
      'A relaxed 30-minute chat about your experience and what you’re looking for.',
  },
  {
    number: '03 / task',
    title: 'Technical task',
    description:
      'A short, paid, realistic task — no algorithm puzzles, just work like the job.',
  },
  {
    number: '04 / meet',
    title: 'Team interview',
    description:
      'Meet the people you’d work with and dig into the task together.',
  },
  {
    number: '05 / offer',
    title: 'Offer',
    description:
      'If it’s a fit both ways, we move quickly to an offer and onboarding.',
  },
];

export const roleOptions = [
  ...openRoles.map((role) => role.title),
  'General application',
];

export const applyNextSteps = [
  {
    title: 'We review',
    description: 'A real person reads your application.',
  },
  {
    title: 'Intro call',
    description: 'A relaxed chat if it looks like a fit.',
  },
  {
    title: 'Short paid task',
    description: 'Realistic work, not puzzles.',
  },
  {
    title: 'Team interview',
    description: 'Meet the people you’d work with.',
  },
];

export const experienceOptions = [
  'Less than 1',
  '1–3 years',
  '3–5 years',
  '5+ years',
];

export function getRoleApplyHref(role: CareerRole): string {
  return `/careers/apply?role=${encodeURIComponent(role.title)}`;
}

export const generalApplicationHref =
  '/careers/apply?role=General%20application';
