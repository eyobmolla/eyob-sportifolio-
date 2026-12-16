import { AlertCircle, CheckCircle2 } from 'lucide-react';

export default function StatusBanner({ status }) {
  if (!status?.message) return null;

  const isSuccess = status.type === 'success';
  return (
    <div
      role="status"
      className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
        isSuccess
          ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
          : 'border-rose-400/35 bg-rose-500/10 text-rose-200'
      }`}
    >
      {isSuccess ? (
        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
      ) : (
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
      )}
      <span>{status.message}</span>
    </div>
  );
}
