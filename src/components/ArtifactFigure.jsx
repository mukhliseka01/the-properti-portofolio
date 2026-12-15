import React, { useState } from 'react'
import { ImagePlus, Maximize2 } from 'lucide-react'

export default function ArtifactFigure({
  src,
  filename,
  figureLabel,
  caption,
  sourceHint,
  onZoom,
  aspectClass = 'aspect-[16/10]',
}) {
  const [hasError, setHasError] = useState(false)

  return (
    <figure className="my-8 reveal">
      {!hasError && src ? (
        <div
          onClick={() => onZoom && onZoom({ src, caption: `${figureLabel}. ${caption}` })}
          className="group relative overflow-hidden rounded-2xl border border-sloth-800 bg-white shadow-xl transition hover:border-pride-500/60 cursor-zoom-in"
        >
          <img
            src={src}
            alt={figureLabel}
            onError={() => setHasError(true)}
            className="w-full h-auto object-cover transition duration-300 group-hover:scale-[1.01]"
            loading="lazy"
          />
          <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-sloth-950/80 border border-sloth-700/80 px-3 py-1.5 text-xs font-medium text-sloth-200 opacity-0 backdrop-blur-md transition group-hover:opacity-100">
            <Maximize2 className="w-3.5 h-3.5 text-pride-400" />
            Perbesar
          </div>
        </div>
      ) : (
        <div
          className={`flex flex-col items-center justify-center rounded-2xl border border-dashed border-sloth-700 bg-sloth-900/60 p-8 text-center ${aspectClass}`}
        >
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-pride-500/15 border border-pride-500/30 text-pride-400">
            <ImagePlus className="w-6 h-6" />
          </div>
          <p className="text-sm font-semibold text-sloth-200">{figureLabel} — Slot Gambar Manual</p>
          <p className="mt-1.5 max-w-md text-xs text-sloth-400">{sourceHint}</p>
          {filename && (
            <code className="mt-3 rounded-lg bg-sloth-950 border border-sloth-800 px-3 py-1 text-xs text-pride-300">
              public/images/{filename}
            </code>
          )}
        </div>
      )}
      <figcaption className="mt-3 text-sm leading-relaxed text-sloth-400">
        <span className="font-semibold text-sloth-200">{figureLabel}.</span> {caption}
      </figcaption>
    </figure>
  )
}
