'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { TIMES, STATUS, getDays, fd, fa } from '@/lib/format';

export default function AdminPanel({ appointments, blocked }) {
  const router = useRouter();
  const [days, setDays] = useState([]);
  const [day, setDay] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    const d = getDays();
    setDays(d);
    setDay(d[0]);
  }, []);

  // quick lookups so the hour grid doesn't loop over everything for each button
  const booked = new Set(appointments.filter((a) => a.status !== 'CANCELED').map((a) => `${a.date}_${a.time}`));
  const blockedSet = new Set(blocked);

  function say(m) {
    setToast(m);
    setTimeout(() => setToast(''), 2200);
  }

  async function toggleSlot(time) {
    if (booked.has(`${day}_${time}`)) return say('این ساعت رزرو شده است');
    const res = await fetch('/api/admin/slots', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date: day, time }),
    });
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      return say(j.error || 'خطا');
    }
    router.refresh(); // re-runs the server page so props are fresh
  }

  async function setStatus(id, status) {
    const res = await fetch('/api/admin/appointments/' + id, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      return say(j.error || 'خطا');
    }
    say('وضعیت تغییر کرد');
    router.refresh();
  }

  return (
    <section>
      <h2>پنل مدیریت</h2>

      <div className="card" style={{ marginBottom: 22 }}>
        <div className="lbl">برنامه روز (برای مسدود/آزاد کردن ساعت کلیک کنید)</div>
        <div className="chips">
          {days.map((d) => (
            <div key={d} className={'chip' + (day === d ? ' sel' : '')} onClick={() => setDay(d)}>
              {fd(d)}
            </div>
          ))}
        </div>
        <div className="chips">
          {TIMES.map((t) => {
            const isBooked = booked.has(`${day}_${t}`);
            const isBlocked = blockedSet.has(`${day}_${t}`);
            return (
              <div
                key={t}
                className={'chip' + (isBooked ? ' sel' : isBlocked ? ' blk' : '')}
                onClick={() => toggleSlot(t)}
              >
                {fa(t)} · {isBooked ? 'پر' : isBlocked ? 'مسدود' : 'خالی'}
              </div>
            );
          })}
        </div>
      </div>

      <h3>همه رزروها</h3>
      <div className="tw">
        <table>
          <thead>
            <tr>
              <th>کد</th>
              <th>نام</th>
              <th>موبایل</th>
              <th>خدمت</th>
              <th>زمان</th>
              <th>وضعیت</th>
              <th>عملیات</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((a) => {
              const [label, cls] = STATUS[a.status] || ['-', ''];
              return (
                <tr key={a.id}>
                  <td data-l="کد">{a.code}</td>
                  <td data-l="نام">{a.name}</td>
                  <td data-l="موبایل">{fa(a.phone)}</td>
                  <td data-l="خدمت">{a.service}</td>
                  <td data-l="زمان">
                    {fd(a.date)} {fa(a.time)}
                  </td>
                  <td data-l="وضعیت">
                    <span className={'tag ' + cls}>{label}</span>
                  </td>
                  <td data-l="عملیات">
                    {a.status === 'PENDING' && (
                      <button className="btn s" onClick={() => setStatus(a.id, 'CONFIRMED')}>
                        تأیید
                      </button>
                    )}{' '}
                    {a.status !== 'CANCELED' && (
                      <button className="btn s o" onClick={() => setStatus(a.id, 'CANCELED')}>
                        لغو
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {appointments.length === 0 && <p>هنوز رزروی ثبت نشده است.</p>}
      </div>

      <div id="toast" className={toast ? 'on' : ''}>
        {toast}
      </div>
    </section>
  );
}
