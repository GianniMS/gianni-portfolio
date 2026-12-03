import { PortfolioItem } from '@/types'

export const CATEGORIES: PortfolioItem['category'][] = [
  'project',
  'open-source',
  'experience',
  'certificate',
  'award',
  'press',
]

export const CATEGORY_LABELS: Record<PortfolioItem['category'], string> = {
  project: 'Projects',
  'open-source': 'Open Source',
  experience: 'Experience',
  certificate: 'Certificates',
  press: 'Press',
  award: 'Awards',
}
