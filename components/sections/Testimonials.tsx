'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FaQuoteLeft, FaStar } from 'react-icons/fa6';
import {
  HrRecruitmentTestimonialsData,
  TestimonialItem,
} from '@/types/templates.types';

interface TestimonialsProps {
  data: HrRecruitmentTestimonialsData;
}

function TestimonialCard({
  item,
  isActive,
}: {
  item: TestimonialItem;
  isActive: boolean;
}) {
  return (
    <article
      className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-[var(--color-card)] p-6 sm:p-7 transition-all duration-300 ${
        isActive
          ? 'border-[1.5px] border-[var(--color-primary)] shadow-[0_12px_32px_rgba(108,164,21,0.12)]'
          : 'border border-[var(--color-border)] shadow-sm'
      }`}
    >
      {/* Active Card Bottom-Right Soft Green Corner Shape */}
      {isActive && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-3 -right-3 w-24 h-20 rounded-tl-[48px] bg-[#eaf4da]"
        />
      )}

      <div className="relative z-10">
        {/* Top Row: Quote Icon + 5 Stars */}
        <div className="flex items-center gap-3 mb-4">
          <FaQuoteLeft
            size={28}
            className="text-[#cde4a8] shrink-0"
            aria-hidden="true"
          />
          <div
            className="flex items-center gap-1 text-[#f59e0b]"
            aria-label={`${item.rating} out of 5 stars`}
          >
            {Array.from({ length: item.rating }).map((_, sIdx) => (
              <FaStar key={`${item.id}-star-${sIdx}`} size={14} />
            ))}
          </div>
        </div>

        {/* Quote Text */}
        <p className="text-sm sm:text-[15px] text-[var(--color-text)] leading-relaxed mb-6">
          &ldquo;{item.quote}&rdquo;
        </p>
      </div>

      {/* Author Row */}
      <div className="relative z-10 pt-4 border-t border-[var(--color-border)] flex items-center gap-3.5">
        <div className="relative w-11 h-11 rounded-full overflow-hidden bg-[var(--color-bg-soft)] shrink-0">
          <Image
            src={item.avatar}
            alt={item.avatarAlt}
            width={240}
            height={240}
            unoptimized
            className="w-full h-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <h3 className="text-sm sm:text-[15px] font-bold text-[var(--color-heading)] truncate">
            {item.name}
          </h3>
          <p className="text-xs sm:text-[13px] text-[var(--color-text-muted)] truncate">
            {item.role}
          </p>
        </div>
      </div>
    </article>
  );
}

export function Testimonials({ data }: TestimonialsProps) {
  const isSlider = data.items.length > 3;
  const sliderItems =
    isSlider && data.items.length < 6
      ? [...data.items, ...data.items]
      : data.items;
  const [isPaused, setIsPaused] = useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
    startIndex: 1,
  });
  const [selectedIndex, setSelectedIndex] = useState(
    data.items.length > 1 ? 1 : 0
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || !isSlider) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, isSlider, onSelect]);

  useEffect(() => {
    if (!emblaApi || !isSlider || isPaused) return;
    const timer = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 4500);
    return () => window.clearInterval(timer);
  }, [emblaApi, isSlider, isPaused]);

  return (
    <section
      id="testimonials"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
          <div className="inline-flex items-center justify-center gap-3 mb-3">
            <span
              aria-hidden="true"
              className="w-6 h-[2px] rounded-full bg-[var(--color-primary)] shrink-0"
            />
            <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
              {data.eyebrow}
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.15] tracking-tight mb-3">
            <span className="block text-[var(--color-heading)]">
              {data.titlePart1}
            </span>
            <span className="block text-[var(--color-primary)]">
              {data.titlePart2}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
            {data.description}
          </p>
        </div>

        {/* Conditional: Static Grid when <= 3 items, Slider when > 3 items */}
        {!isSlider ? (
          <div
            className={`grid gap-6 ${
              data.items.length === 1
                ? 'grid-cols-1 max-w-md mx-auto'
                : data.items.length === 2
                  ? 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto'
                  : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {data.items.map((item, idx) => (
              <TestimonialCard
                key={`${item.id}-${idx}`}
                item={item}
                isActive={
                  data.items.length === 3 ? idx === 1 : idx === 0
                }
              />
            ))}
          </div>
        ) : (
          <div
            className="relative sm:px-14"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Left Arrow */}
            <button
              type="button"
              aria-label={data.prevLabel}
              onClick={() => emblaApi?.scrollPrev()}
              className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-heading)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] shadow-sm transition-colors absolute left-0 top-1/2 -translate-y-1/2 z-20"
            >
              <FiChevronLeft size={20} />
            </button>

            {/* Right Arrow */}
            <button
              type="button"
              aria-label={data.nextLabel}
              onClick={() => emblaApi?.scrollNext()}
              className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-heading)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] shadow-sm transition-colors absolute right-0 top-1/2 -translate-y-1/2 z-20"
            >
              <FiChevronRight size={20} />
            </button>

            {/* Embla Viewport */}
            <div ref={emblaRef} className="overflow-hidden px-1 py-2">
              <div className="flex -ml-6">
                {sliderItems.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className="min-w-0 flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.3333%] pl-6"
                  >
                    <TestimonialCard
                      item={item}
                      isActive={idx === selectedIndex}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile Arrow Controls + Pagination Dots */}
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                aria-label={data.prevLabel}
                onClick={() => emblaApi?.scrollPrev()}
                className="sm:hidden flex items-center justify-center w-9 h-9 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-heading)] shadow-sm"
              >
                <FiChevronLeft size={18} />
              </button>

              <div className="flex items-center gap-2">
                {data.items.map((item, idx) => {
                  const activeDot = selectedIndex % data.items.length === idx;
                  return (
                    <button
                      key={`${item.id}-dot-${idx}`}
                      type="button"
                      aria-label={`Slide ${idx + 1}`}
                      onClick={() => emblaApi?.scrollTo(idx)}
                      className={`h-2.5 rounded-full transition-all ${
                        activeDot
                          ? 'w-2.5 bg-[var(--color-primary)]'
                          : 'w-2.5 bg-[var(--color-border)] hover:bg-[var(--color-text-muted)]'
                      }`}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                aria-label={data.nextLabel}
                onClick={() => emblaApi?.scrollNext()}
                className="sm:hidden flex items-center justify-center w-9 h-9 rounded-full bg-[var(--color-card)] border border-[var(--color-border)] text-[var(--color-heading)] shadow-sm"
              >
                <FiChevronRight size={18} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
