'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const router = useRouter();

  // two roles on purpose: `tab` moves the sliding pill right away,
  // `role` changes the fields only after the fade-out is done
  const [tab, setTab] = useState('user');
  const [role, setRole] = useState('user');
  const [fading, setFading] = useState(false);
  const [reg, setReg] = useState(false); // register mode (users only)

  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function pick(r) {
    if (r === tab) return;
    setTab(r);
    setFading(true);
    setError('');
    setTimeout(() => {
      setRole(r);
      setReg(false);
      setName('');
      setUsername('');
      setPassword('');
      setFading(false);
    }, 200);
  }

  async function submit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    let url = '/api/auth/login';
    let body = { role, username, password };
    if (role === 'user' && reg) {
      url = '/api/auth/register';
      body = { name, phone: username, password };
    }

    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const j = await res.json().catch(() => ({}));
    setLoading(false);
    if (!res.ok) return setError(j.error || 'خطا در ورود');

    router.push(role === 'admin' ? '/admin' : '/mine');
    router.refresh();
  }

  return (
    <div className="box">
      <h2 style={{ textAlign: 'center' }}>{role === 'user' && reg ? 'ثبت‌نام' : 'ورود'}</h2>

      <div className={'tabs' + (tab === 'admin' ? ' adm' : '')}>
        <i />
        <div className={tab === 'user' ? 'sel' : ''} onClick={() => pick('user')}>
          کاربر
        </div>
        <div className={tab === 'admin' ? 'sel' : ''} onClick={() => pick('admin')}>
          ادمین
        </div>
      </div>

      <form className={'fade' + (fading ? ' sw' : '')} onSubmit={submit}>
        {role === 'user' && reg && (
          <input placeholder="نام و نام خانوادگی" value={name} onChange={(e) => setName(e.target.value)} />
        )}
        <input
          placeholder={role === 'user' ? 'شماره موبایل' : 'نام کاربری'}
          value={username}
          inputMode={role === 'user' ? 'tel' : 'text'}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="رمز عبور"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <div className="err">{error}</div>}
        <button className="btn" style={{ width: '100%' }} disabled={loading}>
          {loading ? 'لطفاً صبر کنید...' : role === 'user' && reg ? 'ثبت‌نام' : 'ورود'}
        </button>

        {role === 'user' && (
          <p style={{ textAlign: 'center', marginBottom: 0 }}>
            {reg ? 'حساب دارید؟' : 'حساب ندارید؟'}{' '}
            <a style={{ color: 'var(--g)', cursor: 'pointer' }} onClick={() => setReg(!reg)}>
              {reg ? 'ورود' : 'ثبت‌نام'}
            </a>
          </p>
        )}
      </form>
    </div>
  );
}
