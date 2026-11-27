import type { CaseVideo as Video } from '@/content/cases/types'

/**
 * Nothing but the poster is fetched until the visitor presses play
 * (`preload="none"`), and it never autoplays.
 */
export function CaseVideo({ video }: { video: Video }) {
  return (
    <figure data-reveal>
      {/* The subtitles are burned into the picture. */}
      <video
        controls
        playsInline
        preload="none"
        poster={video.poster}
        width={video.width}
        height={video.height}
        aria-label={video.label}
        className="aspect-video h-auto w-full rounded-xl border border-border bg-black"
      >
        <source src={video.src} type="video/mp4" />
        <a href={video.src}>{video.label}</a>
      </video>
      <figcaption className="mt-2 text-sm text-faint">
        {video.caption}
      </figcaption>
    </figure>
  )
}
