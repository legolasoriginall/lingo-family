"use client";

export function PrintButton({ label = "🖨️ چاپ / ذخیره PDF" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center justify-center px-5 py-3 rounded-2xl btn-magic text-white font-black text-sm"
    >
      {label}
    </button>
  );
}
