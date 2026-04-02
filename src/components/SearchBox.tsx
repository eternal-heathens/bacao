'use client';

import { useState, KeyboardEvent, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Loader2, Sparkles, Zap } from 'lucide-react';

interface SearchBoxProps {
  initialValue?: string;
  onSearch?: (query: string) => void;
  isLoading?: boolean;
}

export default function SearchBox({ initialValue = '', onSearch, isLoading = false }: SearchBoxProps) {
  const [query, setQuery] = useState(initialValue);
  const [localLoading, setLocalLoading] = useState(false);
  const router = useRouter();

  // Sync with parent loading state
  useEffect(() => {
    setLocalLoading(isLoading);
  }, [isLoading]);

  const handleSearch = () => {
    const searchQuery = query.trim();
    if (searchQuery && !localLoading) {
      // Immediate feedback
      setLocalLoading(true);

      if (onSearch) {
        onSearch(searchQuery);
      } else {
        router.push(`/query?q=${encodeURIComponent(searchQuery)}`);
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const isSearchDisabled = localLoading || !query.trim();

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative group">
        {/* 外部装饰边框 - 更强的加载效果 */}
        <div className={`absolute -inset-1 bg-gradient-to-r from-[var(--color-coral)]/30 via-[var(--color-gold)]/30 to-[var(--color-coral)]/30 rounded-2xl transition-all duration-500 blur-sm ${
          localLoading ? 'opacity-100 animate-pulse' : 'opacity-0 group-hover:opacity-100'
        }`} />

        {/* 主输入框 */}
        <div className={`relative bg-white rounded-xl shadow-lg border transition-all duration-300 overflow-hidden ${
          localLoading ? 'border-[var(--color-coral)] shadow-lg shadow-[var(--color-coral)]/20' : 'border-[var(--color-mist)]'
        }`}>
          <div className="flex items-center">
            {/* 搜索图标 - 加载时动画 */}
            <div className="pl-5 pr-3">
              {localLoading ? (
                <div className="relative">
                  <Loader2 className="w-5 h-5 text-[var(--color-coral)] animate-spin" />
                  <div className="absolute inset-0 bg-[var(--color-coral)]/20 rounded-full animate-ping" />
                </div>
              ) : (
                <Search className="w-5 h-5 text-[var(--color-ink-light)]" />
              )}
            </div>

            {/* 输入框 */}
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={localLoading ? 'AI 正在分析你的需求...' : '描述你的需求，如：15平米婴儿房用静音空气净化器'}
              className={`flex-1 py-5 pr-4 text-base md:text-lg bg-transparent border-none outline-none transition-all duration-300 ${
                localLoading
                  ? 'text-[var(--color-coral)] placeholder:text-[var(--color-coral)]/50'
                  : 'text-[var(--color-ink)] placeholder:text-[var(--color-text-muted)]'
              }`}
              disabled={localLoading}
            />

            {/* 搜索按钮 - 更强的加载反馈 */}
            <button
              onClick={handleSearch}
              disabled={isSearchDisabled}
              className={`mr-2 px-6 py-3 font-medium rounded-lg transition-all duration-300 flex items-center gap-2 group/btn ${
                localLoading
                  ? 'bg-gradient-to-r from-[var(--color-coral)] to-[var(--color-coral-dark)] text-white shadow-lg shadow-[var(--color-coral)]/30 scale-105'
                  : 'bg-gradient-to-r from-[var(--color-coral)] to-[var(--color-coral-dark)] hover:shadow-lg text-white'
              } ${isSearchDisabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {localLoading ? (
                <>
                  <Zap className="w-5 h-5 animate-bounce" />
                  <span>分析中...</span>
                </>
              ) : (
                <>
                  <span>搜索</span>
                  <Sparkles className="w-4 h-4 opacity-80 group-hover/btn:scale-110 transition-transform" />
                </>
              )}
            </button>
          </div>

          {/* 加载进度条 */}
          {localLoading && (
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-[var(--color-coral)]/20 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[var(--color-coral)] to-[var(--color-gold)] animate-progress" style={{
                animation: 'progress 1.5s ease-in-out infinite',
              }} />
            </div>
          )}
        </div>
      </div>

      {/* 提示文字 */}
      <p className="mt-4 text-sm text-[var(--color-text-muted)] text-center">
        {localLoading ? (
          <span className="text-[var(--color-coral)] flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            正在调用 AI 分析，请稍候...
          </span>
        ) : (
          <>
            按 <kbd className="px-2 py-1 bg-[var(--color-paper)] border border-[var(--color-mist)] rounded text-xs font-mono text-[var(--color-ink-light)]">Enter</kbd> 快速搜索
          </>
        )}
      </p>

      <style jsx>{`
        @keyframes progress {
          0% { width: 0%; transform: translateX(0); }
          50% { width: 70%; transform: translateX(10%); }
          100% { width: 100%; transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
