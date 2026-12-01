'use client';

import Image from 'next/image';
import { HrRecruitmentHeroData } from '@/types/templates.types';

interface HeroProps {
  data: HrRecruitmentHeroData;
}

export function Hero({ data }: HeroProps) {
  return (
    <section id="hero" className="w-full overflow-hidden bg-[var(--color-bg-main)]">
      {/* Top Text Area with Soft Radial Glow */}
      <div className="hero-surface w-full py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <span
              aria-hidden="true"
              className="w-6 h-[2px] rounded-full bg-[var(--color-primary)] shrink-0"
            />
            <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
              {data.eyebrow}
            </p>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-10">
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold leading-[1.12] tracking-tight max-w-2xl">
              <span className="block text-[var(--color-heading)]">
                {data.titleLine1}
              </span>
              <span className="block text-[var(--color-primary)]">
                {data.titleLine2}
              </span>
            </h1>

            <div className="flex items-center gap-6 lg:gap-8 lg:max-w-md">
              <span
                aria-hidden="true"
                className="hidden lg:block w-px h-20 bg-[var(--color-border)] shrink-0"
              />
              <p className="text-base sm:text-[17px] text-[var(--color-text)] leading-relaxed">
                {data.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Full-Width Corporate Team Banner */}
      <div className="relative w-full h-[220px] sm:h-[300px] lg:h-[380px] xl:h-[420px] overflow-hidden">
        <Image
          src={data.image}
          alt={data.imageAlt}
          fill
          unoptimized
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
    </section>
  );
}
