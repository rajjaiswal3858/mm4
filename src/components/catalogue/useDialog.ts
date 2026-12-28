import { useEffect, useRef } from 'react';
import { bus } from '@/lib/bus';

/** A native modal dialog that holds the page's own smooth scrolling while it is open. */
export function useDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    // Leaving the page with it open (browser Back) must not leave scrolling locked.
    return () => { if (el?.open) bus.emit('scroll-run'); };
  }, []);
  return {
    ref,
    open: () => { ref.current!.showModal(); bus.emit('scroll-stop'); },
    close: () => ref.current!.close(),
    props: {
      ref,
      onClose: () => bus.emit('scroll-run'),
      onClick: (e: React.MouseEvent<HTMLDialogElement>) => { if (e.target === e.currentTarget) e.currentTarget.close(); },
    },
  };
}
