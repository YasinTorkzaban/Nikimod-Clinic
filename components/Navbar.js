'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Icon from './Icon';

export default function Navbar({ session }) {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  // close the mobile menu after navigating
  useEffect(() => setOpen(false), [path]);

  const links = [
    ['/', 'صفحه اصلی'],
    ['/about', 'درباره ما'],
    ['/contact', 'ارتباط با ما'],
    ['/booking', 'رزرو نوبت'],
  ];
  if (session) {
    links.push(session.role === 'admin' ? ['/admin', 'پنل مدیریت'] : ['/mine', 'نوبت‌های من']);
  }

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
    router.refresh(); // so the server layout re-reads the cookie
  }

  return (
    <nav>
      <Link href="/" className="logo">
        <Icon name="logo" size={26} />
        نیکیمد <span className="en">Nikimod</span>
      </Link>

      <button className="burger" aria-label="menu" onClick={() => setOpen(!open)}>
        <span />
        <span />
        <span />
      </button>

      <div className={'links' + (open ? ' open' : '')}>
        {links.map(([href, label]) => (
          <Link key={href} href={href} className={path === href ? 'act' : ''}>
            {label}
          </Link>
        ))}
        {session ? (
          <a role="button" onClick={logout}>
            خروج
          </a>
        ) : (
          <Link href="/login" className={path === '/login' ? 'act' : ''}>
            ورود
          </Link>
        )}
      </div>
    </nav>
  );
}
