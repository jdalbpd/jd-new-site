// Shared copy used on more than one page.

export const steps = [
  {
    n: '01',
    title: 'Understand the business',
    short: 'Who pays, what can go wrong, which rules apply.',
    body: 'I start with the buyer, the risk and the rules. Who pays for this product? What happens when data is wrong, late or missing? Which legal or compliance limits can the design not remove? I write these down before I draw a screen.',
  },
  {
    n: '02',
    title: 'Design the system',
    short: 'Tokens, states and component rules come first.',
    body: 'Tokens go from primitive to semantic to component. States get named before layouts: loading, partial, failed, expired, denied. When the system holds the decisions, each new screen costs less than the last one.',
  },
  {
    n: '03',
    title: 'Design the product',
    short: 'Flows that survive failure, not only the happy path.',
    body: 'I design for partial uploads, outages in the middle of a flow, and actions that cannot be undone. If an error is shown, the person also sees what to do next.',
  },
  {
    n: '04',
    title: 'Ship with engineering',
    short: 'Written rules, not screenshots.',
    body: 'Each decision gets a numbered ADR and its own commit. Rule files tell developers and AI coding agents how the system works, so they follow it instead of guessing values from images.',
  },
];

export const tools = ['Figma', 'Figma Make', 'Figma variables', 'Tailwind CSS', 'shadcn/ui', 'Astro', 'Next.js', 'Claude Code', 'GitHub'];

export const languages = [
  { name: 'Spanish', level: 'Native' },
  { name: 'English', level: 'Professional (C1)' },
  { name: 'Italian', level: 'Professional' },
];
