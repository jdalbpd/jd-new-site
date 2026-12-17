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
  | { kind: 'screens'; frame: 'phone' | 'screen'; tone: string; items: { src: string; alt: string }[] }
  | { kind: 'shot'; src: string; alt: string; tone: string }
  | { kind: 'placeholder'; label: string };

export type GallerySection = {
  title: string;
  text: string;
  items: Media[];
  /** Max columns on desktop; defaults to one per item, up to 3 */
  columns?: 1 | 2 | 3;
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
    cover: { kind: 'shot', src: '/images/italycasa/dashboard-active.png', alt: 'ItalyCasa agency dashboard, active state', tone: '#0d2a4d' },
    gallery: [
      {
        title: 'One frame for every wizard step',
        text: 'WizardChrome wraps every step of the listing wizard: logo, save draft, progress, back and next. Each step only holds its own fields, so small differences between steps cannot creep in. The same component adapts from desktop to tablet to mobile.',
        columns: 1,
        items: [
          { kind: 'image', src: '/images/italycasa/wizard-chrome.png', alt: 'WizardChrome at desktop, tablet and mobile widths: top bar with save draft, six-step progress, back and next', frame: 'plain', caption: 'WizardChrome at three breakpoints' },
        ],
      },
      {
        title: 'A dashboard split by state and by role',
        text: 'Panoramica has a New state, with a setup checklist and one clear first action, and an Active state ordered by activity. The same screen also changes by role: an agent does not see team management or the plan.',
        columns: 2,
        items: [
          { kind: 'image', src: '/images/italycasa/dashboard-new.png', alt: 'New agency: setup checklist at 20%, empty states for listings, visits and messages', frame: 'screen', caption: 'New agency: setup first' },
          { kind: 'image', src: '/images/italycasa/dashboard-active.png', alt: 'Active agency: key figures, visits chart, recent messages, items to fix and team activity', frame: 'screen', caption: 'Active agency: activity first' },
        ],
      },
      {
        title: 'One token chain for Figma, code and agents',
        text: 'Primitives feed brand roles, brand roles feed semantic tokens, and every shadcn variable points to a semantic token. A brand change is one edit.',
        columns: 2,
        items: [ph('Diagram: primitive → brand → semantic → component'), ph('Figma variables panel, 40 base tokens')],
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
    cover: { kind: 'shot', src: '/images/turismo-roma/dashboard-it.png', alt: 'Director panel: certification status counts and guides grouped by status', tone: '#0b4fa8' },
    gallery: [
      {
        title: 'Every result has its own group',
        text: 'The agency panel groups guides by what the check found: no match, revoked, suspended, expired, valid. A failed lookup sits apart, as pending, so an outage never reads as a rejection.',
        columns: 1,
        items: [
          { kind: 'image', src: '/images/turismo-roma/dashboard.png', alt: 'Guides grouped as no match, revoked, suspended, expired, valid and pending, with quota bars', frame: 'screen', caption: 'Agency panel, all statuses' },
        ],
      },
      {
        title: 'Detail that shows its source',
        text: 'Each guide card gives the date of the last check, the remaining quota and where the data came from. Filters keep the colors of the groups, so a status reads the same everywhere.',
        columns: 2,
        items: [
          { kind: 'image', src: '/images/turismo-roma/details.png', alt: 'Three guide cards: valid with 50 of 200 quota, expired 12 days ago, and no match', frame: 'screen', caption: 'Guide detail in three states' },
          { kind: 'image', src: '/images/turismo-roma/filtered.png', alt: 'Panel filtered to valid guides only', frame: 'screen', caption: 'Filtered to valid guides' },
        ],
      },
    ],
  },
  '02-ItalyCasa-caricamento-massivo': {
    outcome: 'Found eight listing fields shown in the UI but dropped on publish.',
    cover: { kind: 'shot', src: '/images/italycasa/bulk-table.png', alt: 'Bulk upload review table with one status per listing', tone: '#0d2a4d' },
  },
  '05-MyINPS': {
    outcome: 'Payment status and required actions moved to the top of the page.',
    cover: { kind: 'shot', src: '/images/myinps/home.png', alt: 'Redesigned MyINPS home with the NASpI status card and the list of required actions', tone: '#0f2d6b' },
    gallery: [
      {
        title: 'A status page, not a directory',
        text: 'The first block after the greeting answers the question behind most contacts: the benefit status, the next payment and the weeks left. Right under it, one list merges INPS requests, deadlines and missing profile data, ordered by urgency.',
        columns: 2,
        items: [
          { kind: 'image', src: '/images/myinps/home-top.png', alt: 'Home: NASpI card with next payment, then three required actions marked urgent, to do and suggested', frame: 'screen', caption: 'Home: status, then actions' },
          { kind: 'image', src: '/images/myinps/payments.png', alt: 'Payment detail with the next expected payment and the payment history', frame: 'screen', caption: 'Payment detail' },
        ],
      },
      {
        title: 'One card, three states',
        text: 'The NASpI card has variants for active, processing and suspended. Each one says what is happening, who has to act and what comes next. Red is kept for a payment that is really blocked.',
        columns: 2,
        items: [
          { kind: 'image', src: '/images/myinps/card-processing.png', alt: 'Processing: the request is being checked, nothing to do, next update by 16 October', frame: 'plain', caption: 'Processing: nothing to do yet' },
          { kind: 'image', src: '/images/myinps/card-suspended.png', alt: 'Suspended: payment blocked because the last payslip is missing, with a button to send it', frame: 'plain', caption: 'Suspended: the reason and one action' },
        ],
      },
    ],
  },
  '06-Targhino': {
    featured: 5,
    outcome: 'Keeps every check the law requires and removes the friction it does not.',
    cover: {
      kind: 'screens',
      frame: 'phone',
      tone: 'ink',
      items: [
        { src: '/images/targhino/action.png', alt: 'First question: what do you need to do today?' },
        { src: '/images/targhino/citizenship.png', alt: 'Citizenship step that decides the documents required' },
        { src: '/images/targhino/status-expired.png', alt: 'Status view with an expired insurance warning' },
      ],
    },
    gallery: [
      {
        title: 'A conditional tree, not one flat form',
        text: 'The flow starts from what the person needs today. Later answers decide what comes next: an adult EU citizen never sees the guardian step, and a non-EU applicant picks one document out of three, not all three.',
        items: [
          { kind: 'image', src: '/images/targhino/action.png', alt: 'Action selection: request a new tag, or transfer or cancel an existing one', frame: 'phone', caption: 'What do you need today?' },
          { kind: 'image', src: '/images/targhino/citizenship.png', alt: 'Step 2 of 8: EU or non-EU citizenship', frame: 'phone', caption: 'Citizenship decides the documents' },
          { kind: 'image', src: '/images/targhino/payment.png', alt: 'Payment check in progress through pagoPA', frame: 'plain', caption: 'Payment inside the same flow' },
        ],
      },
      {
        title: 'Status as a living view',
        text: 'The real procedure ends at pickup. The status view keeps going: it shows the tag and the insurance separately, and warns before the insurance lapses, because the risk of a fine does not end with the application.',
        items: [
          { kind: 'image', src: '/images/targhino/status-approved.png', alt: 'Tag approved, insurance valid until September 2026', frame: 'phone', caption: 'Approved, insurance valid' },
          { kind: 'image', src: '/images/targhino/status-expired.png', alt: 'Tag active, insurance expired, with the fine range and a renew button', frame: 'phone', caption: 'Insurance expired: risk and next step' },
        ],
      },
    ],
  },
  '08-soloist': {
    outcome: 'A conversational first check of the regime forfettario for freelancers.',
    cover: {
      kind: 'screens',
      frame: 'phone',
      tone: '#4b3fd1',
      items: [
        { src: '/images/soloist/question.png', alt: 'Question 2 of 3: expected revenue in the first year' },
        { src: '/images/soloist/forfettario.png', alt: 'Result: regime forfettario and what is needed to open' },
        { src: '/images/soloist/brief.png', alt: 'Brief ready to bring to an accountant' },
      ],
    },
    gallery: [
      {
        title: 'Short questions, three diagnostic paths',
        text: 'A first choice sends the person down one of three paths. Questions come one at a time with clear ranges and an honest way out, “Non lo so ancora”. Each path ends with its own output.',
        items: [
          { kind: 'image', src: '/images/soloist/question.png', alt: 'Revenue question with four ranges and a “not sure yet” option', frame: 'phone', caption: 'One question at a time' },
          { kind: 'image', src: '/images/soloist/forfettario.png', alt: 'Regime forfettario result with the three things needed to open', frame: 'phone', caption: 'A result with next steps' },
        ],
      },
      {
        title: 'Escalation as a deliverable',
        text: 'When a case needs an accountant, Soloist does not show an error. It prepares a brief to bring to the professional: the expected tax situation, structure options, questions to ask and a document checklist.',
        columns: 2,
        items: [
          { kind: 'image', src: '/images/soloist/brief.png', alt: 'Brief for the accountant with its four parts and a download button', frame: 'phone', caption: 'The brief for the accountant' },
          { kind: 'image', src: '/images/soloist/shot.png', alt: 'Soloist presentation: the app and the three starting options', frame: 'plain', caption: 'Dark system, no chat bubbles' },
        ],
      },
    ],
  },
  '09-TraceQ': {
    outcome: 'Consent and clear limits designed in from the first screen.',
    cover: {
      kind: 'screens',
      frame: 'phone',
      tone: '#2f5d3a',
      items: [
        { src: '/images/traceq/landing.png', alt: 'Landing: explore your patterns at your own pace, this is not a diagnosis' },
        { src: '/images/traceq/question.png', alt: 'Question 1 of 10 with four answer options' },
        { src: '/images/traceq/result.png', alt: 'Result: 7 out of 10 points, with no clinical label' },
      ],
    },
    gallery: [
      {
        title: 'Consent before the first question',
        text: 'The landing says up front that this is not a diagnosis. Consent for health-adjacent data is its own explicit step, following GDPR Article 9. The age step explains why it is asked and that it is not stored.',
        items: [
          { kind: 'image', src: '/images/traceq/landing.png', alt: 'Landing with the not-a-diagnosis statement', frame: 'phone', caption: 'Not a diagnosis, said first' },
          { kind: 'image', src: '/images/traceq/consent.png', alt: 'Consent screen: data stays on the device, explicit checkbox', frame: 'phone', caption: 'Separate, explicit consent' },
          { kind: 'image', src: '/images/traceq/age.png', alt: 'Age step with a note on the limits of the AQ-10', frame: 'phone', caption: 'Why the age is asked' },
        ],
      },
      {
        title: 'No right or wrong colors',
        text: 'Some AQ-10 items are reverse-scored, so a traffic-light palette would mean “correct” on some questions and the opposite on others. Answers use one neutral selection style, built as a choice-item component with its own states, separate from Button.',
        columns: 2,
        items: [
          { kind: 'image', src: '/images/traceq/question.png', alt: 'Question screen with one answer selected in neutral blue', frame: 'phone', caption: 'One selection color for every item' },
          { kind: 'image', src: '/images/traceq/choice-item.png', alt: 'choice-item states: idle, hover, pressed, focused', frame: 'plain', caption: 'choice-item states' },
        ],
      },
      {
        title: 'A raw score, then the person decides',
        text: 'The result is a raw score with no clinical interpretation, which keeps the tool outside EU MDR classification. Then the person chooses: save the result on the device, or discard it.',
        columns: 2,
        items: [
          { kind: 'image', src: '/images/traceq/result.png', alt: 'Result: 7 out of 10 and a suggestion to talk to a professional', frame: 'phone', caption: 'Raw score, no label' },
          { kind: 'image', src: '/images/traceq/data.png', alt: 'Save on this device or discard the result', frame: 'phone', caption: 'Save or discard' },
        ],
      },
    ],
  },
};
