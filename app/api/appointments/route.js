import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { TIMES } from '@/lib/format';
import { toEn, isPhone, makeCode, DATE_RE, fail } from '@/lib/utils';
import { NextResponse } from 'next/server';

export async function POST(req) {
  const body = await req.json().catch(() => null);
  if (!body) return fail('درخواست نامعتبر است');

  const serviceId = Number(body.serviceId);
  const { date, time } = body;
  const name = String(body.name || '').trim();
  const phone = toEn(body.phone).trim();

  // never trust what the browser sends, check everything again here
  if (name.length < 3) return fail('نام را کامل وارد کنید');
  if (!isPhone(phone)) return fail('شماره موبایل معتبر نیست (مثل 09123456789)');
  if (!DATE_RE.test(date || '') || !TIMES.includes(time)) return fail('زمان انتخاب‌شده معتبر نیست');

  const service = await prisma.service.findUnique({ where: { id: serviceId } });
  if (!service) return fail('خدمت انتخاب‌شده وجود ندارد');

  const blocked = await prisma.blockedSlot.findUnique({ where: { date_time: { date, time } } });
  if (blocked) return fail('این ساعت در دسترس نیست', 409);

  // if they're logged in as a user, attach the booking to their account
  const session = await getSession();
  const userId = session?.role === 'user' ? session.id : null;

  try {
    const a = await prisma.appointment.create({
      data: { code: makeCode(), name, phone, date, time, serviceId, userId, slotKey: `${date}_${time}` },
      include: { service: true },
    });
    return NextResponse.json({ code: a.code, service: a.service.name, date: a.date, time: a.time });
  } catch (e) {
    // P2002 = unique constraint failed, so someone else got this hour first
    if (e.code === 'P2002') return fail('این ساعت همین الان رزرو شد، ساعت دیگری انتخاب کنید', 409);
    console.error(e);
    return fail('خطای سرور، دوباره تلاش کنید', 500);
  }
}
