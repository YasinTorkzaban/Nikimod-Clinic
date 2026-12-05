// shared helpers, used on both server and client so no node-only stuff in here

export const TIMES = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];

// [label, css class]
export const STATUS = {
  PENDING: ['در انتظار', 't1'],
  CONFIRMED: ['تأیید شده', 't2'],
  CANCELED: ['لغو شده', 't3'],
};

// 12:00 -> ۱۲:۰۰
export const fa = (s) => String(s).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);

// we store gregorian dates but show jalali. the T12:00 avoids timezone off-by-one
export const fd = (d) =>
  new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
  }).format(new Date(d + 'T12:00'));

// next n days as "YYYY-MM-DD". only call this inside useEffect, otherwise
// server and browser can disagree about "today" and react complains
export function getDays(n = 7) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    out.push(`${d.getFullYear()}-${m}-${day}`);
  }
  return out;
}
