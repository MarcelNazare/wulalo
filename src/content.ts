/** All marketing copy and product facts live here, so wording can change without touching components. */

export const status = { corridor: 'ZW · ZA · BW · SZ · LS → ZMW', state: 'Coming soon' };

export const navLinks = [
  { label: 'Connect API', target: 'api' },
  { label: 'Wallet', target: 'products', product: 'wallet' as const },
  { label: 'Sending Markets', target: 'corridors' },
  { label: 'Pricing Transparency', target: 'pricing' },
  { label: 'Waiting List', target: 'waitlist' },
];

export const hero = {
  lines: ['Money shouldn’t shrink', 'on the way to campus.'],
  sub: 'Thousands of students from Zimbabwe, South Africa, Botswana, Eswatini, and Lesotho study at Zambian universities—yet sending tuition and living money from home still loses 10% or more in fees and hidden exchange rates. Wulalo is building one API and wallet that collect locally back home—starting with Zimbabwe—show every charge up front, and pay straight into Zambian mobile money or a bank.',
  stage: 'An idea in progress. Nothing is live yet.',
};

export const problem = {
  lines: ['The problem is not', 'just the price.'],
  lead: 'Zambia has become a major regional hub for higher education. Families across Southern Africa send money to Zambia every term for fees, rent and upkeep—through routes that are expensive, opaque and slow.',
  stat: 'Zambia’s Higher Education Authority tracks 26,503 active foreign students out of ~189,840 enrolments (about 14%, or 1 in 7 students) across recognized institutions. Across the region, sending money across borders stays expensive—for example, the World Bank put the average cost of sending USD 200 from South Africa to Zambia at 14.7% in Q3 2025.',
  source: { label: 'Zambia Higher Education Authority (NSD) & World Bank RPW', url: 'https://hea.org.zm/' },
  rows: [
    { area: 'Price', today: 'The cost is split between a transfer fee and a marked-up exchange rate—and CMA senders from Eswatini and Lesotho still pay high flat fees even with 1:1 parity to the rand.', plan: 'Every fee and FX margin on separate lines before anyone pays, with zero extra peg margin on SZL and LSL.' },
    { area: 'Arrival', today: 'Money often lands as cash at a counter when tuition, food, data and transport in Zambia are paid from a phone.', plan: 'Straight from local rails back home into MTN MoMo, Airtel Money, Zamtel or a Zambian bank account in Kwacha.' },
    { area: 'Access', today: 'Every corridor and agent asks for different paperwork, and students or families without full banking access can be shut out.', plan: 'Verification in tiers, so limits match what a person can show.' },
    { area: 'Universities', today: 'Zambian universities have no single way to accept cross-border fees from five neighbouring markets and match them to each student.', plan: 'One API to collect regionally, settle in ZMW and reconcile every payment to the right student number.' },
  ],
};

export const headings = {
  products: ['Built for home', 'and for campus.'],
  core: ['How one transfer', 'will work'],
  api: ['Know what lands in ZMW', 'before you send.'],
  apiSub: 'Choose a sending country and type an amount to see what arrives in Zambian Kwacha at our planned pricing. The draft API returns the same figures.',
  corridors: ['Where families send from'],
  corridorsSub: 'Five Southern African sending markets, one destination: Zambian Kwacha. Starting with Zimbabwe, families pay through the wallet or bank they already use—EcoCash, InnBucks and OneMoney (Zimbabwe); EFT and cards (South Africa); Orange Money and MyZaka (Botswana); MTN MoMo and eMali (Eswatini); and M-Pesa and EcoCash (Lesotho)—and students receive straight into MTN MoMo, Airtel Money, Zamtel or a Zambian bank.',
  cases: ['Where it helps first'],
  trust: ['How we plan to', 'protect your money'],
  closing: ['Tuition and upkeep', 'should take minutes,', 'not days.'],
  closingSub: 'We are still building. Tell us which route to Zambia you need most.',
};

export const sources = ['Bank', 'Card', 'Wallet'] as const;
export const destinations = ['MTN MoMo', 'Airtel Money', 'Zamtel', 'Bank'] as const;

export const corridorRows = [
  {
    code: 'ZW',
    origin: 'Zimbabwe',
    currency: 'USD / ZWG',
    fx: 'USD-settled / cross-rate to ZMW',
    rails: 'EcoCash, InnBucks, OneMoney, Bank',
    note: 'Launching first; majority of cross-border student transfers fund from USD wallets rather than local currency.',
    providers: 'ECOCASH, ONEMONEY, INNBUCKS, BANK',
  },
  {
    code: 'ZA',
    origin: 'South Africa',
    currency: 'ZAR',
    fx: 'Floating vs ZMW',
    rails: 'Bank / EFT, Card, Instant Wallet',
    note: 'High remittance friction; World Bank average cost on USD 200 to Zambia was 14.7% in Q3 2025.',
    providers: 'EFT, CARD, BANK',
  },
  {
    code: 'BW',
    origin: 'Botswana',
    currency: 'BWP',
    fx: 'Floating (crawling peg basket)',
    rails: 'Orange Money, MyZaka (Mascom), Smega, Bank',
    note: 'Stronger bank penetration; Orange Money leads mobile wallets.',
    providers: 'ORANGE_MONEY, MYZAKA, SMEGA, BANK',
  },
  {
    code: 'SZ',
    origin: 'Eswatini',
    currency: 'SZL',
    fx: '1:1 pegged to ZAR (CMA)',
    rails: 'MTN MoMo, Eswatini Mobile (eMali), Bank',
    note: 'Zero extra peg margin into ZAR before converting to ZMW—pure fee transparency.',
    providers: 'MTN_MOMO, EMALI, BANK',
  },
  {
    code: 'LS',
    origin: 'Lesotho',
    currency: 'LSL',
    fx: '1:1 pegged to ZAR (CMA)',
    rails: 'M-Pesa (Vodacom), EcoCash, Bank',
    note: 'Same CMA parity advantage as Eswatini; clean flat fee plus fast ZMW payout.',
    providers: 'MPESA, ECOCASH, BANK',
  },
] as const;

