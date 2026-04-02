'use client';

import { ThumbsUp, ExternalLink, Award } from 'lucide-react';

interface ProductParameter {
  name: string;
  value: string;
  highlight?: boolean;
}

interface Product {
  id: string;
  name: string;
  image?: string;
  parameters: ProductParameter[];
  reason: string;
  price?: string;
  priceHistory?: {
    min: number;
    max: number;
  };
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="paper-card rounded-2xl p-6 hover-lift transition-all duration-300 group">
      <div className="flex gap-5">
        {/* Product Image */}
        <div className="w-28 h-28 bg-gradient-to-br from-[var(--color-paper)] to-[var(--color-mist)] rounded-xl flex items-center justify-center flex-shrink-0 border border-[var(--color-mist)]/50">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover rounded-xl"
            />
          ) : (
            <div className="text-4xl font-serif text-[var(--color-ink-light)]/30">
              {product.name.charAt(0)}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-semibold text-lg text-[var(--color-ink)] truncate group-hover:text-[var(--color-coral)] transition-colors">
              {product.name}
            </h3>
            {product.priceHistory ? (
              <span className="flex-shrink-0 px-4 py-1.5 bg-gradient-to-r from-[var(--color-coral)] to-[var(--color-coral-dark)] text-white font-bold rounded-lg shadow-md text-base">
                ¥{product.priceHistory.min}-{product.priceHistory.max}
              </span>
            ) : product.price ? (
              <span className="flex-shrink-0 px-4 py-1.5 bg-gradient-to-r from-[var(--color-coral)] to-[var(--color-coral-dark)] text-white font-bold rounded-lg shadow-md text-base">
                {product.price}
              </span>
            ) : null}
          </div>

          {/* Parameters Table */}
          <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
            {product.parameters.map((param, idx) => (
              <div
                key={idx}
                className={`text-sm transition-colors ${
                  param.highlight
                    ? 'bg-[var(--color-coral)]/5 -mx-1 px-1 rounded'
                    : ''
                }`}
              >
                <span className="text-[var(--color-text-muted)]">{param.name}：</span>
                <span
                  className={`font-medium ${
                    param.highlight ? 'text-[var(--color-coral)]' : 'text-[var(--color-ink)]'
                  }`}
                >
                  {param.value}
                </span>
              </div>
            ))}
          </div>

          {/* Reason */}
          <div className="mt-4 flex items-start gap-2.5">
            <div className="mt-0.5 w-5 h-5 rounded-full bg-[var(--color-jade)]/10 flex items-center justify-center flex-shrink-0">
              <ThumbsUp className="w-3 h-3 text-[var(--color-jade)]" />
            </div>
            <p className="text-sm text-[var(--color-ink-light)] leading-relaxed">
              {product.reason}
            </p>
          </div>

          {/* 认证标签 */}
          {product.parameters.some(p => p.highlight) && (
            <div className="mt-3 flex items-center gap-2">
              <Award className="w-4 h-4 text-[var(--color-gold)]" />
              <span className="text-xs text-[var(--color-gold)] font-medium">
                推荐产品
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
