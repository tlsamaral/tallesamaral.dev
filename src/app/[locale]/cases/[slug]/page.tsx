import { ArrowLeftIcon, ArrowUpRightIcon } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Locale } from '@/app/i18n/config'
import { getDictionary, isLocale } from '@/app/i18n/get-dictonary'
import { localizedAlternates, ogLocale } from '@/app/i18n/metadata'
import { CaseFigure } from '@/components/case/case-figure'
import { CaseLayers } from '@/components/case/case-layers'
import { CaseDataTable } from '@/components/case/case-table'
import { CaseVideo } from '@/components/case/case-video'
import { JsonLd } from '@/components/site/json-ld'
import { PageShell } from '@/components/site/page-shell'
import { arrowNudge, buttonStyles } from '@/components/site/styles'
import { cases, getCase } from '@/content/cases'
import type { CaseSection } from '@/content/cases/types'
import { site } from '@/content/site'
import { caseGraph } from '@/lib/seo'
import { cn } from '@/lib/utils'

interface PageProps {
  params: Promise<{ locale: string; slug: string }>
}

export const dynamicParams = false

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale, slug } = await params
  const entry = getCase(slug)
  if (!isLocale(locale) || !entry) return {}
  const copy = entry.copy[locale]
  const image = {
    url: copy.cover.src,
    width: copy.cover.width,
    height: copy.cover.height,
    alt: copy.cover.alt,
  }

  return {
    title: { absolute: `${copy.metaTitle} — ${site.name}` },
    description: copy.description,
    alternates: localizedAlternates(locale, `/cases/${slug}`),
    openGraph: {
      type: 'article',
      siteName: site.name,
      title: copy.metaTitle,
      description: copy.description,
      locale: ogLocale[locale],
      url: `/${locale}/cases/${slug}`,
      modifiedTime: entry.updated,
      authors: [site.name],
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      creator: '@tlsamaral_',
      title: copy.metaTitle,
      description: copy.description,
      images: [image.url],
    },
  }
}