export const railNodes = [
  { id: 'collect', name: 'Collect', text: 'Funds arrive from a local bank, card or wallet in ZW, ZA, BW, SZ or LS.' },
  { id: 'fx', name: 'FX', text: 'One rate into ZMW is quoted, with the fee and FX margin on separate lines.' },
  { id: 'screen', name: 'Screen', text: 'KYC, AML and sanctions checks run in line, tiered by risk.' },
  { id: 'payout', name: 'Payout', text: 'Kwacha routes straight to MTN MoMo, Airtel Money, Zamtel or a Zambian bank.' },
] as const;

export const stages = [
  { id: 'collection', name: 'Collection', text: 'A parent or sponsor pays from a local bank, card or wallet in their home country.', record: 'received' },
  { id: 'fx', name: 'FX Conversion', text: 'One rate into Zambian Kwacha, with the fee and margin listed separately so nothing hides in the spread.', record: 'quoted' },
  { id: 'compliance', name: 'Compliance', text: 'KYC, AML and sanctions checks happen inside the transfer, sized to the risk.', record: 'screened' },
  { id: 'disbursement', name: 'Disbursement', text: 'Kwacha goes to MTN MoMo, Airtel Money, Zamtel or a bank in Zambia, designed to arrive in minutes.', record: 'paid' },
  { id: 'reconciliation', name: 'Reconciliation', text: 'A double-entry ledger matches every payment to the right student or customer account.', record: 'reconciled' },
  { id: 'disputes', name: 'Disputes', text: 'When something goes wrong, there is a clear path to reversal, with a timeline.', record: 'protected' },
] as const;

export const products = {
  connect: {
    name: 'Wulalo Connect',
    audience: 'For Zambian universities, schools, employers and platforms',
    text: 'Your student portal should be able to collect tuition from Zimbabwe, South Africa, Botswana, Eswatini and Lesotho without five separate providers. Connect is our planned API: one integration to collect locally across the region and settle in Kwacha.',
    points: ['Match every cross-border payment directly to a student ID', 'Hear about every change of status through webhooks', 'Quote, collect regionally and settle into ZMW through one contract'],
    cta: 'See the draft API',
  },
  wallet: {
    name: 'Wulalo Wallet',
    audience: 'For regional students living in Zambia',
    text: 'Money from home only helps if you can use it right away. The planned wallet receives transfers from home in Kwacha and moves it straight to MTN MoMo or Airtel Money for tuition, rent, food, data and transport.',
    points: ['Move money both ways with MTN MoMo and Airtel Money in Zambia', 'Spend controls, with optional parental limits linked to tuition', 'See the exact fee and margin on every transfer from home'],
    cta: 'See an example cost',
  },
};

export const useCases = [
  { id: 'schools', title: 'Universities & Colleges', text: 'Roughly 1 in 7 students in Zambia’s higher education system is an international student. Connect sits inside the student portal so families pay from home and finance teams know whose fee just landed.' },
  { id: 'payroll', title: 'Sponsors & Regional Payroll', text: 'Sending monthly stipends, scholarships or contract pay across Southern Africa one counter at a time is slow. Connect would send the whole batch straight into Zambian mobile money with an audit trail.' },
  { id: 'market', title: 'Fintechs & Marketplaces', text: 'Refunds and supplier payouts into Zambia should not need a separate integration for every sending market. One planned API covers all five source corridors.' },
] as const;

export const protections = [
  { title: 'A record that can’t be rewritten', text: 'Every movement on a customer ledger will leave a permanent audit trail.' },
  { title: 'Your money kept apart', text: 'Customer funds are to be held in safeguarding bank accounts and reconciled daily.' },
  { title: 'Checks sized to the risk', text: 'Verification level will set the limits, so students and families are not shut out.' },
  { title: 'Works with the wallet you have', text: 'The goal is for Kwacha to move both ways with MTN MoMo and Airtel Money in Zambia.' },
];

export const disclaimer =
  'Wulalo is an idea in progress and is not yet a live service. Features are plans, and rates, fees, transfer records and API responses are examples. Enrollment figures reflect Zambia’s Higher Education Authority National Student Database (26,503 foreign students of ~189,840 active enrolments). No money moves from this site.';

export const waitlist = {
  lines: ['Tell us where', 'you send from.'],
  sub: 'Join the waiting list and pick the route you need to Zambia. It helps us decide which sending market to open after Zimbabwe.',
  roles: ['Student in Zambia', 'Parent or sponsor', 'University or school', 'Developer or business'],
  routes: [
    'Zimbabwe to Zambia (USD / ZWG → ZMW) — First route',
    'South Africa to Zambia (ZAR → ZMW)',
    'Botswana to Zambia (BWP → ZMW)',
    'Eswatini to Zambia (SZL → ZMW)',
    'Lesotho to Zambia (LSL → ZMW)',
  ],
  consent: 'We only use your email to tell you about Wulalo\u2019s launch.',
};
