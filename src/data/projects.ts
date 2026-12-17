/**
 * Portfolio layer on top of the case studies.
 * The Markdown in content/case-studies stays the single source of truth for the writing;
 * this file only adds what a portfolio needs: order, covers, one-line outcomes, galleries.
 * Keys are the folder names in the cases-studies repo.
 */

export type Media =
  | {
      kind: 'image';
      src: string;
      alt: string;
      /** phone: device frame, screen: light app window, plain: no frame */
      frame: 'phone' | 'screen' | 'plain';
      /** Crop tall screens to the first viewport */
      crop?: boolean;
      caption?: string;
    }
  | { kind: 'placeholder'; label: string; ratio?: string };

export type Cover =
  | { kind: 'image'; src: string; alt: string }
  | { kind: 'screens'; frame: 'phone' | 'screen'; tone: 'ink' | 'paper'; items: { src: string; alt: string }[] }
  | { kind: 'placeholder'; label: string };

export type GallerySection = {
  title: string;
  text: string;
  items: Media[];
};

export type ProjectOverlay = {
  /** Position on the Home page; leave out to show only on /work */
  featured?: number;
  /** Short line under the card title: a result, not a description */
  outcome: string;
  cover: Cover;
  gallery?: GallerySection[];
  /** Fills in frontmatter the source file does not have yet */
  fallback?: {
    title: string;
    subtitle: string;
    summary: string;
    role?: string;
    type?: string;
    tools?: string[];
    tags?: string[];
    status?: string;
    date?: string;
  };
};

const ph = (label: string, ratio = '16 / 10'): Media => ({ kind: 'placeholder', label, ratio });

