import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { fail, ok } from '@/lib/utils';

// admin confirms or cancels an appointment
export async function PATCH(req, { params }) {
  const session = await getSession();
  if (session?.role !== 'admin') return fail('دسترسی ندارید', 401);

  const { status } = await req.json().catch(() => ({}));
  if (!['CONFIRMED', 'CANCELED'].includes(status)) return fail('وضعیت نامعتبر است');

  const { id: rawId } = await params; // params is a promise in next 15+
  const id = Number(rawId);
  const current = await prisma.appointment.findUnique({ where: { id } });
  if (!current) return fail('نوبت پیدا نشد', 404);
  if (current.status === 'CANCELED') return fail('نوبت لغوشده قابل تغییر نیست');

  // clearing slotKey on cancel is what frees the hour for someone else
  const data = status === 'CANCELED' ? { status, slotKey: null } : { status };
  await prisma.appointment.update({ where: { id }, data });
  return ok();
}
