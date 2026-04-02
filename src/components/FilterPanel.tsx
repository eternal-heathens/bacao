'use client';

import { useState, useEffect, KeyboardEvent } from 'react';
import { SlidersHorizontal, X, Check } from 'lucide-react';

interface FilterOption {
  id: string;
  label: string;
  type: 'range' | 'select' | 'checkbox';
  min?: number;
  max?: number;
  options?: { value: string; label: string }[];
  unit?: string;
}

export interface FilterValues {
  [key: string]: string | number | boolean | string[];
}

interface FilterPanelProps {
  filters: FilterOption[];
  values: FilterValues;
  onChange: (values: FilterValues) => void;
  onReset: () => void;
}

export default function FilterPanel({ filters, values, onChange, onReset }: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [localValues, setLocalValues] = useState<FilterValues>(values);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown as any);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown as any);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleApply = () => {
    onChange(localValues);
    setIsOpen(false);
  };

  const handleReset = () => {
    setLocalValues({});
    onReset();
    setIsOpen(false);
  };

  const handleClose = () => {
    setIsOpen(false);
    setLocalValues(values); // Reset to original values
  };

  const updateValue = (filterId: string, value: string | number | boolean | string[]) => {
    setLocalValues((prev) => ({ ...prev, [filterId]: value }));
  };

  return (
    <>
      {/* Filter Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2.5 bg-[var(--color-paper)] border border-[var(--color-mist)] rounded-lg hover:border-[var(--color-coral)]/40 hover:shadow-md transition-all duration-200 text-[var(--color-ink-light)] hover:text-[var(--color-ink)]"
      >
        <SlidersHorizontal className="w-4 h-4" />
        <span>筛选条件</span>
        {Object.keys(values).length > 0 && (
          <span className="bg-[var(--color-coral)] text-white text-xs px-2 py-0.5 rounded-full font-medium">
            {Object.keys(values).length}
          </span>
        )}
      </button>

      {/* Filter Panel Modal */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-[var(--color-ink)]/30 backdrop-blur-sm z-[60] flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <div
            className="bg-[var(--color-paper)] rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-hidden animate-ink-bloom border border-[var(--color-mist)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-[var(--color-mist)]">
              <h3 className="text-lg font-semibold text-[var(--color-ink)]">筛选条件</h3>
              <button
                onClick={handleClose}
                className="p-1.5 hover:bg-[var(--color-mist)]/50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[var(--color-ink-light)]" />
              </button>
            </div>

            {/* Content */}
            <div className="p-5 overflow-y-auto max-h-[60vh] space-y-6">
              {filters.map((filter) => (
                <div key={filter.id}>
                  <label className="block text-sm font-medium text-[var(--color-ink)] mb-3">
                    {filter.label}
                  </label>

                  {filter.type === 'range' && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="flex-1">
                          <input
                            type="number"
                            value={Number((localValues[filter.id] as unknown as string[])?.[0]) || filter.min || 0}
                            onChange={(e) =>
                              updateValue(filter.id, [
                                String(Number(e.target.value)),
                                String((localValues[filter.id] as unknown as string[])?.[1] || filter.max || 100),
                              ])
                            }
                            className="w-full px-4 py-3 border border-[var(--color-mist)] rounded-lg text-sm bg-white focus:outline-none focus:border-[var(--color-coral)] focus:ring-2 focus:ring-[var(--color-coral)]/10 transition-all text-[var(--color-ink)]"
                            placeholder="最小值"
                          />
                        </div>
                        <span className="text-[var(--color-ink-light)]">-</span>
                        <div className="flex-1">
                          <input
                            type="number"
                            value={Number((localValues[filter.id] as unknown as string[])?.[1]) || filter.max || 100}
                            onChange={(e) =>
                              updateValue(filter.id, [
                                String((localValues[filter.id] as unknown as string[])?.[0] || filter.min || 0),
                                String(Number(e.target.value)),
                              ])
                            }
                            className="w-full px-4 py-3 border border-[var(--color-mist)] rounded-lg text-sm bg-white focus:outline-none focus:border-[var(--color-coral)] focus:ring-2 focus:ring-[var(--color-coral)]/10 transition-all text-[var(--color-ink)]"
                            placeholder="最大值"
                          />
                        </div>
                        {filter.unit && <span className="text-[var(--color-ink-light)] text-sm">{filter.unit}</span>}
                      </div>
                    </div>
                  )}

                  {filter.type === 'select' && (
                    <select
                      value={(localValues[filter.id] as string) || ''}
                      onChange={(e) => updateValue(filter.id, e.target.value)}
                      className="w-full px-4 py-3 border border-[var(--color-mist)] rounded-lg text-sm bg-white focus:outline-none focus:border-[var(--color-coral)] focus:ring-2 focus:ring-[var(--color-coral)]/10 transition-all text-[var(--color-ink)]"
                    >
                      <option value="">不限</option>
                      {filter.options?.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  )}

                  {filter.type === 'checkbox' && (
                    <div className="flex flex-wrap gap-2">
                      {filter.options?.map((opt) => (
                        <label
                          key={opt.value}
                          className={`flex items-center gap-2 px-4 py-2.5 border rounded-lg cursor-pointer transition-all ${
                            (localValues[filter.id] as unknown as string[])?.includes(opt.value)
                              ? 'border-[var(--color-coral)] bg-[var(--color-coral)]/10 text-[var(--color-coral)]'
                              : 'border-[var(--color-mist)] hover:border-[var(--color-coral)]/40 bg-white'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={(localValues[filter.id] as unknown as string[])?.includes(opt.value) || false}
                            onChange={(e) => {
                              const current = (localValues[filter.id] as unknown as string[]) || [];
                              if (e.target.checked) {
                                updateValue(filter.id, [...current, opt.value]);
                              } else {
                                updateValue(filter.id, current.filter((v: string) => v !== opt.value));
                              }
                            }}
                            className="sr-only"
                          />
                          <div
                            className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                              (localValues[filter.id] as unknown as string[])?.includes(opt.value)
                                ? 'bg-[var(--color-coral)] border-[var(--color-coral)]'
                                : 'border-[var(--color-mist)]'
                            }`}
                          >
                            {(localValues[filter.id] as unknown as string[])?.includes(opt.value) && (
                              <Check className="w-3 h-3 text-white" />
                            )}
                          </div>
                          <span className="text-sm font-medium text-[var(--color-ink)]">{opt.label}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-5 border-t border-[var(--color-mist)] flex gap-3">
              <button
                onClick={handleReset}
                className="flex-1 px-4 py-3 border border-[var(--color-mist)] rounded-lg hover:bg-[var(--color-mist)]/30 transition-colors font-medium text-[var(--color-ink-light)]"
              >
                重置
              </button>
              <button
                onClick={handleApply}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-[var(--color-coral)] to-[var(--color-coral-dark)] text-white rounded-lg hover:shadow-lg hover:shadow-[var(--color-coral)]/30 transition-all font-medium"
              >
                应用筛选
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
