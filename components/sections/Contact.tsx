'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { FiCheckCircle, FiChevronDown, FiSend } from 'react-icons/fi';
import { HrRecruitmentContactData } from '@/types/templates.types';

interface ContactProps {
  data: HrRecruitmentContactData;
}

export function Contact({ data }: ContactProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setPhone('');
    setEmail('');
    setService('');
    setMessage('');
    setConsent(false);
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-[#dfe6e2] py-8 lg:py-14"
    >
      {/* Desktop Left-to-Full Background Photo */}
      <div className="hidden lg:block absolute inset-y-0 left-0 w-[62%] pointer-events-none">
        <Image
          src={data.image}
          alt={data.imageAlt}
          fill
          unoptimized
          sizes="62vw"
          className="object-cover object-top"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-36 bg-gradient-to-l from-[#dfe6e2] to-transparent"
        />
      </div>

      {/* Mobile Top Photo */}
      <div className="lg:hidden relative w-full h-[260px] sm:h-[320px] mb-6 overflow-hidden">
        <Image
          src={data.image}
          alt={data.imageAlt}
          fill
          unoptimized
          sizes="100vw"
          className="object-cover object-top"
        />
      </div>

      {/* Floating Right Form Card */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="relative w-full max-w-[590px] mx-auto lg:ml-auto lg:mr-0 rounded-2xl bg-[var(--color-card)] p-6 sm:p-9 lg:p-10 shadow-[0_18px_50px_rgba(27,34,36,0.12)]">
          {/* Top-Right Green Corner Border Accent */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 w-16 h-20 rounded-tr-xl border-t-[1.5px] border-r-[1.5px] border-[var(--color-primary)]"
          />

          {/* Bottom-Left Green Corner Border Accent */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 w-16 h-12 rounded-bl-xl border-b-[1.5px] border-l-[1.5px] border-[var(--color-primary)]"
          />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-3">
              <span
                aria-hidden="true"
                className="w-6 h-[2px] rounded-full bg-[var(--color-primary)] shrink-0"
              />
              <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
                {data.eyebrow}
              </p>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold leading-[1.15] tracking-tight mb-7">
              <span className="block text-[var(--color-heading)]">
                {data.titlePart1}
              </span>
              <span className="block text-[var(--color-primary)]">
                {data.titlePart2}
              </span>
            </h2>

            {submitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] flex items-center justify-center">
                  <FiCheckCircle size={28} />
                </div>
                <h3 className="text-xl font-bold text-[var(--color-heading)]">
                  {data.successTitle}
                </h3>
                <p className="text-sm sm:text-base text-[var(--color-text)] max-w-md mx-auto">
                  {data.successMessage}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-7 py-2.5 text-sm font-semibold text-white transition-colors"
                >
                  {data.resetLabel}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={data.namePlaceholder}
                    className="w-full border-b border-[var(--color-border)] focus:border-[var(--color-primary)] bg-transparent py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] outline-none transition-colors"
                  />

                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={data.phonePlaceholder}
                    className="w-full border-b border-[var(--color-border)] focus:border-[var(--color-primary)] bg-transparent py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] outline-none transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={data.emailPlaceholder}
                    className="w-full border-b border-[var(--color-border)] focus:border-[var(--color-primary)] bg-transparent py-2.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] outline-none transition-colors"
                  />

                  <div className="relative">
                    <select
                      required
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className={`w-full appearance-none border-b border-[var(--color-border)] focus:border-[var(--color-primary)] bg-transparent py-2.5 pr-7 text-sm outline-none transition-colors ${
                        service
                          ? 'text-[var(--color-heading)]'
                          : 'text-[var(--color-text-muted)]'
                      }`}
                    >
                      <option value="" disabled>
                        {data.servicePlaceholder}
                      </option>
                      {data.serviceOptions.map((opt, idx) => (
                        <option
                          key={`${opt}-${idx}`}
                          value={opt}
                          className="text-[var(--color-heading)]"
                        >
                          {opt}
                        </option>
                      ))}
                    </select>
                    <FiChevronDown
                      size={16}
                      className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-[var(--color-heading)]"
                    />
                  </div>
                </div>

                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={data.messagePlaceholder}
                  className="w-full rounded-lg bg-[var(--color-bg-soft)] border border-[var(--color-border)] focus:border-[var(--color-primary)] px-4 py-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] outline-none transition-colors resize-y"
                />

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2.5 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-colors"
                  >
                    <FiSend size={15} />
                    <span>{data.submitLabel}</span>
                  </button>
                </div>

                <label className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[var(--color-text-muted)] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="h-4 w-4 rounded border-[var(--color-border)] accent-[var(--color-primary)]"
                  />
                  <span>
                    {data.consentPrefix}{' '}
                    <span className="underline text-[var(--color-heading)]">
                      {data.consentLinkLabel}
                    </span>
                  </span>
                </label>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
