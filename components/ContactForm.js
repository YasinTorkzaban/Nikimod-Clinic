'use client';
import { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', contact: '', text: '' });
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setMsg('');
    setLoading(true);
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const j = await res.json().catch(() => ({}));
    setLoading(false);
    if (!res.ok) return setMsg(j.error || 'خطا در ارسال پیام');
    setSent(true);
    setForm({ name: '', contact: '', text: '' });
  }

  if (sent) {
    return (
      <div className="box ok">
        <h3>پیام شما ارسال شد</h3>
        <p>به‌زودی با شما تماس می‌گیریم.</p>
        <button className="btn o" onClick={() => setSent(false)}>
          ارسال پیام جدید
        </button>
      </div>
    );
  }

  return (
    <form className="box" onSubmit={submit}>
      <input placeholder="نام شما" value={form.name} onChange={set('name')} />
      <input placeholder="ایمیل یا شماره تماس" value={form.contact} onChange={set('contact')} />
      <textarea rows={4} placeholder="پیام شما" value={form.text} onChange={set('text')} />
      {msg && <div className="err">{msg}</div>}
      <button className="btn" disabled={loading}>
        {loading ? 'در حال ارسال...' : 'ارسال پیام'}
      </button>
    </form>
  );
}
