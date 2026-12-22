'use client'

import { useEffect, useRef } from 'react'
import { mountGlaze } from './glazePlayback.js'

const chapters = {
  '01-cone': 'Milk swirls into a rainbow ice cream cone with the GLAZE Ice Cream logo.',
  '02-cup': 'A fresh strawberry falls into the milk and a strawberry swirl fills a GLAZE cup.',
  '03-products': 'The GLAZE cup beside photographs of cups, family packs, kulfi, bars, Sipup, Gudbud and cones.',
  '04-pops': 'A strawberry spins into a trio of colourful GLAZE fruit ice pops.',
  '05-icecubes': 'Water sweeps over the pops and reveals three clear GLAZE ice cubes.',
}

export type GlazeChapter = keyof typeof chapters

export default function GlazeFilm({ chapter, className }: { chapter: GlazeChapter, className?: string }) {
  const media = useRef<HTMLVideoElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const base = '/glaze-story/' + chapter
  useEffect(() => {
    if (media.current && button.current) return mountGlaze(media.current, button.current, base)
  }, [base])
  return (
    <div className={className} style={{ width: '100%', maxWidth: '100%' }}>
      <video key={chapter} ref={media} poster={base + '.webp'} muted playsInline preload="none"
        width={900} height={900} aria-label={chapters[chapter]}
        style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '1 / 1', objectFit: 'contain', borderRadius: '1.6rem' }} />
      <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '0.55rem', minHeight: '3.4rem' }}>
        <button type="button" ref={button} hidden
          style={{ cursor: 'pointer', minHeight: 44, minWidth: 92, borderRadius: 40, background: '#fff2f6', border: '1px solid #f1c9d3', fontWeight: 600, color: '#811c42' }}>
          Play
        </button>
      </div>
    </div>
  )
}
