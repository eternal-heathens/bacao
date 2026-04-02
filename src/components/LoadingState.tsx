'use client';

import { Loader2, Sparkles } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
}

const defaultMessages = [
  '正在查找行业标准...',
  'AI 分析中...',
  '生成推荐方案...',
  '正在解读参数...',
];

export default function LoadingState({ message }: LoadingStateProps) {
  const displayMessage = message || defaultMessages[Math.floor(Math.random() * defaultMessages.length)];

  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative">
        {/* 外圈 */}
        <div className="w-24 h-24 border-4 border-[var(--color-coral)]/20 border-t-[var(--color-coral)] rounded-full animate-spin" />
        {/* 内圈 - 反向 */}
        <div className="absolute inset-1 w-22 h-22 border-4 border-[var(--color-gold)]/20 border-b-[var(--color-gold)] rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
        {/* 图标 */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 bg-gradient-to-br from-[var(--color-coral)] to-[var(--color-gold)] rounded-xl flex items-center justify-center shadow-lg">
            <Sparkles className="w-6 h-6 text-white animate-pulse" />
          </div>
        </div>
      </div>
      <div className="mt-8 flex items-center gap-3">
        <Loader2 className="w-5 h-5 text-[var(--color-coral)] animate-spin" />
        <p className="text-lg text-[var(--color-ink-light)]">{displayMessage}</p>
      </div>
      <p className="mt-3 text-sm text-[var(--color-text-muted)]">
        首次查询需要 AI 分析，后续将秒级响应
      </p>
    </div>
  );
}

// Skeleton component for loading states
export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`skeleton rounded-lg ${className}`} />;
}

export function ParameterCardSkeleton() {
  return (
    <div className="paper-card rounded-xl p-5">
      <div className="flex justify-between items-center mb-3">
        <Skeleton className="h-5 w-36" />
        <Skeleton className="h-6 w-20" />
      </div>
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-3/4" />
      <div className="mt-3 pt-3 border-t border-[var(--color-mist)]">
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="paper-card rounded-2xl p-6">
      <div className="flex gap-5">
        <Skeleton className="w-28 h-28 rounded-xl" />
        <div className="flex-1">
          <Skeleton className="h-6 w-3/4 mb-3" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-5/6 mb-2" />
          <Skeleton className="h-4 w-2/3" />
          <div className="mt-4 flex items-center gap-2">
            <Skeleton className="h-4 w-4 rounded-full" />
            <Skeleton className="h-4 w-48" />
          </div>
        </div>
      </div>
    </div>
  );
}
