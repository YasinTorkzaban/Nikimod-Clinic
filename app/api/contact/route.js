import { prisma } from '@/lib/prisma';
import { fail, ok } from '@/lib/utils';

export async function POST(req) {
  const b = await req.json().catch(() => ({}));
  const name = String(b.name || '').trim();
  const contact = String(b.contact || '').trim();
  const text = String(b.text || '').trim();

  if (!name || !contact || text.length < 5) return fail('لطفاً همه فیلدها را پر کنید');
  if (text.length > 2000) return fail('پیام خیلی طولانی است');

  await prisma.message.create({ data: { name, contact, text } });
  return ok();
}
