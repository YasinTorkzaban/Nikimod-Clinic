import { redirect } from 'next/navigation';
import AdminPanel from '@/components/AdminPanel';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'پنل مدیریت | نیکیمد' };

export default async function Admin() {
  const s = await getSession();
  if (s?.role !== 'admin') redirect('/login');

  const [apps, blocked] = await Promise.all([
    prisma.appointment.findMany({ orderBy: [{ date: 'asc' }, { time: 'asc' }], include: { service: true } }),
    prisma.blockedSlot.findMany(),
  ]);

  // flatten to plain objects, Date objects can't be passed to client components
  const appointments = apps.map((a) => ({
    id: a.id,
    code: a.code,
    name: a.name,
    phone: a.phone,
    service: a.service.name,
    date: a.date,
    time: a.time,
    status: a.status,
  }));

  return <AdminPanel appointments={appointments} blocked={blocked.map((b) => `${b.date}_${b.time}`)} />;
}
