import type { ReactNode } from 'react';
import Image from 'next/image';
import {
  LuHandshake,
  LuTarget,
  LuTrendingUp,
  LuUsers,
} from 'react-icons/lu';
import {
  HrRecruitmentWhyChooseUsData,
  HrWhyChooseUsItem,
} from '@/types/templates.types';

interface WhyChooseUsProps {
  data: HrRecruitmentWhyChooseUsData;
}

const ICON_MAP: Record<HrWhyChooseUsItem['icon'], ReactNode> = {
  users: <LuUsers size={22} />,
  target: <LuTarget size={22} />,
  chart: <LuTrendingUp size={22} />,
  handshake: <LuHandshake size={22} />,
};

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section
      id="why-choose-us"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Heading, Description & 2x2 Feature Grid */}
          <div className="lg:col-span-6 min-w-0">
            <div className="flex items-center gap-3 mb-4">
              <span
                aria-hidden="true"
                className="w-6 h-[2px] rounded-full bg-[var(--color-primary)] shrink-0"
              />
              <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                {data.eyebrow}
              </p>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.14] tracking-tight mb-4">
              <span className="block text-[var(--color-heading)]">
                {data.titleLine1}
              </span>
              <span className="block text-[var(--color-heading)]">
                {data.titleLine2}
              </span>
              <span className="block text-[var(--color-primary)]">
                {data.titleLine3}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed max-w-lg mb-8">
              {data.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-7">
              {data.items.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className={`min-w-0 ${idx % 2 === 1
                      ? 'sm:border-l sm:border-[var(--color-border)] sm:pl-6'
                      : ''
                    }`}
                >
                  <div className="w-11 h-11 rounded-lg bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center mb-3">
                    {ICON_MAP[item.icon]}
                  </div>
                  <h3 className="text-base sm:text-[17px] font-bold text-[var(--color-heading)] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Leaf-Shaped Image with Corner Shades & Curved Borders */}
          <div className="lg:col-span-6 min-w-0">
            <div className="relative w-full max-w-[620px] mx-auto lg:ml-auto lg:mr-0 py-3 pr-3">
              {/* Top-Right Soft Sage Corner Shade */}
              <div
                aria-hidden="true"
                className="absolute top-0 right-0 w-44 h-44 rounded-2xl bg-[#e6f0d7]"
              />

              {/* Bottom-Right Outer Curved Green Accent */}
              <div
                aria-hidden="true"
                className="absolute bottom-1 right-1 w-24 h-24 rounded-br-[68px] border-b-[2px] border-r-[2px] border-[var(--color-primary)] pointer-events-none z-10"
              />

              {/* Main Image with Asymmetric Leaf Curves & Top-Left Green Border */}
              <div className="relative overflow-hidden rounded-tl-[68px] rounded-br-[68px] rounded-tr-2xl rounded-bl-2xl border-t-[2px] border-l-[2px] border-[var(--color-primary)] bg-[var(--color-bg-soft)] shadow-sm">
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  width={1100}
                  height={1005}
                  unoptimized
                  className="w-full h-[320px] sm:h-[390px] lg:h-[460px] object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