function Section({
  section,
  index,
  openLabel,
}: {
  section: CaseSection
  index: number
  openLabel: string
}) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className="border-t border-border pt-8"
    >
      <div data-reveal>
        <p className="font-mono text-xs text-faint">
          {String(index + 1).padStart(2, '0')}
        </p>
        <h2
          id={`${section.id}-title`}
          className="mt-2 text-[clamp(1.5rem,3vw,2rem)] font-medium leading-tight tracking-[-0.03em]"
        >
          {section.title}
        </h2>
      </div>

      {section.body?.map((paragraph) => (
        <p
          key={paragraph}
          data-reveal
          className="mt-5 max-w-[64ch] text-pretty text-lg leading-relaxed text-foreground/85"
        >
          {paragraph}
        </p>
      ))}

      {section.note && (
        <p
          data-reveal
          className="mt-5 max-w-[64ch] border-l-2 border-brand/70 pl-4 text-pretty text-[0.9375rem] leading-relaxed text-muted-foreground"
        >
          {section.note}
        </p>
      )}

      {section.stack && <CaseLayers stack={section.stack} />}

      {section.blocks && (
        <ul className="mt-6 space-y-8">
          {section.blocks.map((block) => (
            <li key={block.title} data-reveal className="max-w-[64ch]">
              <p className="eyebrow">{block.kicker}</p>
              <h3 className="mt-2 text-xl font-medium tracking-[-0.02em]">
                {block.title}
              </h3>
              <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
                {block.text}
              </p>
            </li>
          ))}
        </ul>
      )}

      {section.list && (
        <ul className="mt-5 max-w-[64ch] space-y-3">
          {section.list.map((item) => (
            <li key={item} data-reveal className="flex gap-3">
              <span
                aria-hidden="true"
                className="mt-[0.75em] h-px w-3 shrink-0 bg-faint"
              />
              <span className="text-pretty leading-relaxed text-foreground/85">
                {item}
              </span>
            </li>
          ))}
        </ul>
      )}

      {(section.figures || section.video) && (
        <div className="mt-8 space-y-6">
          {section.video && <CaseVideo video={section.video} />}
          {section.figures?.map((image) => (
            <CaseFigure key={image.src} image={image} openLabel={openLabel} />
          ))}
        </div>
      )}

      {section.tables?.map((table) => (
        <CaseDataTable key={table.title} table={table} />
      ))}

      {section.links && (
        <ul data-reveal className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          {section.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-10 items-center gap-1.5 text-sm font-medium"
              >
                <span className="link-underline">{link.label}</span>
                <ArrowUpRightIcon
                  aria-hidden="true"
                  className={cn('size-4 text-muted-foreground', arrowNudge)}
                />
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default async function CasePage({ params }: PageProps) {
  const { locale: param, slug } = await params
  const locale = param as Locale
  const entry = getCase(slug)
  if (!entry) notFound()

  const t = await getDictionary(locale)
  const copy = entry.copy[locale]

  const links = (
    <ul className="flex flex-wrap gap-3">
      {copy.links.map((link, i) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'group',
              i === 0 ? buttonStyles.primary : buttonStyles.secondary,
            )}
          >
            {link.label}
            <ArrowUpRightIcon
              aria-hidden="true"
              className={cn('size-4', arrowNudge)}
            />
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <PageShell locale={locale} t={t}>
      <JsonLd data={caseGraph(t, locale, entry)} />
      <article className="container-page pt-28 md:pt-36">
        <header>
          <Link
            href={`/${locale}/cases`}
            className="enter-fade group -ml-1 inline-flex min-h-10 items-center gap-1.5 px-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeftIcon
              aria-hidden="true"
              className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5"
            />
            {t.cases.back}
          </Link>
          <p className="eyebrow enter mt-6">{copy.kicker}</p>
          <h1
            className="enter mt-4 text-[clamp(2.75rem,8vw,6rem)] font-medium leading-none tracking-[-0.045em]"
            style={{ '--i': 1 } as React.CSSProperties}
          >
            {copy.title}
          </h1>
          <p
            className="enter mt-6 max-w-[48ch] text-pretty text-xl leading-snug text-foreground/90 md:text-2xl"
            style={{ '--i': 2 } as React.CSSProperties}
          >
            {copy.lead}
          </p>

          <div
            className="enter mt-10 grid gap-8 md:grid-cols-12"
            style={{ '--i': 3 } as React.CSSProperties}
          >
            <dl className="space-y-3 text-sm md:col-span-8">
              {copy.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-[5rem_1fr] gap-4 border-t border-hairline pt-3"
                >
                  <dt className="eyebrow pt-0.5">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="md:col-span-4 md:justify-self-end">{links}</div>
          </div>

          <div
            className="enter mt-12 overflow-hidden rounded-xl border border-border"
            style={{ '--i': 4 } as React.CSSProperties}
          >
            <Image
              src={copy.cover.src}
              alt={copy.cover.alt}
              width={copy.cover.width}
              height={copy.cover.height}
              priority
              sizes="(min-width: 1152px) 1072px, 100vw"
              className="h-auto w-full"
            />
          </div>
        </header>

        <div className="mt-20 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <nav
            aria-label={t.cases.toc}
            className="hidden lg:col-span-3 lg:block"
          >
            <div className="sticky top-24">
              <p className="eyebrow">{t.cases.toc}</p>
              <ol className="mt-4 space-y-2 text-sm text-muted-foreground">
                {copy.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="link-underline hover:text-foreground"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="min-w-0 space-y-20 lg:col-span-9">
            {copy.sections.map((section, i) => (
              <Section
                key={section.id}
                section={section}
                index={i}
                openLabel={t.cases.openImage}
              />
            ))}
            <div data-reveal className="border-t border-border pt-8">
              {links}
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  )
}
