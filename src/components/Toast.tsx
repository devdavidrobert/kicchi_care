import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export function ToastViewport() {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] sm:bottom-18 right-4 z-50 flex flex-col gap-3 max-w-sm w-[calc(100vw-2rem)]"
    >
      {toasts.map((toast) => {
        const icon =
          toast.variant === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
          ) : toast.variant === 'error' ? (
            <AlertCircle className="w-5 h-5 text-danger shrink-0 mt-0.5" aria-hidden="true" />
          ) : (
            <Info className="w-5 h-5 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
          );

        return (
          <div
            key={toast.id}
            role="status"
            className="bg-white border border-brand-900/15 shadow-lg rounded-2xl p-4 flex items-start gap-3"
          >
            {icon}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-ink-900">{toast.title}</p>
              {toast.description && (
                <p className="text-sm text-ink-700 mt-1 leading-snug">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="p-1 text-ink-500 hover:text-ink-900 rounded-md cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
