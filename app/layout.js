import './globals.css';
import Navbar from '@/components/Navbar';
import { getSession } from '@/lib/auth';


export const metadata = {
  title: 'نیکیمد | Nikimod',
  description: 'کلینیک زیبایی نیکیمد - رزرو نوبت آنلاین',
};

export default async function RootLayout({ children }) {
  const s = await getSession();
  // only pass what the navbar needs, no reason to send the whole token payload
  const session = s ? { role: s.role, name: s.name } : null;

  return (
    <html lang="fa" dir="rtl">
      <body>
        <Navbar session={session} />
        <main>{children}</main>
        <footer>© کلینیک زیبایی نیکیمد (Nikimod)</footer>
      </body>
    </html>
  );
}
