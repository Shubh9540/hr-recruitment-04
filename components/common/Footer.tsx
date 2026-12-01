import Image from 'next/image';
import Link from 'next/link';
import { FaPhone } from 'react-icons/fa6';
import { FiChevronRight, FiMail, FiMapPin } from 'react-icons/fi';
import { FooterData } from '@/types/templates.types';

interface FooterProps {
  data: FooterData;
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="w-full overflow-hidden bg-[#121617] text-white">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-0 items-start">
          {/* Column 1: Big Footer Logo & Description */}
          <div className="lg:col-span-4 lg:pr-10 min-w-0">
            <Link href="/" className="inline-block mb-4">
              <Image
                src={data.logo}
                alt={data.logoAlt}
                width={520}
                height={150}
                unoptimized
                className="h-16 sm:h-20 lg:h-[84px] w-auto object-contain"
              />
            </Link>

            <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed max-w-sm">
              {data.description}
            </p>
          </div>

          {/* Column 2: Quick Links (2-column grid with vertical divider) */}
          <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:px-10 min-w-0">
            <h3 className="text-xl font-bold text-white leading-tight">
              {data.quickLinksTitle}
            </h3>
            <span
              aria-hidden="true"
              className="block w-10 h-[3px] rounded-full bg-[var(--color-primary)] mt-2 mb-6"
            />

            <ul className="grid grid-cols-2 gap-x-6 gap-y-3.5">
              {data.quickLinks.map((link, idx) => (
                <li key={`${link.id}-${idx}`} className="min-w-0">
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 text-sm sm:text-[15px] text-white/85 hover:text-white transition-colors"
                  >
                    <FiChevronRight
                      size={15}
                      className="text-[var(--color-primary)] shrink-0"
                    />
                    <span className="truncate">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Us (with vertical divider) */}
          <div className="lg:col-span-4 lg:border-l lg:border-white/15 lg:pl-10 min-w-0">
            <h3 className="text-xl font-bold text-white leading-tight">
              {data.contactInfoTitle}
            </h3>
            <span
              aria-hidden="true"
              className="block w-10 h-[3px] rounded-full bg-[var(--color-primary)] mt-2 mb-6"
            />

            <ul className="space-y-4">
              <li className="flex items-start gap-3.5 text-sm sm:text-[15px] text-white/85 leading-relaxed">
                <FiMapPin
                  size={18}
                  className="text-[var(--color-primary)] shrink-0 mt-0.5"
                />
                <span>{data.address}</span>
              </li>

              <li>
                <a
                  href={data.phoneHref}
                  className="inline-flex items-center gap-3.5 text-sm sm:text-[15px] text-white/85 hover:text-white transition-colors"
                >
                  <FaPhone
                    size={15}
                    className="text-[var(--color-primary)] shrink-0"
                  />
                  <span>{data.phone}</span>
                </a>
              </li>

              <li>
                <a
                  href={data.emailHref}
                  className="inline-flex items-center gap-3.5 text-sm sm:text-[15px] text-white/85 hover:text-white transition-colors"
                >
                  <FiMail
                    size={17}
                    className="text-[var(--color-primary)] shrink-0"
                  />
                  <span>{data.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-5 border-t border-white/15 text-xs sm:text-sm text-white/75">
          <p>
            {data.copyright} | {data.poweredByPrefix}{' '}
            <a
              href={data.poweredByHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--color-primary)] hover:underline"
            >
              {data.poweredByLabel}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
