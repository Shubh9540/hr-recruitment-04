'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiMenu, FiX } from 'react-icons/fi';
import { HrRecruitmentHeaderData } from '@/types/templates.types';

interface HeaderProps {
  data: HrRecruitmentHeaderData;
}

export function Header({ data }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(
    data.navLinks[0]?.href ?? '/'
  );

  useEffect(() => {
    const sectionHrefs = [
      ...data.navLinks.map((l) => l.href),
      data.ctaHref,
    ].filter((href) => href.includes('#'));

    const updateActiveSection = () => {
      if (window.scrollY < 120) {
        setActiveHref(data.navLinks[0]?.href ?? '/');
        return;
      }

      const offset = 160;
      let currentHref = data.navLinks[0]?.href ?? '/';

      for (const href of sectionHrefs) {
        const id = href.split('#')[1];
        if (!id) continue;
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset) {
          currentHref = href;
        }
      }

      setActiveHref(currentHref);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, [data.navLinks, data.ctaHref]);

  const isCtaActive = activeHref === data.ctaHref;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--color-border)] bg-[var(--color-bg-main)] shadow-[0_2px_10px_rgba(27,34,36,0.04)]">
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 py-2.5 flex items-center justify-between gap-4">
        {/* Left: Brand Logo + Vertical Divider */}
        <div className="flex items-center gap-5 lg:gap-6 shrink-0">
          <Link
            href="/"
            onClick={() => setActiveHref(data.navLinks[0]?.href ?? '/')}
            className="flex items-center shrink-0"
          >
            <Image
              src={data.logo}
              alt={data.logoAlt}
              width={520}
              height={150}
              unoptimized
              priority
              className="h-14 sm:h-16 lg:h-[78px] xl:h-[84px] w-auto object-contain"
            />
          </Link>

          <span
            aria-hidden="true"
            className="hidden lg:block h-8 w-px bg-[var(--color-border)]"
          />
        </div>

        {/* Center/Right: Navigation Links + CTA Button */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-6 xl:gap-7 text-[15px] font-medium text-[var(--color-heading)]"
          >
            {data.navLinks.map((link, idx) => {
              const isActive = activeHref === link.href;
              return (
                <Link
                  key={`${link.id}-${idx}`}
                  href={link.href}
                  onClick={() => setActiveHref(link.href)}
                  className={`relative whitespace-nowrap py-1.5 transition-colors ${
                    isActive
                      ? 'text-[var(--color-primary)] font-semibold'
                      : 'text-[var(--color-heading)] hover:text-[var(--color-primary)]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[var(--color-primary)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <Link
            href={data.ctaHref}
            onClick={() => setActiveHref(data.ctaHref)}
            className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-[14px] font-semibold text-white transition-all shrink-0 whitespace-nowrap ${
              isCtaActive
                ? 'bg-[var(--color-primary-dark)] ring-2 ring-[var(--color-primary)] ring-offset-2 shadow-md'
                : 'bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] shadow-sm'
            }`}
          >
            <span>{data.ctaLabel}</span>
            <FiArrowRight size={15} className="shrink-0" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={mobileOpen ? data.closeMenuLabel : data.mobileMenuLabel}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 text-[var(--color-heading)] hover:text-[var(--color-primary)] transition-colors"
        >
          {mobileOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 z-50 bg-[var(--color-bg-main)] border-t border-[var(--color-border)] shadow-lg px-4 py-5 space-y-4">
          <nav className="flex flex-col gap-1.5">
            {data.navLinks.map((link, idx) => {
              const isActive = activeHref === link.href;
              return (
                <Link
                  key={`${link.id}-${idx}`}
                  href={link.href}
                  onClick={() => {
                    setActiveHref(link.href);
                    setMobileOpen(false);
                  }}
                  className={`rounded-lg px-4 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)] font-semibold border-l-4 border-[var(--color-primary)]'
                      : 'text-[var(--color-heading)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-[var(--color-border)]">
            <Link
              href={data.ctaHref}
              onClick={() => {
                setActiveHref(data.ctaHref);
                setMobileOpen(false);
              }}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-semibold text-white transition-all ${
                isCtaActive
                  ? 'bg-[var(--color-primary-dark)] ring-2 ring-[var(--color-primary)] ring-offset-2 shadow-md'
                  : 'bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] shadow-sm'
              }`}
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight size={16} className="shrink-0" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
