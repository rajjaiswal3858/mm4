'use client';

import { bus } from '@/lib/bus';

/** Opens the appointment form with the subject already written in the message. */
export default function EnquireButton({ about, children }: { about: string; children: string }) {
  return <button type="button" className="mm-btn" onClick={() => bus.emit('toggle-form', about)}>{children}</button>;
}
