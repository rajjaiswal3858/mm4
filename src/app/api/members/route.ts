import { NextRequest, NextResponse } from 'next/server';
import { MEMBER_COOKIE, memberPass } from '@/lib/members';

// POST { code }: remembers the visitor as a member for 30 days when the code is right.
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const pass = typeof body?.code === 'string' && body.code.length <= 100 ? memberPass(body.code) : null;
  if (!pass) {
    await new Promise((r) => setTimeout(r, 600)); // slows down guessing
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  const https = (req.headers.get('x-forwarded-proto') ?? req.nextUrl.protocol).startsWith('https');
  res.cookies.set(MEMBER_COOKIE, pass, { httpOnly: true, sameSite: 'lax', secure: https, path: '/', maxAge: 60 * 60 * 24 * 30 });
  return res;
}
