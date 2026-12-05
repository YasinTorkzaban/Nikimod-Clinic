import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { createSession } from '@/lib/auth';
import { toEn, isPhone, fail, ok } from '@/lib/utils';

export async function POST(req) {
  const body = await req.json().catch(() => ({}));
  const name = String(body.name || '').trim();
  const phone = toEn(body.phone).trim();
  const password = String(body.password || '');

  if (name.length < 3) return fail('نام را کامل وارد کنید');
  if (!isPhone(phone)) return fail('شماره موبایل معتبر نیست (مثل 09123456789)');
  if (password.length < 4) return fail('رمز عبور حداقل ۴ کاراکتر باشد');

  const exists = await prisma.user.findUnique({ where: { phone } });
  if (exists) return fail('با این شماره قبلاً ثبت‌نام شده است', 409);

  const user = await prisma.user.create({
    data: { name, phone, password: await bcrypt.hash(password, 10) },
  });

  // log them in right away so they don't have to type it all again
  await createSession({ role: 'user', id: user.id, name: user.name, phone: user.phone });
  return ok();
}
