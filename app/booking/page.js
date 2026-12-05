import BookingForm from '@/components/BookingForm';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'رزرو نوبت | نیکیمد' };

export default async function Booking() {
  const services = await prisma.service.findMany({ orderBy: { id: 'asc' } });
  const s = await getSession();
  // logged-in users get their name/phone prefilled
  const user = s?.role === 'user' ? { name: s.name, phone: s.phone } : null;

  return <BookingForm services={services} user={user} />;
}
