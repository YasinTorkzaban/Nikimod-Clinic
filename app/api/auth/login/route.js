import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { createSession } from '@/lib/auth';
import { toEn, fail, ok } from '@/lib/utils';

export async function POST(req) {
  const { role, username, password } = await req.json().catch(() => ({}));

  if (role === 'admin') {
    // single admin, credentials live in env vars
    const good =
      process.env.ADMIN_PASS && username === process.env.ADMIN_USER && password === process.env.ADMIN_PASS;
    if (!good) return fail('نام کاربری یا رمز اشتباه است', 401);

    await createSession({ role: 'admin', name: 'مدیر' });
    return ok();
  }

  const phone = toEn(username).trim();
  const user = await prisma.user.findUnique({ where: { phone } });
  const match = user && (await bcrypt.compare(String(password || ''), user.password));
  // same message for "no such user" and "wrong password" on purpose
  if (!match) return fail('شماره موبایل یا رمز اشتباه است', 401);

  await createSession({ role: 'user', id: user.id, name: user.name, phone: user.phone });
  return ok();
}
