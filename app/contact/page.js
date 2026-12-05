import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ContactForm from '@/components/ContactForm';

export const metadata = { title: 'ارتباط با ما | نیکیمد' };

export default function Contact() {
  return (
    <section>
      <h2>ارتباط با ما</h2>
      <div className="two">
        <Reveal>
          {/* placeholder info, put the real address/phone here */}
          <div className="card row" style={{ marginBottom: 14 }}>
            <Icon name="pin" size={22} />
            تهران، ایران
          </div>
          <div className="card row" style={{ marginBottom: 14 }}>
            <Icon name="phone" size={22} />
            ۰۹۳۰۰۳۸۱۰۸۷
          </div>
          <div className="card row">
            <Icon name="clock" size={22} />
            شنبه تا چهارشنبه، ۹ تا ۱۸
          </div>
        </Reveal>
        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
