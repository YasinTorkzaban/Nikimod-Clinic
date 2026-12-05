import { prisma } from '@/lib/prisma';
import { DATE_RE, fail } from '@/lib/utils';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// GET /api/slots?date=2026-12-05  ->  { taken: ["10:00", "14:00"] }
export async function GET(req) {
  const date = new URL(req.url).searchParams.get('date') || '';
  if (!DATE_RE.test(date)) return fail('تاریخ معتبر نیست');

  const [appointments, blocked] = await Promise.all([
    prisma.appointment.findMany({
      where: { date, status: { not: 'CANCELED' } },
      select: { time: true },
    }),
    prisma.blockedSlot.findMany({ where: { date }, select: { time: true } }),
  ]);

  // the booking page doesn't care why an hour is unavailable, just that it is
  const taken = [...appointments, ...blocked].map((x) => x.time);
  return NextResponse.json({ taken });
}
