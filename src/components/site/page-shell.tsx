import type { Locale } from '@/app/i18n/config'
import type { Dictionary } from '@/app/i18n/get-dictonary'
import { Footer } from './footer'
import { Header } from './header'
import { RevealObserver } from './reveal-observer'

/** Header, skip link, reveal observer and footer for inner pages. */
export function PageShell({
  locale,
  t,
  children,
}: {
  locale: Locale
  t: Dictionary
  children: React.ReactNode
}) {
  return (
    <>
      <a
        href="#content"
        className="sr-only z-[60] rounded-full bg-foreground px-4 py-2 text-sm text-background focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t.nav.skip}
      </a>
      <Header locale={locale} labels={t.nav} />
      <RevealObserver />
      <main id="content" tabIndex={-1} className="outline-none">
        <span id="top" />
        {children}
      </main>
      <Footer locale={locale} t={t} />
    </>
  )
}
