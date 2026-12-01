'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { HrRecruitmentServicesData } from '@/types/templates.types';

interface ServicesProps {
  data: HrRecruitmentServicesData;
}

export function Services({ data }: ServicesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [translateY, setTranslateY] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      if (window.innerWidth < 1024) {
        setTranslateY(0);
        return;
      }

      const sectionEl = sectionRef.current;
      const stickyEl = stickyRef.current;
      const viewportEl = viewportRef.current;
      const listEl = listRef.current;

      if (!sectionEl || !stickyEl || !viewportEl || !listEl) return;

      const rect = sectionEl.getBoundingClientRect();
      const stickyTop = 100;
      const scrollableTrack = sectionEl.offsetHeight - stickyEl.offsetHeight - stickyTop;

      if (scrollableTrack <= 0) {
        setTranslateY(0);
        return;
      }

      const scrolled = Math.min(scrollableTrack, Math.max(0, stickyTop - rect.top));
      const progress = scrolled / scrollableTrack;
      const maxTranslate = Math.max(0, listEl.scrollHeight - viewportEl.clientHeight);

      setTranslateY(progress * maxTranslate);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [data.items.length]);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="w-full overflow-x-clip bg-[var(--color-bg-main)] py-8 lg:py-0 lg:min-h-[240vh]"
    >
      <div
        ref={stickyRef}
        className="lg:sticky lg:top-[100px] lg:py-14 max-w-[1280px] mx-auto px-4 lg:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Fixed Team Photo */}
          <div className="lg:col-span-5 min-w-0">
            <div className="relative w-full overflow-hidden rounded-2xl bg-[var(--color-bg-soft)] shadow-sm">
              <Image
                src={data.image}
                alt={data.imageAlt}
                width={1100}
                height={1005}
                unoptimized
                className="w-full h-[300px] sm:h-[360px] lg:h-[440px] object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Fixed Heading + Scroll-Driven Services List */}
          <div className="lg:col-span-7 min-w-0">
            <div className="mb-6">
              <span className="inline-block rounded-full border border-[var(--color-primary)] px-4 py-1 text-xs sm:text-[13px] font-semibold text-[var(--color-heading)] mb-4">
                {data.eyebrow}
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold leading-[1.16] tracking-tight text-[var(--color-heading)]">
                <span className="block">{data.titleLine1}</span>
                <span className="block">
                  {data.titleLine2Prefix}{' '}
                  <span className="text-[var(--color-primary)]">
                    {data.titleLine2Accent}
                  </span>
                </span>
              </h2>
            </div>

            <div
              ref={viewportRef}
              className="lg:h-[295px] lg:overflow-hidden relative"
            >
              <div
                ref={listRef}
                style={{ transform: `translate3d(0, -${translateY}px, 0)` }}
                className="space-y-7 will-change-transform transition-transform duration-75 ease-out"
              >
                {data.items.map((item, idx) => (
                  <div key={`${item.id}-${idx}`} className="min-w-0">
                    <div className="text-4xl sm:text-[44px] font-bold leading-none text-[#e2e5e3] mb-2 select-none">
                      {item.number}
                    </div>

                    <div className="ml-5 sm:ml-8 border-l-2 border-[var(--color-primary)] pl-4 sm:pl-5">
                      <h3 className="text-lg sm:text-xl font-bold text-[var(--color-heading)] mb-1.5">
                        {item.title}
                      </h3>

                      <p className="text-sm sm:text-[15px] text-[var(--color-text)] leading-relaxed mb-3">
                        {item.description}
                      </p>

                      <ul className="space-y-1.5">
                        {item.bullets.map((bullet, bIdx) => (
                          <li
                            key={`${item.id}-bullet-${bIdx}`}
                            className="flex items-center gap-2.5 text-sm text-[var(--color-heading)] font-medium"
                          >
                            <span
                              aria-hidden="true"
                              className="w-2 h-2 rounded-full bg-[var(--color-primary)] shrink-0"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
