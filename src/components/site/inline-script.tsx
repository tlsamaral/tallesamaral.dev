'use client'

/**
 * A script that runs from the server-rendered HTML, before first paint.
 *
 * Switching language re-renders the root layout on the client, where React
 * never executes script tags and warns about them. Marking the client copy as
 * plain text tells React it is inert; the server copy stays executable.
 */
export function InlineScript({ code }: { code: string }) {
  return (
    <script
      type={typeof window === 'undefined' ? 'text/javascript' : 'text/plain'}
      suppressHydrationWarning
      // biome-ignore lint/security/noDangerouslySetInnerHtml: static, build-time script that must run before first paint
      dangerouslySetInnerHTML={{ __html: code }}
    />
  )
}
