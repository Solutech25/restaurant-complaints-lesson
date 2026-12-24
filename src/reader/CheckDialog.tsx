import { useEffect, useRef } from 'react';
import { Receipt } from '../components/Receipt.tsx';

/** The learner's running bill, available from any slide. */
export function CheckDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={ref} className="check-dialog" aria-label="Your bill" onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()}>
      {open && <Receipt onNavigate={onClose} onClose={onClose} />}
    </dialog>
  );
}
