import { createContext, ReactNode, useCallback, useContext, useMemo, useRef, useState } from 'react';
import { Modal, ModalVariant } from '../components/Modal';

export interface NotifyOptions {
  title: string;
  message?: ReactNode;
  variant?: ModalVariant;
  /** Texto del botón (por defecto "Aceptar"). */
  okText?: string;
}

export interface ConfirmOptions {
  title: string;
  message?: ReactNode;
  confirmText?: string;
  cancelText?: string;
  /** Acción destructiva: el botón de confirmar se pinta de rojo. */
  danger?: boolean;
}

interface ModalContextValue {
  notify: (opts: NotifyOptions) => Promise<void>;
  confirm: (opts: ConfirmOptions) => Promise<boolean>;
}

type Entry =
  | { id: number; kind: 'notify'; opts: NotifyOptions; resolve: () => void }
  | { id: number; kind: 'confirm'; opts: ConfirmOptions; resolve: (ok: boolean) => void };

const ModalContext = createContext<ModalContextValue | null>(null);

/**
 * PROVIDER: ventanas modales globales (reemplazan alert() y confirm()).
 * Se encolan y la API es por promesas:
 *   if (!(await confirm({ title: '¿Quitar?' }))) return;
 */
export function ModalProvider({ children }: { children: ReactNode }) {
  const [queue, setQueue] = useState<Entry[]>([]);
  const nextId = useRef(1);

  const close = useCallback((id: number) => setQueue((q) => q.filter((e) => e.id !== id)), []);

  const notify = useCallback(
    (opts: NotifyOptions) =>
      new Promise<void>((resolve) => {
        setQueue((q) => [...q, { id: nextId.current++, kind: 'notify', opts, resolve }]);
      }),
    [],
  );

  const confirm = useCallback(
    (opts: ConfirmOptions) =>
      new Promise<boolean>((resolve) => {
        setQueue((q) => [...q, { id: nextId.current++, kind: 'confirm', opts, resolve }]);
      }),
    [],
  );

  const value = useMemo(() => ({ notify, confirm }), [notify, confirm]);
  const current = queue[0];

  return (
    <ModalContext.Provider value={value}>
      {children}
      {current?.kind === 'notify' && (
        <Modal
          key={current.id}
          variant={current.opts.variant ?? 'info'}
          title={current.opts.title}
          message={current.opts.message}
          confirmText={current.opts.okText ?? 'Aceptar'}
          onConfirm={() => {
            close(current.id);
            current.resolve();
          }}
        />
      )}
      {current?.kind === 'confirm' && (
        <Modal
          key={current.id}
          variant={current.opts.danger ? 'danger' : 'question'}
          title={current.opts.title}
          message={current.opts.message}
          confirmText={current.opts.confirmText ?? 'Aceptar'}
          cancelText={current.opts.cancelText ?? 'Cancelar'}
          onConfirm={() => {
            close(current.id);
            current.resolve(true);
          }}
          onCancel={() => {
            close(current.id);
            current.resolve(false);
          }}
        />
      )}
    </ModalContext.Provider>
  );
}

export function useModal(): ModalContextValue {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModal debe usarse dentro de <ModalProvider>');
  return ctx;
}
