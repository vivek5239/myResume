export type AccentTheme = 'teal' | 'blue' | 'purple'

export interface StatItem {
  label: string
  value: string
  icon: 'Clock' | 'Award' | 'CheckCircle' | 'Cloud' | 'Sparkles' | 'Layers' | string
  color: string
  description: string
}

export interface ExperienceItem {
  company: string
  domain: string
  monogram: string
  brandColor?: string
  title: string
  period: string
  focus: 'Architecture' | 'ITOM & CMDB' | 'Platform & Dev'
  location?: string
  highlights?: string[]
  responsibilities: string[]
}

export interface CertificationItem {
  name: string
  tier: 'Apex' | 'Community' | 'Specialist' | 'Core'
  issuer?: string
}

export interface AppreciationItem {
  name: string
  title: string
  category: 'Enterprise Leadership' | 'Community Recognition' | 'Client Feedback'
  excerpt: string
  image: string
}

export interface ResumeData {
  name: string
  title: string
  tagline?: string
  availability?: string
  workAuthorization?: string
  avatarUrl: string
  contact: {
    email: string
    phone: string
    location: string
    linkedin: string
    github: string
    website?: string
  }
  stats: StatItem[]
  summary: string[]
  pillars?: {
    title: string
    description: string
    tags: string[]
  }[]
  skills: Record<string, string[]>
  experience: ExperienceItem[]
  certifications: (string | CertificationItem)[]
  badges: string[]
  appreciations: AppreciationItem[]
}
