"use client"

import { useEffect, useState } from "react"

export interface WikiPhoto {
  src: string | null
  thumb: string | null
  pageUrl: string
}

const cache = new Map<string, Promise<WikiPhoto>>()

function resize(url: string, width: number) {
  return url.replace(/\/(\d+)px-/, `/${width}px-`)
}

export function fetchWikiPhoto(title: string): Promise<WikiPhoto> {
  const cached = cache.get(title)
  if (cached) return cached
  const pageUrl = `https://ja.wikipedia.org/wiki/${encodeURIComponent(title)}`
  const p = fetch(`https://ja.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`)
    .then((r) => (r.ok ? r.json() : null))
    .then((data): WikiPhoto => {
      if (!data || data.type === "disambiguation" || !data.thumbnail?.source) {
        return { src: null, thumb: null, pageUrl }
      }
      const originalWidth: number = data.originalimage?.width ?? 0
      const big = originalWidth > 0 ? Math.min(1280, originalWidth) : 1280
      const thumbSrc: string = data.thumbnail.source
      return {
        src: originalWidth > 0 && originalWidth <= 1280 ? data.originalimage.source : resize(thumbSrc, big),
        thumb: resize(thumbSrc, Math.min(480, originalWidth || 480)),
        pageUrl: data.content_urls?.desktop?.page ?? pageUrl,
      }
    })
    .catch(() => ({ src: null, thumb: null, pageUrl }))
  cache.set(title, p)
  return p
}

export function useWikiPhoto(title: string | null) {
  const [photo, setPhoto] = useState<WikiPhoto | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!title) return
    let alive = true
    setLoading(true)
    fetchWikiPhoto(title).then((p) => {
      if (!alive) return
      setPhoto(p)
      setLoading(false)
    })
    return () => {
      alive = false
    }
  }, [title])

  return { photo, loading }
}
