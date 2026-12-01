export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface FooterData {
  logo: string;
  logoAlt: string;
  description: string;
  quickLinksTitle: string;
  quickLinks: NavLinkItem[];
  contactInfoTitle: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  address: string;
  copyright: string;
  poweredByPrefix: string;
  poweredByLabel: string;
  poweredByHref: string;
}

export interface HrRecruitmentHeaderData {
  logo: string;
  logoAlt: string;
  navLinks: NavLinkItem[];
  ctaLabel: string;
  ctaHref: string;
  mobileMenuLabel: string;
  closeMenuLabel: string;
}

export interface HrRecruitmentHeroData {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface HrRecruitmentAboutUsData {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  titleLine3: string;
  description: string;
  leftImage: string;
  leftImageAlt: string;
  rightImage: string;
  rightImageAlt: string;
}

export interface HrWhyChooseUsItem {
  id: string;
  icon: 'users' | 'target' | 'chart' | 'handshake';
  title: string;
  description: string;
}

export interface HrRecruitmentWhyChooseUsData {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  titleLine3: string;
  description: string;
  items: HrWhyChooseUsItem[];
  image: string;
  imageAlt: string;
}

export interface HrServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  bullets: string[];
}

export interface HrRecruitmentServicesData {
  eyebrow: string;
  titleLine1: string;
  titleLine2Prefix: string;
  titleLine2Accent: string;
  image: string;
  imageAlt: string;
  items: HrServiceItem[];
}

export interface HrRecruitmentContactData {
  eyebrow: string;
  titlePart1: string;
  titlePart2: string;
  image: string;
  imageAlt: string;
  namePlaceholder: string;
  phonePlaceholder: string;
  emailPlaceholder: string;
  servicePlaceholder: string;
  serviceOptions: string[];
  messagePlaceholder: string;
  submitLabel: string;
  consentPrefix: string;
  consentLinkLabel: string;
  successTitle: string;
  successMessage: string;
  resetLabel: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
  avatarAlt: string;
}

export interface HrRecruitmentTestimonialsData {
  eyebrow: string;
  titlePart1: string;
  titlePart2: string;
  description: string;
  prevLabel: string;
  nextLabel: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface HrRecruitmentFaqData {
  eyebrow: string;
  titlePart1: string;
  titlePart2: string;
  description: string;
  items: FaqItem[];
}

export interface HomeComponentEntry {
  key: 'Hero' | 'AboutUs' | 'WhyChooseUs' | 'Services' | 'Testimonials' | 'Faq' | 'Contact';
  component: string;
}

export interface HrRecruitmentTemplateData {
  common: {
    theme: {
      fontFamily: string;
      displayFontFamily: string;
    };
    Footer: FooterData;
  };
  categories: {
    HrRecruitment: {
      sections: {
        Header: {
          variants: {
            HrRecruitmentHeader2: HrRecruitmentHeaderData;
          };
        };
        Hero: {
          variants: {
            HrRecruitmentHero2: HrRecruitmentHeroData;
          };
        };
        AboutUs: {
          variants: {
            HrRecruitmentAboutUs2: HrRecruitmentAboutUsData;
          };
        };
        WhyChooseUs: {
          variants: {
            HrRecruitmentWhyChooseUs2: HrRecruitmentWhyChooseUsData;
          };
        };
        Services: {
          variants: {
            HrRecruitmentServices2: HrRecruitmentServicesData;
          };
        };
        Testimonials: {
          variants: {
            HrRecruitmentTestimonials2: HrRecruitmentTestimonialsData;
          };
        };
        Faq: {
          variants: {
            HrRecruitmentFaq2: HrRecruitmentFaqData;
          };
        };
        Contact: {
          variants: {
            HrRecruitmentContact2: HrRecruitmentContactData;
          };
        };
      };
    };
  };
  pages: {
    home: {
      components: HomeComponentEntry[];
    };
  };
}
