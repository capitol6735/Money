import { useEffect, useRef, useState } from 'react';

export function TestDialog() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else {
      if (dialog.open) dialog.close();
    }
  }, [open]);

  return (
    <>
      <button onClick={() => setOpen(true)}>ダイアログを開く</button>
      <dialog ref={dialogRef} onClose={() => setOpen(false)}>
        <label>
          名前
          <input type="text" autoFocus />
        </label>
        <button onClick={() => setOpen(false)}>閉じる</button>
      </dialog>
    </>
  );
}