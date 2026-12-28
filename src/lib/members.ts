// Members-only pieces. The code is checked here, on the server, and never reaches the browser's scripts.
// Set MEMBERS_CODE in production to change it; everybody then has to enter the new one.
import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

const CODE = (process.env.MEMBERS_CODE ?? 'shruti').trim().toLowerCase();
export const MEMBER_COOKIE = 'mm_member';

const sign = (code: string) => createHmac('sha256', code).update('marquis-manor-member').digest('hex');
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

/** The cookie value for a correct code, or null. */
export const memberPass = (code: string) => {
  const pass = sign(code.trim().toLowerCase());
  return same(pass, sign(CODE)) ? pass : null;
};

export async function isMember() {
  const pass = (await cookies()).get(MEMBER_COOKIE)?.value ?? '';
  return /^[\da-f]{64}$/.test(pass) && same(pass, sign(CODE));
}
