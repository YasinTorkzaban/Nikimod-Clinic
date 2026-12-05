import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const services = await prisma.service.findMany({ orderBy: { id: 'asc' } });

  return (
    <>
      <div className="hero">
        <div className="blob b1" />
        <div className="blob b2" />
        <h1>
          زیبایی طبیعی شما،
          <br />
          هدف نیکیمد
        </h1>
        <p style={{ maxWidth: 520, margin: '0 auto 24px' }}>
          با تیم متخصص و تجهیزات مدرن، مراقبتی آرام و حرفه‌ای برای پوست و زیبایی شما فراهم می‌کنیم.
        </p>
        <Link href="/booking" className="btn">
          رزرو نوبت آنلاین
        </Link>{' '}
        <Link href="/about" className="btn o">
          بیشتر بدانید
        </Link>
        <div className="stats">
          <div>
            <b>+۸ سال</b>سابقه
          </div>
          <div>
            <b>+۵۰۰۰</b>مراجع راضی
          </div>
          <div>
            <b>۱۲</b>متخصص
          </div>
        </div>
      </div>

      <section>
        <Reveal>
          <h2>خدمات ما</h2>
        </Reveal>
        <div className="grid">
          {services.map((s, i) => (
            <Reveal key={s.id} className="card" delay={i * 80}>
              <span className="ic">
                <Icon name={s.icon} size={34} />
              </span>
              <h3 style={{ margin: '8px 0 0' }}>{s.name}</h3>
              <p style={{ margin: 0 }}>مدت: {s.duration}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section style={{ textAlign: 'center' }}>
        <Reveal>
          <div className="box" style={{ maxWidth: 700, background: 'linear-gradient(135deg,var(--g2),var(--b2))' }}>
            <h2>نوبت خود را همین حالا بگیرید</h2>
            <Link href="/booking" className="btn">
              شروع رزرو
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
