import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed bottom-5 right-5 z-50 no-print"
    >
      {message && (
        <div className="pointer-events-auto inline-flex items-center gap-2 rounded-xl border border-accent/30 bg-ink px-4 py-2.5 text-sm font-medium text-canvas shadow-lg">
          <Check className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
