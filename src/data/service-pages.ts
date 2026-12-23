// Built-in content for service pages whose Firestore entry is still a placeholder.
// Keys are the page slugs used in the `menus` collection. Real content saved in
// Firestore always takes priority over what is written here.

export type IconName =
  | 'bank'
  | 'calendar'
  | 'document'
  | 'envelope'
  | 'globe'
  | 'home'
  | 'receipt'
  | 'scale'
  | 'shield'
  | 'transfer'
  | 'user';

export interface ServicePageContent {
  description: string;
  heroTitle: string;
  heroText: string;
  cardsTitle: string;
  cardsText: string;
  cards: { icon: IconName; title: string; text: string }[];
  stepsTitle: string;
  steps: { label: string; title: string; text: string }[];
  stepsNote: string;
  ctaTitle: string;
  ctaText: string;
  ctaLabel: string;
}

export const servicePages: Record<string, ServicePageContent> = {
  'Tax-and-Compliances': {
    description:
      'Income tax, GST, TDS and tax audit services in Nellore from Dinesh Reddy & Co., with the key statutory due dates for the year.',
    heroTitle: 'Tax and Compliances',
    heroText:
      'Income tax, GST, TDS and audit, handled by one team and filed on time, so you can stay focused on running your business.',
    cardsTitle: 'Our Tax and Compliance Services',
    cardsText:
      'The Income-tax Act, 2025 replaced the 1961 Act from 1 April 2026, bringing new section and form numbers. We take care of the change along with your regular filings.',
    cards: [
      {
        icon: 'document',
        title: 'Income Tax Returns',
        text: 'Preparation and filing for individuals, professionals, firms, LLPs and companies. We reconcile your income with the Annual Information Statement (AIS) and compare tax regimes before you file.',
      },
      {
        icon: 'receipt',
        title: 'GST Registration and Returns',
        text: 'New registrations, amendments, GSTR-1 and GSTR-3B filing, input tax credit reconciliation, and the annual return in GSTR-9 and GSTR-9C where they apply to you.',
      },
      {
        icon: 'transfer',
        title: 'TDS and TCS Compliance',
        text: 'Correct deduction on salaries, rent, contracts and professional fees, followed by timely deposit, quarterly statements and certificates for your employees and vendors.',
      },
      {
        icon: 'shield',
        title: 'Tax Audit',
        text: 'Audit of accounts for businesses and professionals who cross the prescribed limits, reported in Form 26, which replaces the earlier Forms 3CA, 3CB and 3CD from tax year 2026-27.',
      },
      {
        icon: 'calendar',
        title: 'Tax Planning and Advance Tax',
        text: 'Income estimates through the year, a review of the deductions available to you, and advance tax workings that help you avoid interest for short or late payment.',
      },
      {
        icon: 'envelope',
        title: 'Notices and Assessments',
        text: 'We review income tax and GST notices, prepare replies with supporting documents, and represent you in assessments, rectifications and appeals.',
      },
    ],
    stepsTitle: 'Key Dates in Your Tax Year',
    steps: [
      {
        label: 'Every Month',
        title: 'TDS and GST',
        text: 'Deposit TDS by the 7th of the next month (30 April for March). Monthly GST filers submit GSTR-1 by the 11th and GSTR-3B by the 20th.',
      },
      {
        label: 'Every Quarter',
        title: 'TDS Statements',
        text: 'Quarterly TDS statements are due on 31 July, 31 October, 31 January and 31 May.',
      },
      {
        label: 'Four Instalments',
        title: 'Advance Tax',
        text: 'Pay a cumulative 15% by 15 June, 45% by 15 September, 75% by 15 December and 100% by 15 March.',
      },
      {
        label: 'Every Year',
        title: 'Returns and Audit',
        text: 'Income tax returns are due on 31 July, 31 August for non-audit business cases, or 31 October for audit cases. Tax audit reports are due by 30 September and GSTR-9 by 31 December.',
      },
    ],
    stepsNote:
      'These are the general statutory dates. Some taxpayers follow a different schedule, and the government may extend a deadline, so please confirm the date that applies to you.',
    ctaTitle: 'Bring Your Filings Up to Date',
    ctaText:
      'Whether you need a single return filed or year-round compliance support, tell us where things stand and we will explain the next steps.',
    ctaLabel: 'Connect with Tax Desk',
  },
  'international-taxation': {
    description:
      'International taxation services from Dinesh Reddy & Co. for NRIs, foreign companies and Indian businesses: DTAA relief, foreign remittances and transfer pricing.',
    heroTitle: 'International Taxation',
    heroText:
      'Clear advice for NRIs, foreign companies and Indian businesses whose income, investments or payments cross borders.',
    cardsTitle: 'Our Cross-Border Tax Services',
    cardsText:
      'Cross-border income can be taxed in more than one country. We establish where tax is due, apply the relief available under tax treaties and complete the Indian filings.',
    cards: [
      {
        icon: 'user',
        title: 'NRI Taxation',
        text: 'Residential status review, Indian income tax returns, and advice on tax for rent, interest, dividends and capital gains earned in India.',
      },
      {
        icon: 'globe',
        title: 'DTAA and Treaty Relief',
        text: 'Advice on Double Taxation Avoidance Agreements, including the Tax Residency Certificate and Form 41 that non-residents need to support a treaty claim in India.',
      },
      {
        icon: 'bank',
        title: 'Foreign Remittances',
        text: 'Tax review of payments sent abroad, with Form 145 and the accountant’s certificate in Form 146 where required. These replace the earlier Forms 15CA and 15CB.',
      },
      {
        icon: 'home',
        title: 'Property Sales by NRIs',
        text: 'Capital gains computation, support with applications in Form 128 for a lower or nil deduction certificate, buyer-side TDS, and the paperwork to send your sale proceeds abroad.',
      },
      {
        icon: 'scale',
        title: 'Transfer Pricing',
        text: 'Benchmarking and documentation for transactions with related parties overseas, along with the accountant’s report in Form 48, previously Form 3CEB.',
      },
      {
        icon: 'document',
        title: 'Foreign Income and Assets',
        text: 'For Indian residents with overseas salary, shares or bank accounts: reporting of foreign income and assets, and claims for credit of tax already paid abroad.',
      },
    ],
    stepsTitle: 'How We Work With You',
    steps: [
      {
        label: 'Step 1',
        title: 'Residency Review',
        text: 'We confirm your residential status in India for the year, because it decides which income India can tax.',
      },
      {
        label: 'Step 2',
        title: 'Treaty Analysis',
        text: 'We compare Indian tax law with the relevant treaty and identify the relief you can claim.',
      },
      {
        label: 'Step 3',
        title: 'Documents and Forms',
        text: 'We tell you which documents to collect and prepare the forms, certificates and computations you need.',
      },
      {
        label: 'Step 4',
        title: 'Filing and Follow-up',
        text: 'We file your return and reports, then help you respond to any questions from the tax department.',
      },
    ],
    stepsNote:
      'Form numbers shown are those under the Income-tax Rules, 2026. Earlier years may still use the old forms. Treaty relief depends on your facts and the documents available.',
    ctaTitle: 'Discuss Your Cross-Border Tax Position',
    ctaText:
      'Tell us which countries are involved and what kind of income or payment it is. We will let you know what applies in India and which documents to keep ready.',
    ctaLabel: 'Connect with International Tax Desk',
  },
};

/** True when a Firestore page is empty or only says something like "coming soon". */
export function isPlaceholder(content: unknown): boolean {
  if (typeof content !== 'string') return true;
  const text = content.replace(/<[^>]*>/g, ' ').trim();
  return text === '' || /^(cmg|coming)[\s,.-]*soon\W*$/i.test(text);
}
