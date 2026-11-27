import type { CaseStack } from '@/content/cases/types'

export function CaseLayers({ stack }: { stack: CaseStack }) {
  return (
    <figure data-reveal className="mt-10">
      <figcaption className="eyebrow">{stack.title}</figcaption>
      <p className="mt-4 font-mono text-xs text-faint">↓ {stack.from}</p>
      <ol className="mt-2 space-y-1.5">
        {stack.layers.map((layer, i) => (
          <li
            key={layer.name}
            className="grid gap-1 rounded-lg border border-border px-4 py-3 sm:grid-cols-[11rem_1fr_auto] sm:items-baseline sm:gap-4"
            style={{
              // The tint deepens as the layer changes more often.
              background: `color-mix(in oklab, var(--brand) ${3 + i * 3}%, var(--surface))`,
            }}
          >
            <span className="font-medium tracking-[-0.01em]">{layer.name}</span>
            <span className="text-[0.9375rem] leading-relaxed text-foreground/80">
              {layer.content}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {layer.changes}
            </span>
          </li>
        ))}
      </ol>
      <p className="mt-2 font-mono text-xs text-faint">↓ {stack.to}</p>
    </figure>
  )
}
