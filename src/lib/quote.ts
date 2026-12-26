/** Illustrative pricing for sending into Zambia (ZMW). Replace rates with live quotes from your FX provider. */
export const RATE = 1.22; // ZMW per 1 ZAR, mid-market, December 2026
export const FEE_PCT = 0.02;
export const FX_MARGIN_PCT = 0.01;
export const TYPICAL_COST_PCT = 0.1; // typical all-in cost, South Africa to Zambia

export type CorridorCode = 'ZA' | 'ZW' | 'BW' | 'SZ' | 'LS';

export interface CorridorConfig {
  code: CorridorCode;
  name: string;
  currency: string;
  symbol: string;
  /** Illustrative mid-market rate: ZMW received per 1 unit of source currency. */
  rate: number;
  fxMarginPct: number;
  typicalCostPct: number;
  isCma: boolean;
  fxLabel: string;
  defaultSend: number;
  chips: readonly number[];
  sliderMin: number;
  sliderMax: number;
  sliderStep: number;
  sampleProvider: string;
  sampleMsisdn: string;
  providers: readonly string[];
  comparisonNote: string;
}

export const CORRIDORS: Record<CorridorCode, CorridorConfig> = {
  ZA: {
    code: 'ZA',
    name: 'South Africa',
    currency: 'ZAR',
    symbol: 'R',
    rate: 1.22,
    fxMarginPct: FX_MARGIN_PCT,
    typicalCostPct: 0.1,
    isCma: false,
    fxLabel: 'Floating vs ZMW',
    defaultSend: 2000,
    chips: [500, 2000, 5000, 10000],
    sliderMin: 100,
    sliderMax: 20000,
    sliderStep: 100,
    sampleProvider: 'EFT',
    sampleMsisdn: '+27820000000',
    providers: ['EFT', 'CARD', 'BANK'],
    comparisonNote: 'Planned pricing and an example mid-market rate, not a quote. Assumes a 10% all-in cost from South Africa to Zambia; providers vary. The World Bank average on this route was higher, at 14.7% for USD 200 in Q3 2025.',
  },
  ZW: {
    code: 'ZW',
    name: 'Zimbabwe',
    currency: 'USD',
    symbol: '$',
    rate: 22.18,
    fxMarginPct: FX_MARGIN_PCT,
    typicalCostPct: 0.1,
    isCma: false,
    fxLabel: 'USD-settled / cross-rate to ZMW',
    defaultSend: 100,
    chips: [50, 100, 250, 500],
    sliderMin: 20,
    sliderMax: 1000,
    sliderStep: 10,
    sampleProvider: 'ECOCASH',
    sampleMsisdn: '+263770000000',
    providers: ['ECOCASH', 'ONEMONEY', 'INNBUCKS', 'BANK'],
    comparisonNote: 'Planned first route. Illustrative USD → ZMW rate, not a quote. Most cross-border student transfers from Zimbabwe fund in USD rather than ZWG; sourceCurrency accepts either.',
  },
  BW: {
    code: 'BW',
    name: 'Botswana',
    currency: 'BWP',
    symbol: 'P',
    rate: 1.65,
    fxMarginPct: FX_MARGIN_PCT,
    typicalCostPct: 0.1,
    isCma: false,
    fxLabel: 'Floating (crawling peg basket)',
    defaultSend: 1500,
    chips: [500, 1500, 3000, 6000],
    sliderMin: 100,
    sliderMax: 15000,
    sliderStep: 100,
    sampleProvider: 'ORANGE_MONEY',
    sampleMsisdn: '+26771000000',
    providers: ['ORANGE_MONEY', 'MYZAKA', 'SMEGA', 'BANK'],
    comparisonNote: 'Planned pricing and an example BWP → ZMW rate, not a quote. Botswana has stronger bank penetration, with Orange Money leading mobile wallets.',
  },
  SZ: {
    code: 'SZ',
    name: 'Eswatini',
    currency: 'SZL',
    symbol: 'E',
    rate: 1.22,
    fxMarginPct: FX_MARGIN_PCT,
    typicalCostPct: 0.1,
    isCma: true,
    fxLabel: '1:1 pegged to ZAR (CMA)',
    defaultSend: 2000,
    chips: [500, 2000, 5000, 10000],
    sliderMin: 100,
    sliderMax: 20000,
    sliderStep: 100,
    sampleProvider: 'MTN_MOMO',
    sampleMsisdn: '+26876000000',
    providers: ['MTN_MOMO', 'EMALI', 'BANK'],
    comparisonNote: 'Eswatini sits inside the Common Monetary Area (CMA), so SZL is pegged 1:1 to ZAR. Wulalo charges 0.00 extra peg margin on SZL → ZAR—only the single transparent transfer fee and ZMW conversion margin.',
  },
  LS: {
    code: 'LS',
    name: 'Lesotho',
    currency: 'LSL',
    symbol: 'M',
    rate: 1.22,
    fxMarginPct: FX_MARGIN_PCT,
    typicalCostPct: 0.1,
    isCma: true,
    fxLabel: '1:1 pegged to ZAR (CMA)',
    defaultSend: 2000,
    chips: [500, 2000, 5000, 10000],
    sliderMin: 100,
    sliderMax: 20000,
    sliderStep: 100,
    sampleProvider: 'MPESA',
    sampleMsisdn: '+26658000000',
    providers: ['MPESA', 'ECOCASH', 'BANK'],
    comparisonNote: 'Lesotho sits inside the Common Monetary Area (CMA), so LSL is pegged 1:1 to ZAR. Wulalo charges 0.00 extra peg margin on LSL → ZAR—only the single transparent transfer fee and ZMW conversion margin.',
  },
};

export const CORRIDOR_LIST: CorridorConfig[] = [
  CORRIDORS.ZW,
  CORRIDORS.ZA,
  CORRIDORS.BW,
  CORRIDORS.SZ,
  CORRIDORS.LS,
];

const cents = (n: number) => Math.round(n * 100) / 100;

export function quote(send: number, code: CorridorCode = 'ZW') {
  const c = CORRIDORS[code] ?? CORRIDORS.ZW;
  const fee = cents(send * FEE_PCT);
  const margin = cents(send * c.fxMarginPct);
  const converted = cents(send - fee - margin);
  const receive = cents(converted * c.rate);
  const typicalCost = cents(send * c.typicalCostPct);
  const typicalReceive = cents((send - typicalCost) * c.rate);
  return {
    send,
    fee,
    margin,
    converted,
    receive,
    typicalCost,
    typicalReceive,
    extra: cents(receive - typicalReceive),
    corridor: c,
  };
}

const fmt = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const amount = (n: number) => fmt.format(n);
export const zar = (n: number) => `R${fmt.format(n)}`;
export const usd = (n: number) => `$${fmt.format(n)}`;
export const zmw = (n: number) => `K${fmt.format(n)}`;
export const formatSource = (n: number, code: CorridorCode) => `${(CORRIDORS[code] ?? CORRIDORS.ZA).symbol}${fmt.format(n)}`;
