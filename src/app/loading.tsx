export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[var(--background)]">
      <div className="flex flex-col items-center gap-4">
        <div className="h-8 w-8 border-3 border-slate-200 border-t-[var(--primary)] rounded-full animate-spin" />
        <p className="text-sm text-slate-500 font-medium">Loading...</p>
      </div>
    </div>
  );
}
