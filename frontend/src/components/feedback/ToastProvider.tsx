import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import type { ReactNode } from 'react';

type ToastKind = 'error' | 'success' | 'info';
interface ToastItem { id: number; kind: ToastKind; message: string; action?: string; }
interface ToastContextValue { notify: (kind: ToastKind, message: string, action?: string) => void; }
const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const notify = useCallback((kind: ToastKind, message: string, action?: string) => {
    const id = Date.now() + Math.random();
    setItems((current) => [...current.slice(-2), { id, kind, message, action }]);
    // Keep notifications temporary; important form errors should also be shown inline.
    window.setTimeout(() => setItems((current) => current.filter((item) => item.id !== id)), 5500);
  }, []);
  const value = useMemo(() => ({ notify }), [notify]);

  return <ToastContext.Provider value={value}>
    {children}
    <div className="infi-toast-stack" aria-live="polite" aria-atomic="false">
      {items.map((item) => {
        const Icon = item.kind === 'error' ? AlertCircle : item.kind === 'success' ? CheckCircle2 : Info;
        return <section key={item.id} className={`infi-toast infi-toast--${item.kind}`} role={item.kind === 'error' ? 'alert' : 'status'}>
          <Icon size={19} aria-hidden="true" />
          <div><p>{item.message}</p>{item.action && <small>{item.action}</small>}</div>
          <button type="button" onClick={() => setItems((current) => current.filter((entry) => entry.id !== item.id))} aria-label="Dismiss notification"><X size={17} /></button>
        </section>;
      })}
    </div>
  </ToastContext.Provider>;
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside ToastProvider');
  return context;
}