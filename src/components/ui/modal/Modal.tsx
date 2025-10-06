'use client';

import React, {useEffect, useRef} from 'react'
import Button from '@/components/ui/button/Button'
import styles from './modal.module.css'
import Icon from "@/components/ui/Icon"


interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  showCloseButton?: boolean;
}

export default function Modal(
  {
    open,
    onClose,
    title,
    children,
    showCloseButton = true,
  }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }

    const handleClose = () => {
      onClose();
    };

    dialog.addEventListener('close', handleClose);
    return () => {
      dialog.removeEventListener('close', handleClose);
    };
  }, [open, onClose]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      dialogRef.current?.close();
    }
  };

  return (
    <dialog
      className={styles.dialog}
      ref={dialogRef}
      onClick={handleBackdropClick}
      aria-modal="true"
      role="dialog"
      aria-labelledby={title ? 'modal-title' : undefined}
    >
      {(title || showCloseButton) && (
        <header className={styles.header}>
          {title && <h2 id="modal-title">{title}</h2>}
          {showCloseButton && (
            <Button
              onClick={() => dialogRef.current?.close()}
              variant="ghost"
              size="sm"
              aria-label="Закрыть"
              icon={
                <Icon
                  name={'close'}
                  width={24}
                  height={24}
                />
              }
            />
          )}
        </header>
      )}

      <div className={styles.dialogBody}>{children}</div>
    </dialog>
  );
}