export const projects: Record<string, ProjectOverlay> = {
  '01-ItalyCasa': {
    featured: 1,
    outcome: 'Merged two conflicting token systems into one chain. Color tokens went from 116 to 40.',
    cover: { kind: 'placeholder', label: 'ItalyCasa: listing wizard and token chain' },
    gallery: [
      {
        title: 'One token chain for Figma, code and agents',
        text: 'Primitives feed brand roles, brand roles feed semantic tokens, and every shadcn variable points to a semantic token. A brand change is one edit.',
        items: [ph('Diagram: primitive → brand → semantic → component'), ph('Figma variables panel, 40 base tokens')],
      },
      {
        title: 'A wizard routed by who publishes',
        text: 'One opening question replaces “Simple or Complete”. A private owner gets six steps, an agency gets seven, and every step shares the same frame.',
        items: [ph('Wizard: “Chi pubblica questo annuncio?”', '9 / 16'), ph('Wizard step with WizardChrome', '9 / 16'), ph('Agency-only fields', '9 / 16')],
      },
    ],
  },
  '03-nexia': {
    featured: 2,
    outcome: 'One contract for three actors: the holder, the organization and the developer.',
    cover: { kind: 'image', src: '/images/nexia/cover.png', alt: 'NEXIA wallet: home, verification history and onboarding screens' },
    gallery: [
      {
        title: 'Granting a permission in three steps',
        text: 'The holder sees who is asking and why, picks exactly what to share, then confirms with the duration in view. Nothing leaves the wallet before the last step, and every field is derived, not copied.',
        items: [
          { kind: 'image', src: '/images/nexia/request.png', alt: 'Step 1: Banco Santander asks to verify age and residence', frame: 'phone', caption: '1. Who is asking, in plain words' },
          { kind: 'image', src: '/images/nexia/shared.png', alt: 'Step 2: list of fields to share, each derived from an issued credential', frame: 'phone', caption: '2. Choose what to share' },
          { kind: 'image', src: '/images/nexia/confirm.png', alt: 'Step 3: confirmation with permissions and a 12-month validity', frame: 'phone', caption: '3. Confirm, with the duration visible' },
        ],
      },
      {
        title: 'Status first, then the audit trail',
        text: 'The home answers one question: is my identity in order? The activity log lists every check by day. Denied and failed events get the same weight as authorized ones, because they are the ones a holder needs to see.',
        items: [
          { kind: 'image', src: '/images/nexia/home.png', alt: 'Wallet home with verified credentials, active permissions and a pending request', frame: 'phone', caption: 'Wallet home' },
          { kind: 'image', src: '/images/nexia/history.png', alt: 'Verification history grouped by Today, This week and Earlier, with authorized, denied, failed and pending badges', frame: 'phone', crop: true, caption: 'Activity and verification history' },
        ],
      },
    ],
  },
  '07-interprete-busta-paga': {
    featured: 3,
    outcome: 'Built from a real review that found a tax deduction missing for 11 months in a row.',
    cover: {
      kind: 'screens',
      frame: 'screen',
      tone: 'ink',
      items: [
        { src: '/images/busta-paga/start.png', alt: 'Start screen: upload your payslips' },
        { src: '/images/busta-paga/detail.png', alt: 'Payslip detail with an anomaly and a missing value' },
        { src: '/images/busta-paga/history.png', alt: 'Six-month history with the anomaly marked' },
      ],
    },
    fallback: {
      title: 'Intérprete di Busta Paga',
      subtitle: 'A payslip checker that tells Italian employees whether the numbers add up, and why',
      summary:
        'Italian employees get a monthly payslip they cannot check. This concept reads it, verifies the math and explains every result in plain language, for people who know nothing about payroll.',
      role: 'Product Designer, sole contributor',
      type: 'Concept project',
      tools: ['Figma', 'Figma Make', 'Claude'],
      tags: ['fintech', 'financial-literacy', 'error-handling', 'multilingual', 'concept-project'],
      status: 'concept',
      date: '2026',
    },
    gallery: [
      {
        title: 'From upload to analysis',
        text: 'People upload one month or a whole year, as photos or PDFs. The analysis shows progress file by file, so a long batch never looks stuck.',
        items: [
          { kind: 'image', src: '/images/busta-paga/start.png', alt: 'Start screen with the upload button and a drop area', frame: 'screen', caption: 'Start' },
          { kind: 'image', src: '/images/busta-paga/upload.png', alt: 'Three monthly PDFs selected, ready to analyze', frame: 'screen', caption: 'Several months at once' },
          { kind: 'image', src: '/images/busta-paga/analyzing.png', alt: 'Analysis in progress, document 2 of 3', frame: 'screen', caption: 'Progress per file' },
        ],
      },
      {
        title: 'A result that explains itself',
        text: 'Net pay, data completeness and the analysis result sit side by side, on two separate axes. When a value is missing, the person types it right there instead of in a separate form. Leave is counted in days and ROL in hours, so they get separate cards.',
        items: [
          { kind: 'image', src: '/images/busta-paga/detail.png', alt: 'March payslip: €238 below expected, missing taxable income, leave, ROL and severance pay chart', frame: 'screen', caption: 'Payslip detail, March 2024' },
          { kind: 'image', src: '/images/busta-paga/history.png', alt: 'Net pay line chart with the March anomaly and a notice for the missing July payslip', frame: 'screen', caption: 'History: the anomaly and the missing month' },
        ],
      },
    ],
  },
  '04-turismo-roma': {
    featured: 4,
    outcome: 'A state model that keeps system failures apart from verification results.',
    cover: { kind: 'placeholder', label: 'Turismo Roma: operator verification flow' },
    gallery: [
      {
        title: 'Two axes, not one status',
        text: 'One axis says whether the system could check. The other says what the check found. An outage never looks like a rejection.',
        items: [ph('State model diagram'), ph('Verification screen with graduated access')],
      },
    ],
  },
  '02-ItalyCasa-caricamento-massivo': {
    outcome: 'Found eight listing fields shown in the UI but dropped on publish.',
    cover: { kind: 'placeholder', label: 'Bulk upload: result screen with partial failures' },
  },
  '05-MyINPS': {
    outcome: 'Payment status and required actions moved to the top of the page.',
    cover: { kind: 'placeholder', label: 'MyINPS Bacheca: new home layout' },
  },
  '06-Targhino': {
    outcome: 'Keeps every check the law requires and removes the friction it does not.',
    cover: { kind: 'placeholder', label: 'Targhino: registration flow' },
  },
  '08-soloist': {
    outcome: 'A conversational first check of the regime forfettario for freelancers.',
    cover: { kind: 'placeholder', label: 'Soloist: conversational diagnosis' },
  },
  '09-TraceQ': {
    outcome: 'Consent and clear limits designed in from the first screen.',
    cover: { kind: 'placeholder', label: 'TraceQ: consent and result screens' },
  },
};
