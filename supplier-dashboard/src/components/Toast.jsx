import { CheckCircle2 } from "lucide-react";

export function ToastViewport({ toast }) {
  if (!toast) return null;
  return (
    <div className="pointer-events-none fixed bottom-5 right-5 z-50">
      <div className="flex items-center gap-2 rounded-[10px] border border-status-green-bg bg-white px-4 py-3 text-sm font-medium text-ink shadow-lg">
        <CheckCircle2 size={17} className="text-status-green" />
        {toast}
      </div>
    </div>
  );
}
