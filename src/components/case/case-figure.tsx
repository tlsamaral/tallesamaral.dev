import { Maximize2Icon } from 'lucide-react'
import Image from 'next/image'
import type { CaseImage } from '@/content/cases/types'

/**
 * Slides carry small text, so each one links to its full-size file: on a phone
 * that is how it becomes readable.
 */
export function CaseFigure({
  image,
  openLabel,
}: {
  image: CaseImage
  openLabel: string
}) {
  return (
    <figure data-reveal>
      <a
        href={image.src}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block overflow-hidden rounded-xl border border-border bg-subtle transition-[border-color] duration-200 hover:border-foreground/20"
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1152px) 840px, 100vw"
          className="h-auto w-full"
        />
        <span className="absolute bottom-2 right-2 grid size-8 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-opacity duration-200 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100">
          <Maximize2Icon aria-hidden="true" className="size-3.5" />
          <span className="sr-only">{openLabel}</span>
        </span>
      </a>
      {image.caption && (
        <figcaption className="mt-2 text-sm text-faint">
          {image.caption}
        </figcaption>
      )}
    </figure>
  )
}
