export interface NavLink {
  label: string
  href: string
}

export interface ServiceItem {
  id: string
  number: string
  title: string
  description: string
  highlights: string[]
  icon: 'globe' | 'layers' | 'shield'
  whatsappMessage: string
}

export type PortfolioCategory =
  | 'Todos'
  | 'Sitios Comerciales'
  | 'Plataformas Web'

export interface PortfolioProject {
  id: string
  title: string
  rubro: string
  category: Exclude<PortfolioCategory, 'Todos'>
  domainLabel: string
  description: string
  deliverables: string[]
  imageUrl?: string
  liveUrl: string
  quoteMessage: string
}

export interface OwnProductItem {
  id: string
  name: string
  tagline: string
  description: string
  url: string
  urlLabel: string
  highlights: string[]
  badge: string
  icon: 'boxes' | 'book'
}

export interface ProcessStep {
  number: string
  title: string
  description: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export interface LeadershipConfig {
  eyebrow: string
  name: string
  role: string
  bio: string
  photoUrl: string
  profileUrl: string
  profileLabel: string
  linkedinUrl: string
}

export interface SiteConfig {
  brand: {
    name: string
    displayName: string
    copyrightYear: number
    technicalProfileUrl: string
    technicalProfileLabel: string
  }
  contact: {
    whatsappNumberDisplay: string
    whatsappBaseUrl: string
    defaultMessage: string
    floatingMessage: string
    portfolioDemoMessage: string
    finalCtaMessage: string
  }
  navigation: NavLink[]
  hero: {
    badge: string
    titleLead: string
    titlePrefix: string
    titleHighlight: string
    subtitle: string
    primaryCta: string
    secondaryCta: string
    secondaryCtaHref: string
    trustPoints: string[]
  }
  services: {
    eyebrow: string
    title: string
    subtitle: string
    items: ServiceItem[]
  }
  portfolio: {
    eyebrow: string
    title: string
    subtitle: string
    categories: PortfolioCategory[]
    projects: PortfolioProject[]
    demoCalloutTitle: string
    demoCalloutText: string
    demoCalloutCta: string
  }
  products: {
    eyebrow: string
    title: string
    subtitle: string
    items: OwnProductItem[]
  }
  process: {
    eyebrow: string
    title: string
    subtitle: string
    steps: ProcessStep[]
  }
  faq: {
    eyebrow: string
    title: string
    subtitle: string
    items: FaqItem[]
  }
  leadership: LeadershipConfig
  finalCta: {
    eyebrow: string
    title: string
    subtitle: string
    buttonLabel: string
  }
}
