/**
 * Long-form case studies. One file per case holds every language, so text,
 * media and numbers are reviewed together. Adding a case = one new file plus
 * an entry in `./index.ts`.
 */

export interface CaseImage {
  src: string
  width: number
  height: number
  alt: string
  caption?: string
}

export interface CaseVideo {
  src: string
  poster: string
  width: number
  height: number
  label: string
  caption: string
}

/** A layered stack, drawn top to bottom from most stable to most volatile. */
export interface CaseStack {
  title: string
  from: string
  to: string
  layers: { name: string; changes: string; content: string }[]
}

export interface CaseTable {
  title: string
  columns: string[]
  rows: string[][]
  note?: string
}

export interface CaseSection {
  /** Anchor id, used by the table of contents. */
  id: string
  title: string
  body?: string[]
  /** Titled short blocks, e.g. one per decision or mistake. */
  blocks?: { kicker: string; title: string; text: string }[]
  list?: string[]
  /** Fine print that must travel with the numbers above it. */
  note?: string
  stack?: CaseStack
  tables?: CaseTable[]
  figures?: CaseImage[]
  video?: CaseVideo
  /** Sources for the claims in this section. */
  links?: { href: string; label: string }[]
}

export interface CaseStudy {
  title: string
  /** Page `<title>` and social card title. */
  metaTitle: string
  description: string
  kicker: string
  lead: string
  facts: { label: string; value: string }[]
  cover: CaseImage
  links: { href: string; label: string }[]
  sections: CaseSection[]
}
