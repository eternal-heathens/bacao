'use client';

import { HelpCircle, CheckCircle2 } from 'lucide-react';

interface Parameter {
  id: string;
  parameterName: string;
  parameterLabel: string;
  unit?: string;
  recommendedRange?: string;
  plainLanguageExplanation: string;
  confidenceScore: number;
}

interface ParameterCardProps {
  parameter: Parameter;
  userValue?: string | number;
}

export default function ParameterCard({ parameter, userValue }: ParameterCardProps) {
  const confidenceColor =
    parameter.confidenceScore >= 0.8
      ? 'text-[var(--color-jade)]'
      : parameter.confidenceScore >= 0.6
      ? 'text-[var(--color-gold)]'
      : 'text-[var(--color-error)]';

  return (
    <div className="paper-card rounded-xl p-5 transition-all duration-300">
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-[var(--color-ink)]">{parameter.parameterLabel}</h3>
          <span className="text-xs text-[var(--color-text-muted)] px-2 py-0.5 bg-[var(--color-mist)]/50 rounded">
            {parameter.parameterName}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {userValue && (
            <span className="text-lg font-bold text-[var(--color-coral)]">
              {userValue}
              {parameter.unit && <span className="text-sm font-normal ml-1">{parameter.unit}</span>}
            </span>
          )}
          <div className="group relative">
            <HelpCircle className="w-5 h-5 text-[var(--color-text-muted)] cursor-help hover:text-[var(--color-ink-light)] transition-colors" />
            {/* Tooltip - 使用 absolute 定位，相对于 group 容器 */}
            <div className="absolute right-0 top-full mt-3 w-72 p-4 bg-[var(--color-ink)] text-white text-sm rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[100]">
              <p className="font-semibold mb-2">{parameter.parameterLabel}是什么？</p>
              <p className="text-white/80 leading-relaxed">{parameter.plainLanguageExplanation}</p>
              {parameter.recommendedRange && (
                <div className="mt-3 pt-3 border-t border-white/20">
                  <p className="text-[var(--color-coral)] text-xs">
                    推荐范围：{parameter.recommendedRange}
                  </p>
                </div>
              )}
              {/* 小箭头 */}
              <div className="absolute -top-1.5 right-5 w-3 h-3 bg-[var(--color-ink)] transform rotate-45" />
            </div>
          </div>
        </div>
      </div>

      {parameter.recommendedRange && (
        <div className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] mb-3">
          <CheckCircle2 className="w-4 h-4 text-[var(--color-jade)]" />
          <span>推荐：{parameter.recommendedRange}</span>
        </div>
      )}
      <div className="flex items-center justify-between pt-3 border-t border-[var(--color-mist)]/50">
        <span className={`text-xs font-medium ${confidenceColor}`}>
          置信度：{Math.round(parameter.confidenceScore * 100)}%
        </span>
        {parameter.recommendedRange && (
          <span className="text-xs text-[var(--color-text-muted)]">
            来源：{parameter.confidenceScore >= 0.8 ? '权威标准' : '网络采集'}
          </span>
        )}
      </div>
    </div>
  );
}
