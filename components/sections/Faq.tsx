'use client';

import { useState } from 'react';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { HrRecruitmentFaqData } from '@/types/templates.types';

interface FaqProps {
  data: HrRecruitmentFaqData;
}

export function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 lg:mb-10">
          <div className="inline-flex items-center justify-center gap-3 mb-3">
            <span
              aria-hidden="true"
              className="w-6 h-[2px] rounded-full bg-[var(--color-primary)] shrink-0"
            />
            <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
              {data.eyebrow}
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] tracking-tight">
            <span className="text-[var(--color-heading)]">
              {data.titlePart1}{' '}
            </span>
            <span className="text-[var(--color-primary)]">
              {data.titlePart2}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--color-text)] max-w-2xl mx-auto mt-3 leading-relaxed">
            {data.description}
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-[820px] mx-auto space-y-3">
          {data.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={`${item.id}-${idx}`}
                className={`overflow-hidden rounded-xl transition-all ${
                  isOpen
                    ? 'shadow-sm border border-[var(--color-primary)]'
                    : 'border border-[var(--color-border)] bg-[var(--color-card)]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className={`w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left transition-colors ${
                    isOpen
                      ? 'bg-[var(--color-primary)] text-white'
                      : 'bg-[var(--color-card)] text-[var(--color-heading)] hover:bg-[var(--color-primary-soft)]'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold leading-snug">
                    {item.question}
                  </span>

                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-white text-[var(--color-primary)]'
                        : 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]'
                    }`}
                  >
                    {isOpen ? <FiMinus size={16} /> : <FiPlus size={16} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="bg-[var(--color-primary-soft)]/60 px-5 sm:px-6 py-4 text-sm sm:text-[15px] text-[var(--color-text)] leading-relaxed border-t border-[var(--color-border)]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

