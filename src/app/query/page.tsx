'use client';

import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Save, Share2, ArrowLeft, RefreshCw, ChevronDown, ChevronUp, Search, Loader2, Sparkles } from 'lucide-react';

interface SchemaParameter {
  id: string;
  parameterName: string;
  parameterLabel: string;
  unit?: string;
  recommendedRange?: string;
  plainLanguageExplanation: string;
  confidenceScore: number;
}

interface Schema {
  id: string;
  categorySlug: string;
  categoryName: string;
  parameters: SchemaParameter[];
}

interface Product {
  name: string;
  reason: string;
  price?: string;
  highlights?: string[];
}

function LoadingState({ message }: { message?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative">
        <div className="w-24 h-24 border-4 border-[var(--color-coral)]/20 border-t-[var(--color-coral)] rounded-full animate-spin" />
        <div className="absolute inset-1 w-22 h-22 border-4 border-[var(--color-gold)]/20 border-b-[var(--color-gold)] rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 bg-gradient-to-br from-[var(--color-coral)] to-[var(--color-gold)] rounded-xl flex items-center justify-center shadow-lg">
            <Sparkles className="w-6 h-6 text-white animate-pulse" />
          </div>
        </div>
      </div>
      <div className="mt-8 flex items-center gap-3">
        <Loader2 className="w-5 h-5 text-[var(--color-coral)] animate-spin" />
        <p className="text-lg text-[var(--color-ink-light)]">{message || 'AI正在分析你的需求...'}</p>
      </div>
    </div>
  );
}

function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`skeleton rounded-lg ${className}`} />;
}

function ParameterCardSkeleton() {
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

// Helper function to render text with **bold** markers
function renderWithBold(text: string) {
  if (!text) return null;
  return text.split('**').map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="text-[var(--color-coral)] font-semibold">{part}</strong>
    ) : (
      part
    )
  );
}

function ProductCardSkeleton() {
  return (
    <div className="paper-card rounded-2xl p-6">
      <div className="flex gap-5">
        <Skeleton className="w-28 h-28 rounded-xl" />
        <div className="flex-1">
          <Skeleton className="h-6 w-3/4 mb-3" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-5/6 mb-2" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>
    </div>
  );
}

