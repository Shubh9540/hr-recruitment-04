import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import rawData from '@/data/templates.json';
import { HrRecruitmentTemplateData } from '@/types/templates.types';
import { Header } from '@/components/common/Header';
import { Footer } from '@/components/common/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Workelix | HR Consultancy & Recruitment Solutions',
  description:
    'Workelix HR Consultancy delivers strategic talent acquisition, executive search, staffing, and workforce management solutions for growing businesses.',
  icons: {
    icon: '/main logo/header logo.webp',
  },
};

function extractFontName(value: string): string {
  return value.split(',')[0].replace(/['"]/g, '').trim();
}

function buildGoogleFontsUrl(fonts: string[]): string {
  const unique = [...new Set(fonts.map(extractFontName).filter(Boolean))];
  const families = unique
    .map((name) => `family=${encodeURIComponent(name)}:wght@400;500;600;700`)
    .join('&');
  return `https://fonts.googleapis.com/css2?${families}&display=swap`;
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const data = rawData as HrRecruitmentTemplateData;
  const sections = data.categories.HrRecruitment.sections;
  const bodyFont = extractFontName(data.common.theme.fontFamily);
  const displayFont = extractFontName(data.common.theme.displayFontFamily);
  const googleFontsHref = buildGoogleFontsUrl([bodyFont, displayFont]);

  const fontStyle = {
    '--font-site': `'${bodyFont}', system-ui, sans-serif`,
    '--font-display-site': `'${displayFont}', Georgia, serif`,
    fontFamily: `'${bodyFont}', system-ui, sans-serif`,
  } as CSSProperties;

  return (
    <html lang="en" className="scroll-smooth overflow-x-clip w-full relative">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={googleFontsHref} />
      </head>
      <body style={fontStyle} className="font-sans antialiased overflow-x-clip w-full relative">
        <Header data={sections.Header.variants.HrRecruitmentHeader2} />
        {children}
        <Footer data={data.common.Footer} />
      </body>
    </html>
  );
}
