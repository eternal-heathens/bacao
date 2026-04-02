'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import LoadingState from '@/components/LoadingState';
import ParameterCard from '@/components/ParameterCard';
import ProductCard from '@/components/ProductCard';
import { ArrowLeft, Search } from 'lucide-react';

// Mock data for demo
const mockData: Record<string, any> = {
  'abc123': {
    queryText: '15平米婴儿房用静音空气净化器',
    schema: {
      categoryName: '空气净化器',
      parameters: [
        {
          id: 'p1',
          parameterName: 'CADR',
          parameterLabel: '净化速度',
          unit: 'm³/h',
          recommendedRange: '≥180 for 15㎡',
          plainLanguageExplanation: 'CADR代表空气净化器的净化速度，数值越大净化越快',
          confidenceScore: 0.95,
        },
        {
          id: 'p2',
          parameterName: 'Noise',
          parameterLabel: '噪音',
          unit: 'dB',
          recommendedRange: '≤35 (睡眠模式)',
          plainLanguageExplanation: '噪音就是净化器工作时有多吵，数值越小越安静',
          confidenceScore: 0.9,
        },
      ],
    },
    recommendations: [
      {
        id: 'prod1',
        name: '飞利浦 AC2958',
        parameters: [
          { name: 'CADR', value: '220 m³/h', highlight: true },
          { name: '噪音', value: '28 dB', highlight: true },
        ],
        reason: 'CADR 220超过15平米所需的180，噪音仅28分贝适合婴儿房',
        price: '¥1399',
      },
    ],
  },
};

export default function SharePage() {
  const params = useParams();
  const router = useRouter();
  const token = params.token as string;

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setData(mockData[token] || null);
      setLoading(false);
    }, 500);
  }, [token]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--color-paper)]">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <LoadingState message="加载分享内容..." />
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-paper)]">
        <div className="text-center">
          <p className="text-[var(--color-text-muted)] mb-4">分享链接无效或已过期</p>
          <Link
            href="/"
            className="px-5 py-2.5 bg-[var(--color-ink)] hover:bg-[var(--color-ink-light)] text-white rounded-lg transition-colors font-medium"
          >
            返回首页
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--color-paper)]">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-[var(--color-mist)]/50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.push('/')}
              className="p-2.5 hover:bg-[var(--color-mist)]/50 rounded-xl transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[var(--color-ink-light)]" />
            </button>
            <div className="flex items-center gap-2">
              <Search className="w-5 h-5 text-[var(--color-coral)]" />
              <span className="font-medium text-[var(--color-ink)]">{data.queryText}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Parameters */}
        <section>
          <h2 className="text-xl font-semibold mb-4 text-[var(--color-ink)]">关键参数</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {data.schema.parameters.map((param: any) => (
              <ParameterCard key={param.id} parameter={param} />
            ))}
          </div>
        </section>

        {/* Recommendations */}
        <section>
          <h2 className="text-xl font-semibold mb-4 text-[var(--color-ink)]">推荐商品</h2>
          <div className="space-y-4">
            {data.recommendations.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