function SearchBox({ initialValue = '', onSearch, isLoading = false }: { initialValue?: string; onSearch?: (query: string) => void; isLoading?: boolean }) {
  const [query, setQuery] = useState(initialValue);

  const handleSearch = () => {
    const q = query.trim();
    if (q && onSearch) {
      onSearch(q);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative group">
        <div className={`absolute -inset-1 bg-gradient-to-r from-[var(--color-coral)]/30 via-[var(--color-gold)]/30 to-[var(--color-coral)]/30 rounded-2xl transition-all duration-500 blur-sm ${isLoading ? 'opacity-100 animate-pulse' : 'opacity-0 group-hover:opacity-100'}`} />
        <div className={`relative bg-white rounded-xl shadow-lg border transition-all duration-300 ${isLoading ? 'border-[var(--color-coral)]' : 'border-[var(--color-mist)]'}`}>
          <div className="flex items-center">
            <div className="pl-5 pr-3">
              {isLoading ? (
                <Loader2 className="w-5 h-5 text-[var(--color-coral)] animate-spin" />
              ) : (
                <Search className="w-5 h-5 text-[var(--color-ink-light)]" />
              )}
            </div>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={isLoading ? 'AI 正在分析...' : '描述你的需求'}
              className="flex-1 py-5 pr-4 text-base bg-transparent border-none outline-none"
              disabled={isLoading}
            />
            <button
              onClick={handleSearch}
              disabled={isLoading || !query.trim()}
              className="mr-2 px-6 py-3 bg-gradient-to-r from-[var(--color-coral)] to-[var(--color-coral-dark)] text-white rounded-lg disabled:opacity-50"
            >
              {isLoading ? '分析中...' : '搜索'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function QueryPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const query = searchParams.get('q') || '';

  const [schemaLoading, setSchemaLoading] = useState(false);
  const [recommendationsLoading, setRecommendationsLoading] = useState(false);
  const [schema, setSchema] = useState<Schema | null>(null);
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [explanation, setExplanation] = useState<string>('');
  const [cached, setCached] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const searchRef = useRef<string>('');

  useEffect(() => {
    if (query && query !== searchRef.current) {
      searchRef.current = query;
      handleSearch(query);
    }
  }, [query]);

  const handleSearch = async (searchQuery: string) => {
    setSchemaLoading(true);
    setRecommendationsLoading(false);
    setRecommendations([]);
    setError(null);

    try {
      // Step 1: Fetch schema first
      const response = await fetch('/api/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchQuery, regionCode: 'CN' }),
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Failed');
      }

      setSchema(data.data.schema);
      setExplanation(data.data.explanation);
      setCached(data.data.cached);

      // Step 2: Fetch recommendations after schema is loaded
      setSchemaLoading(false);
      setRecommendationsLoading(true);

      try {
        const recResponse = await fetch('/api/recommend', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            query: searchQuery,
            schema: data.data.schema,
            categorySlug: data.data.schema.categorySlug,
            regionCode: 'CN',
          }),
        });

        const recData = await recResponse.json();

        if (recData.success) {
          setRecommendations(recData.data.recommendations || []);
        }
      } catch (recErr) {
        console.error('Failed to fetch recommendations:', recErr);
      } finally {
        setRecommendationsLoading(false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error');
      setSchemaLoading(false);
    }
  };

  const loading = schemaLoading;

  if (!query) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-[var(--color-text-muted)]">请输入查询内容</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-paper)]">
      <div className="bg-white/80 backdrop-blur-md border-b border-[var(--color-mist)]/50 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button onClick={() => router.push('/')} className="p-2.5 hover:bg-[var(--color-mist)]/50 rounded-xl">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex-1">
              <SearchBox initialValue={query} onSearch={(q) => router.push(`/query?q=${encodeURIComponent(q)}`)} isLoading={loading} />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {loading ? (
          <div className="space-y-6">
            <LoadingState message="AI正在分析你的需求..." />
            <div className="grid md:grid-cols-2 gap-4">
              <ParameterCardSkeleton />
              <ParameterCardSkeleton />
              <ParameterCardSkeleton />
            </div>
            <div className="space-y-4">
              <ProductCardSkeleton />
              <ProductCardSkeleton />
            </div>
          </div>
        ) : error ? (
          <div className="text-center py-16">
            <p className="text-[var(--color-error)] mb-4">{error}</p>
            <button onClick={() => handleSearch(query)} className="px-5 py-2.5 bg-[var(--color-ink)] text-white rounded-lg">
              <RefreshCw className="w-4 h-4 inline mr-2" />
              重试
            </button>
          </div>
        ) : schema ? (
          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold mb-4">关键参数解读</h2>
              <div className="paper-card rounded-xl p-6 mb-4">
                {explanation ? (
                  <div className="text-[var(--color-ink-light)] leading-relaxed">
                    {explanation.split('\n\n').filter(Boolean).map((para, idx) => (
                      <p key={idx} className="mb-3">
                        {para.split('**').map((part, i) =>
                          i % 2 === 1 ? (
                            <strong key={i} className="text-[var(--color-coral)] font-semibold">
                              {part}
                            </strong>
                          ) : (
                            part
                          )
                        )}
                      </p>
                    ))}
                  </div>
                ) : (
                  <p className="text-[var(--color-text-muted)]">暂无解读</p>
                )}
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {schema.parameters.slice(0, 4).map((param) => (
                  <div key={param.id} className="paper-card rounded-xl p-5">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-medium">{param.parameterLabel}</span>
                    </div>
                    <p className="text-sm text-[var(--color-ink-light)]">{renderWithBold(param.plainLanguageExplanation)}</p>
                    {param.recommendedRange && (
                      <div className="mt-3 pt-3 border-t border-[var(--color-mist)]">
                        <span className="text-xs text-[var(--color-text-muted)]">推荐: </span>
                        <span className="text-xs">{param.recommendedRange}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold mb-4">推荐商品</h2>
              {recommendationsLoading ? (
                <div className="space-y-4">
                  <ProductCardSkeleton />
                  <ProductCardSkeleton />
                </div>
              ) : recommendations.length > 0 ? (
                <div className="space-y-4">
                  {recommendations.map((product, idx) => (
                    <div key={idx} className="paper-card rounded-2xl p-6">
                      <div className="flex gap-5">
                        <div className="w-28 h-28 bg-[var(--color-mist)] rounded-xl flex items-center justify-center">
                          <span className="text-4xl">📦</span>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-medium mb-2">{product.name}</h3>
                          <p className="text-sm text-[var(--color-ink-light)] mb-2">{product.reason}</p>
                          {product.price && (
                            <p className="text-[var(--color-coral)] font-medium">{product.price}</p>
                          )}
                          {product.highlights && product.highlights.length > 0 && (
                            <div className="mt-2 flex gap-2 flex-wrap">
                              {product.highlights.map((h, i) => (
                                <span key={i} className="text-xs px-2 py-1 bg-[var(--color-coral)]/10 text-[var(--color-coral)] rounded">
                                  {h}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 paper-card rounded-xl">
                  <p className="text-[var(--color-text-muted)]">暂无推荐</p>
                </div>
              )}
            </section>
          </div>
        ) : null}
      </div>
    </div>
  );
}