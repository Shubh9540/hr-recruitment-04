import Image from 'next/image';
import { HrRecruitmentAboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: HrRecruitmentAboutUsData;
}

export function AboutUs({ data }: AboutUsProps) {
  return (
    <section
      id="about"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Eyebrow, Heading, Indented Description & Team Photo */}
          <div className="lg:col-span-5 min-w-0 flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <span
                aria-hidden="true"
                className="w-6 h-[2px] rounded-full bg-[var(--color-primary)] shrink-0"
              />
              <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                {data.eyebrow}
              </p>
            </div>

            <h2 className="flex flex-col gap-1.5 sm:gap-2 text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight tracking-tight mb-5">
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

            <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed lg:pl-10 mb-8 lg:mb-10">
              {data.description}
            </p>

            <div className="lg:pl-14">
              <div className="relative w-full overflow-hidden bg-[var(--color-bg-soft)] shadow-sm">
                <Image
                  src={data.leftImage}
                  alt={data.leftImageAlt}
                  width={1000}
                  height={1058}
                  unoptimized
                  className="w-full aspect-[5/6] object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Large Consultation Photo */}
          <div className="lg:col-span-7 min-w-0">
            <div className="relative w-full overflow-hidden bg-[var(--color-bg-soft)] shadow-sm">
              <Image
                src={data.rightImage}
                alt={data.rightImageAlt}
                width={1100}
                height={1114}
                unoptimized
                className="w-full aspect-square lg:aspect-[1/1] object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
