import { ArrowRightIcon } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import type { Locale } from '@/app/i18n/config'
import { getDictionary, isLocale } from '@/app/i18n/get-dictonary'
import { localizedAlternates, ogLocale } from '@/app/i18n/metadata'
import { JsonLd } from '@/components/site/json-ld'
import { PageShell } from '@/components/site/page-shell'
import { casePath, cases } from '@/content/cases'
import { site } from '@/content/site'
import { casesGraph } from '@/lib/seo'

interface PageProps {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getDictionary(locale)
  const title = `${t.cases.metaTitle} — ${site.name}`
  const cover = cases[0].copy[locale].cover

  return {
    title: { absolute: title },
    description: t.cases.metaDescription,
    alternates: localizedAlternates(locale, '/cases'),
    openGraph: {
      type: 'website',
      siteName: site.name,
      title,
      description: t.cases.metaDescription,
      locale: ogLocale[locale],
      url: `/${locale}/cases`,
      images: [
        {
          url: cover.src,
          width: cover.width,
          height: cover.height,
          alt: cover.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      creator: '@tlsamaral_',
      title,
      description: t.cases.metaDescription,
      images: [cover.src],
    },
  }
}

export default async function CasesPage({ params }: PageProps) {
  const locale = (await params).locale as Locale
  const t = await getDictionary(locale)

  return (
    <PageShell locale={locale} t={t}>
      <JsonLd data={casesGraph(t, locale)} />
      <section className="container-page pt-32 md:pt-40">
        <p className="eyebrow enter">{t.cases.eyebrow}</p>
        <h1
          className="enter mt-5 max-w-[18ch] text-balance text-[clamp(2.25rem,6vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.04em]"
          style={{ '--i': 1 } as React.CSSProperties}
        >
          {t.cases.title}
        </h1>
        <p
          className="enter mt-6 max-w-[56ch] text-pretty text-lg leading-relaxed text-muted-foreground"
          style={{ '--i': 2 } as React.CSSProperties}
        >
          {t.cases.intro}
        </p>

        <ul className="mt-14 border-b border-border md:mt-20">
          {cases.map((entry, i) => {
            const copy = entry.copy[locale]
            return (
              <li
                key={entry.slug}
                className="enter border-t border-border py-8 md:py-10"
                style={{ '--i': i + 3 } as React.CSSProperties}
              >
                <Link
                  href={casePath(locale, entry.slug)}
                  className="group grid gap-6 md:grid-cols-12 md:gap-10"
                >
                  <span className="block overflow-hidden rounded-xl border border-border md:col-span-7">
                    <Image
                      src={copy.cover.src}
                      alt={copy.cover.alt}
                      width={copy.cover.width}
                      height={copy.cover.height}
                      priority={i === 0}
                      sizes="(min-width: 768px) 56vw, 100vw"
                      className="h-auto w-full transition-transform duration-700 ease-(--ease-out-soft) group-hover:scale-[1.015]"
                    />
                  </span>
                  <span className="flex flex-col justify-center md:col-span-5">
                    <span className="eyebrow">
                      {copy.kicker} · {entry.year}
                    </span>
                    <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em]">
                      {copy.title}
                    </h2>
                    <span className="mt-3 block text-pretty leading-relaxed text-muted-foreground">
                      {copy.lead}
                    </span>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
                      <span className="link-underline">{t.cases.read}</span>
                      <ArrowRightIcon
                        aria-hidden="true"
                        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </PageShell>
  )
}
