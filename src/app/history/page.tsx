'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';
import { History, Search, Calendar } from 'lucide-react';

// Mock data for demo (replace with API call)
const mockHistory = [
  {
    id: '1',
    queryText: '15平米婴儿房用静音空气净化器',
    categoryName: '空气净化器',
    createdAt: '2024-03-20T10:30:00Z',
    shareToken: 'abc123',
  },
  {
    id: '2',
    queryText: '大户型扫地机器人推荐',
    categoryName: '扫地机器人',
    createdAt: '2024-03-18T15:20:00Z',
    shareToken: 'def456',
  },
  {
    id: '3',
    queryText: '手持吸尘器推荐',
    categoryName: '吸尘器',
    createdAt: '2024-03-15T09:00:00Z',
    shareToken: 'ghi789',
  },
];

export default function HistoryPage() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-ink-pulse text-[var(--color-text-muted)]">加载中...</div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-[var(--color-text-muted)] mb-4">请先登录查看历史记录</p>
          <Link
            href="/api/auth/signin"
            className="px-5 py-2.5 bg-[var(--color-ink)] hover:bg-[var(--color-ink-light)] text-white rounded-lg transition-colors font-medium"
          >
            登录
          </Link>
        </div>
      </div>
    );
  }

  const history = mockHistory; // Replace with actual data

  return (
    <div className="min-h-screen bg-[var(--color-paper)]">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-serif font-semibold mb-2 text-[var(--color-ink)]">我的查询历史</h1>
          <p className="text-[var(--color-text-muted)]">查看和管理你之前的查询记录</p>
        </div>

        {history.length > 0 ? (
          <div className="space-y-4">
            {history.map((item) => (
              <div
                key={item.id}
                className="paper-card rounded-xl p-4 hover-lift transition-all"
              >
                <Link
                  href={`/query?q=${encodeURIComponent(item.queryText)}`}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 bg-[var(--color-coral)]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Search className="w-5 h-5 text-[var(--color-coral)]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-[var(--color-ink)] truncate">
                      {item.queryText}
                    </h3>
                    <div className="flex items-center gap-4 mt-2 text-sm text-[var(--color-text-muted)]">
                      <span className="px-2 py-0.5 bg-[var(--color-mist)]/50 rounded text-xs font-medium">
                        {item.categoryName}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(item.createdAt).toLocaleDateString('zh-CN')}
                      </span>
                    </div>
                  </div>
                </Link>
                <div className="flex items-center gap-2 mt-3 pt-3 border-t border-[var(--color-mist)]/50">
                  <Link
                    href={`/share/${item.shareToken}`}
                    className="text-sm text-[var(--color-coral)] hover:underline"
                  >
                    查看分享链接
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <History className="w-12 h-12 text-[var(--color-mist)] mx-auto mb-4" />
            <p className="text-[var(--color-text-muted)] mb-4">暂无查询历史</p>
            <Link
              href="/"
              className="px-5 py-2.5 bg-[var(--color-ink)] hover:bg-[var(--color-ink-light)] text-white rounded-lg transition-colors font-medium"
            >
              开始查询
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
