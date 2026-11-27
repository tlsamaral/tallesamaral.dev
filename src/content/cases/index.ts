import type { Locale } from '@/app/i18n/config'
import { lery } from './lery'
import type { CaseStudy } from './types'

export interface CaseEntry {
  slug: string
  year: string
  /** ISO date of the last meaningful change. */
  updated: string
  copy: Record<Locale, CaseStudy>
}

export const cases: CaseEntry[] = [lery]

export const getCase = (slug: string) => cases.find((c) => c.slug === slug)

export const casePath = (locale: Locale, slug: string) =>
  `/${locale}/cases/${slug}`
