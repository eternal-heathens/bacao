'use client';

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-[var(--color-coral)]/20 border-t-[var(--color-coral)] rounded-full animate-spin mx-auto mb-4" />
        <p className="text-[var(--color-text-muted)]">加载中...</p>
      </div>
    </div>
  );
}