import { destroySession } from '@/lib/auth';
import { ok } from '@/lib/utils';

export async function POST() {
  await destroySession();
  return ok();
}
