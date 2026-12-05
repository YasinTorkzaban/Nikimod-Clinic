'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import { TIMES, getDays, fd, fa } from '@/lib/format';

export default function BookingForm({ services, user }) {
  const [days, setDays] = useState([]);
  const [day, setDay] = useState('');
  const [time, setTime] = useState('');
  const [taken, setTaken] = useState([]); // hours that are already gone for the chosen day
  const [serviceId, setServiceId] = useState('');
  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [msg, setMsg] = useState('');
  const [done, setDone] = useState(null);
  const [loading, setLoading] = useState(false);

  // days are computed in the browser, see the note in lib/format.js
  useEffect(() => {
    const d = getDays();
    setDays(d);
    setDay(d[0]);
  }, []);

  // every time the day changes, ask the server which hours are free
  useEffect(() => {
    if (!day) return;
    setTime('');
    loadTaken(day);
  }, [day]);

  async function loadTaken(d) {
    try {
      const res = await fetch('/api/slots?date=' + d);
      const j = await res.json();
      setTaken(j.taken || []);
    } catch {
      setTaken([]);
    }
  }

  async function submit() {
    setMsg('');
    if (!serviceId || !day || !time || !name.trim() || !phone.trim()) {
      return setMsg('لطفاً همه موارد را کامل کنید');
    }
    setLoading(true);
    const res = await fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ serviceId: Number(serviceId), date: day, time, name, phone }),
    });
    const j = await res.json().catch(() => ({}));
    setLoading(false);

    if (!res.ok) {
      setMsg(j.error || 'خطا در ثبت نوبت');
      if (res.status === 409) {
        // somebody beat us to it, refresh the hours
        setTime('');
        loadTaken(day);
      }
      return;
    }
    setDone(j);
  }

  if (done) {
    return (
      <section>
        <div className="box ok">
          <div style={{ color: 'var(--g)' }}>
            <Icon name="check" size={64} />
          </div>
          <h2>نوبت شما ثبت شد</h2>
          <p>کد پیگیری شما:</p>
          <div className="code">{done.code}</div>
          <p>
            {done.service} · {fd(done.date)} · ساعت {fa(done.time)}
          </p>
          <Link href="/" className="btn">
            بازگشت به خانه
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section>
      <h2>رزرو نوبت</h2>
      <div className="box">
        <div className="lbl">۱. خدمت مورد نظر</div>
        <select value={serviceId} onChange={(e) => setServiceId(e.target.value)}>
          <option value="">انتخاب کنید...</option>
          {services.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <div className="lbl">۲. روز</div>
        <div className="chips">
          {days.map((d) => (
            <div key={d} className={'chip' + (day === d ? ' sel' : '')} onClick={() => setDay(d)}>
              {fd(d)}
            </div>
          ))}
        </div>

        <div className="lbl">۳. ساعت</div>
        <div className="chips">
          {TIMES.map((t) => (
            <div
              key={t}
              className={'chip' + (time === t ? ' sel' : '') + (taken.includes(t) ? ' dis' : '')}
              onClick={() => setTime(t)}
            >
              {fa(t)}
            </div>
          ))}
        </div>

        <div className="lbl">۴. اطلاعات شما</div>
        <input placeholder="نام و نام خانوادگی" value={name} onChange={(e) => setName(e.target.value)} />
        <input
          placeholder="شماره موبایل"
          inputMode="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        {msg && <div className="err">{msg}</div>}
        <button className="btn" style={{ width: '100%' }} disabled={loading} onClick={submit}>
          {loading ? 'در حال ثبت...' : 'ثبت نوبت'}
        </button>
        {!user && (
          <p style={{ fontSize: '.85rem', textAlign: 'center', marginBottom: 0 }}>
            بدون ورود هم می‌توانید رزرو کنید.
          </p>
        )}
      </div>
    </section>
  );
}
