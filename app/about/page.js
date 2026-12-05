import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';

export const metadata = { title: 'درباره ما | نیکیمد' };

const values = [
  ['award', 'کیفیت'],
  ['shield', 'ایمنی'],
  ['heart', 'آرامش'],
  ['flask', 'تخصص'],
];

export default function About() {
  return (
    <section>
      <div className="two">
        <Reveal>
          <h2>درباره نیکیمد</h2>
          <p>
            کلینیک نیکیمد با هدف ارائه خدمات زیبایی ایمن و مطمئن راه‌اندازی شد. ما معتقدیم زیبایی واقعی از سلامت
            پوست شروع می‌شود.
          </p>
          <p>تیم ما شامل پزشکان و کارشناسان باتجربه است که با دستگاه‌های روز دنیا کار می‌کنند.</p>
        </Reveal>
        <div className="grid">
          {values.map(([icon, label], i) => (
            <Reveal key={icon} className="card" delay={i * 100}>
              <span className="ic">
                <Icon name={icon} size={34} />
              </span>
              <h3 style={{ margin: 0 }}>{label}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
