import { type quote } from '../lib/quote';

type Q = ReturnType<typeof quote>;
export const tabs = ['Create Transfer', 'Quote FX', 'Webhook'] as const;
export type Tab = (typeof tabs)[number];
const n = (v: number) => v.toFixed(2);

export const snippets: Record<Tab, (q: Q) => string> = {
  'Create Transfer': (q) => `POST /v1/transfers
Authorization: Bearer sk_test_...
Idempotency-Key: fees-term1-0042

{
  "quoteId": "qt_7Hc2",
  "endToEndId": "FEES-T1-0042",
  "instructedAmount": {
    "currency": "${q.corridor.currency}", "amount": "${n(q.send)}"
  },
  "targetCurrency": "ZMW",
  "chargeBearer": "CRED", // net amount converted
  "debtor": {
    "name": "Tendai M.", "country": "${q.corridor.code}",
    "provider": "${q.corridor.sampleProvider}"
  },
  "creditor": { "name": "Chipo B.", "country": "ZM" },
  "creditorAccount": {
    "type": "mobile_money",
    "provider": "MTN_MOMO",
    "msisdn": "+260960000000"
  },
  "purpose": "EDUC",
  "remittanceInformation": "UNZA Term 1 tuition"
}`,
  'Quote FX': (q) => `POST /v1/quotes

{
  "source": { "currency": "${q.corridor.currency}", "amount": "${n(q.send)}" },
  "sourceCountry": "${q.corridor.code}",
  "targetCurrency": "ZMW",
  "chargeBearer": "CRED"
}

// 200 OK
{
  "quoteId": "qt_7Hc2",
  "midRate": "${q.corridor.rate.toFixed(4)}",${q.corridor.isCma ? ' // 1:1 CMA peg to ZAR' : ''}
  "fee":      { "currency": "${q.corridor.currency}", "amount": "${n(q.fee)}" },
  "fxMargin": { "currency": "${q.corridor.currency}", "amount": "${n(q.margin)}" },${q.corridor.isCma ? ' // 0.00 peg margin' : ''}
  "convertedAmount": { "currency": "${q.corridor.currency}", "amount": "${n(q.converted)}" },
  "recipientGets": {
    "currency": "ZMW", "amount": "${n(q.receive)}"
  },
  "expiresInSeconds": 60
}`,
  Webhook: (q) => `POST https://portal.university.zm/webhooks/wulalo
Wulalo-Signature: t=...,v1=...

{
  "type": "transfer.paid",
  "data": {
    "transferId": "tr_8f3a",
    "endToEndId": "FEES-T1-0042",
    "status": "paid",
    "sourceCountry": "${q.corridor.code}",
    "sourceCurrency": "${q.corridor.currency}",
    "paidAmount": {
      "currency": "ZMW", "amount": "${n(q.receive)}"
    },
    "payoutRail": "MTN_MOMO",
    "reconciliation": { "account": "student-0042" }
  }
}`,
};
