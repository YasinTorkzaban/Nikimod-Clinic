import { redirect } from 'next/navigation';
import LoginForm from '@/components/LoginForm';
import { getSession } from '@/lib/auth';

export const metadata = { title: 'ورود | نیکیمد' };

export default async function Login() {
  const s = await getSession();
  // already logged in? no point in showing the form
  if (s) redirect(s.role === 'admin' ? '/admin' : '/mine');

  return (
    <section>
      <LoginForm />
    </section>
  );
}
