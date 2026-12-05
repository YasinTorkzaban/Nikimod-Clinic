import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { TIMES } from '@/lib/format';
import { DATE_RE, fail, ok } from '@/lib/utils';

// block an hour, or unblock it if it's already blocked
export async function POST(req) {
  const session = await getSession();
  if (session?.role !== 'admin') return fail('دسترسی ندارید', 401);

  const { date, time } = await req.json().catch(() => ({}));
  if (!DATE_RE.test(date || '') || !TIMES.includes(time)) return fail('ورودی نامعتبر است');

  // can't block an hour that someone already booked
  const booked = await prisma.appointment.findFirst({
    where: { date, time, status: { not: 'CANCELED' } },
  });
  if (booked) return fail('این ساعت رزرو شده است', 409);

  const existing = await prisma.blockedSlot.findUnique({ where: { date_time: { date, time } } });
  if (existing) {
    await prisma.blockedSlot.delete({ where: { id: existing.id } });
  } else {
    await prisma.blockedSlot.create({ data: { date, time } });
  }
  return ok({ blocked: !existing });
}
