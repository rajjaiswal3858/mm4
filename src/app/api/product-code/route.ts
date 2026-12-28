import { NextRequest, NextResponse } from 'next/server';
import { findByCode } from '@/lib/catalogue';
import { isMember } from '@/lib/members';

// GET ?code=…: the page of the piece with this product code (SKU). A guest who asks for a members-only
// piece is told only that it is locked: its name and address stay on the server.
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code') ?? '';
  const p = code.length <= 40 ? findByCode(code) : undefined;
  if (!p) return NextResponse.json({ ok: false }, { status: 404 });
  if (!p.open && !(await isMember())) return NextResponse.json({ ok: false, locked: true }, { status: 403 });
  return NextResponse.json({ ok: true, href: `/product/${p.slug}` });
}
