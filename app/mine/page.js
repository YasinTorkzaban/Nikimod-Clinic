import Link from 'next/link';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { STATUS, fd, fa } from '@/lib/format';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'نوبت‌های من | نیکیمد' };

export default async function Mine() {
  const s = await getSession();
  if (!s) redirect('/login');
  if (s.role === 'admin') redirect('/admin');

  // also match by phone, so bookings made as a guest before signing up show up too
  const items = await prisma.appointment.findMany({
    where: { OR: [{ userId: s.id }, { phone: s.phone }] },
    orderBy: [{ date: 'desc' }, { time: 'asc' }],
    include: { service: true },
  });

  return (
    <section>
      <h2>نوبت‌های من</h2>
      {items.length === 0 ? (
        <p>هنوز نوبتی ثبت نکرده‌اید.</p>
      ) : (
        <div className="grid">
          {items.map((a) => {
            const [label, cls] = STATUS[a.status] || ['-', ''];
            return (
              <div className="card" key={a.id}>
                <span className={'tag ' + cls}>{label}</span>
                <h3 style={{ margin: '8px 0 0' }}>{a.service.name}</h3>
                <p style={{ margin: 0 }}>
                  {fd(a.date)} · {fa(a.time)}
                </p>
                <p style={{ margin: 0, fontSize: '.8rem' }}>کد: {a.code}</p>
              </div>
            );
          })}
        </div>
      )}
      <br />
      <Link href="/booking" className="btn">
        رزرو نوبت جدید
      </Link>
    </section>
  );
}
