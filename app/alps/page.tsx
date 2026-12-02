"use client"

import dynamic from "next/dynamic"
import { useMemo, useRef, useState } from "react"
import { Mountain as MountainIcon, MapPin, Footprints, BookOpen, ChevronLeft, ChevronRight, Layers, ExternalLink } from "lucide-react"
import { AREAS, MOUNTAINS, areaById, type AreaId, type Mountain } from "@/lib/alps-data"
import { useWikiPhoto } from "@/hooks/use-wiki-photo"
import { cn } from "@/lib/utils"
import type { BaseLayer } from "@/components/alps/AlpsMap"

const AlpsMap = dynamic(() => import("@/components/alps/AlpsMap"), {
  ssr: false,
  loading: () => <div className="flex h-full items-center justify-center text-gray-500">地図を読み込み中…</div>,
})

const LAYER_LABELS: Record<BaseLayer, string> = { std: "標準地図", relief: "色別標高図", photo: "航空写真" }

function Photo({ mountain, size, className }: { mountain: Mountain; size: "big" | "thumb"; className?: string }) {
  const { photo, loading } = useWikiPhoto(mountain.wiki)
  const color = areaById(mountain.area).color
  const src = size === "big" ? photo?.src : photo?.thumb
  return (
    <div className={cn("relative overflow-hidden bg-gray-900", className)}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={`${mountain.name}の写真`} className="h-full w-full object-cover" loading="lazy" />
      ) : (
        <div
          className={cn("flex h-full w-full items-end justify-center", loading && "animate-pulse")}
          style={{ background: `linear-gradient(180deg, #0b1b33, ${color})` }}
        >
          <svg viewBox="0 0 400 120" className="w-full opacity-80" preserveAspectRatio="none">
            <path d="M0,120 L110,92 L165,72 L194,10 L207,10 L226,66 L285,86 L400,100 L400,120Z" fill="#0b1220" />
          </svg>
        </div>
      )}
    </div>
  )
}

export default function AlpsPage() {
  const [selectedId, setSelectedId] = useState<string>("yari")
  const [area, setArea] = useState<AreaId | "all">("all")
  const [baseLayer, setBaseLayer] = useState<BaseLayer>("relief")
  const mapSectionRef = useRef<HTMLDivElement>(null)

  const visible = useMemo(() => MOUNTAINS.filter((m) => area === "all" || m.area === area), [area])
  const selected = MOUNTAINS.find((m) => m.id === selectedId) ?? MOUNTAINS[0]
  const selectedArea = areaById(selected.area)
  const { photo: selectedPhoto } = useWikiPhoto(selected.wiki)
  const ranking = useMemo(() => [...MOUNTAINS].sort((a, b) => b.elevation - a.elevation), [])

  const step = (dir: 1 | -1) => {
    const list = visible.length ? visible : MOUNTAINS
    const i = list.findIndex((m) => m.id === selectedId)
    const next = list[(i + dir + list.length) % list.length]
    setSelectedId(next.id)
  }

  const pick = (id: string) => {
    setSelectedId(id)
    mapSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div className="min-h-screen bg-[#05070d] text-white">
      {/* ヒーロー */}
      <section className="relative h-[46vh] min-h-[320px] overflow-hidden">
        <Photo mountain={MOUNTAINS.find((m) => m.id === "yari")!} size="big" className="absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-[#05070d]" />
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-4 pb-10 pt-16 sm:px-8">
          <p className="text-xs font-bold tracking-[0.3em] text-amber-300">NORTHERN JAPAN ALPS</p>
          <h1 className="mt-2 text-4xl font-black leading-tight sm:text-6xl">北アルプス山めぐり</h1>
          <p className="mt-3 max-w-2xl text-sm text-gray-200 sm:text-base">
            国土地理院の地図で山をタップ。写真と標高、登山口、そしてその山に伝わる逸話を見てみよう。3000m級の主な19座を収録。
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-8">
        {/* エリアと地図の切り替え */}
        <div className="sticky top-0 z-[500] -mx-4 flex flex-wrap items-center gap-2 bg-[#05070d]/90 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
          <button
            onClick={() => setArea("all")}
            className={cn("rounded-full border px-4 py-1.5 text-sm font-bold transition", area === "all" ? "border-white bg-white text-black" : "border-gray-700 text-gray-300 hover:border-gray-400")}
          >
            すべて
          </button>
          {AREAS.map((a) => (
            <button
              key={a.id}
              onClick={() => setArea(a.id)}
              className="rounded-full border px-4 py-1.5 text-sm font-bold transition"
              style={area === a.id ? { background: a.color, borderColor: a.color, color: "#fff" } : { borderColor: `${a.color}88`, color: a.color }}
            >
              {a.name}
            </button>
          ))}
        </div>

        {/* 地図と詳細 */}
        <section ref={mapSectionRef} className="mt-4 grid scroll-mt-20 gap-5 lg:grid-cols-5">
          <div className="relative h-[60vh] min-h-[420px] overflow-hidden rounded-2xl border border-gray-800 lg:col-span-3 lg:h-[calc(100vh-140px)]">
            <AlpsMap selectedId={selectedId} onSelect={setSelectedId} baseLayer={baseLayer} areaFilter={area} />
            <div className="absolute right-3 top-3 z-[400] flex overflow-hidden rounded-xl border border-gray-700 bg-black/80 text-xs backdrop-blur">
              <span className="flex items-center px-2 text-gray-400"><Layers className="h-4 w-4" /></span>
              {(Object.keys(LAYER_LABELS) as BaseLayer[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setBaseLayer(l)}
                  className={cn("px-3 py-2 font-bold transition", baseLayer === l ? "bg-white text-black" : "text-gray-300 hover:bg-gray-800")}
                >
                  {LAYER_LABELS[l]}
                </button>
              ))}
            </div>
          </div>

          <article className="overflow-hidden rounded-2xl border border-gray-800 bg-[#0c111b] lg:col-span-2 lg:h-[calc(100vh-140px)] lg:overflow-y-auto">
            <div className="relative h-64 sm:h-72">
              <Photo key={selected.id} mountain={selected} size="big" className="h-full w-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c111b] via-transparent to-transparent" />
              <span
                className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold text-white"
                style={{ background: selectedArea.color }}
              >
                {selectedArea.name}
              </span>
              <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                <div>
                  <p className="text-xs text-gray-300">{selected.kana}</p>
                  <h2 className="text-3xl font-black">{selected.name}</h2>
                </div>
                <p className="text-3xl font-black" style={{ color: selectedArea.color }}>
                  {selected.elevation.toLocaleString()}<span className="text-base">m</span>
                </p>
              </div>
            </div>

            <div className="space-y-4 p-5">
              <div className="flex flex-wrap gap-2 text-xs">
                <span className="flex items-center gap-1 rounded-full bg-gray-800 px-3 py-1"><MapPin className="h-3.5 w-3.5" />{selected.prefectures}</span>
                <span className="flex items-center gap-1 rounded-full bg-gray-800 px-3 py-1"><Footprints className="h-3.5 w-3.5" />{selected.trailhead}</span>
                {selected.note && <span className="rounded-full bg-gray-800 px-3 py-1">{selected.note}</span>}
              </div>

              <div className="rounded-xl border-l-4 bg-white/5 p-4" style={{ borderColor: selectedArea.color }}>
                <p className="mb-2 flex items-center gap-2 text-sm font-bold" style={{ color: selectedArea.color }}>
                  <BookOpen className="h-4 w-4" />この山の逸話
                </p>
                <p className="text-[15px] leading-8 text-gray-100">{selected.story}</p>
              </div>

              <div className="flex items-center justify-between gap-2">
                <button onClick={() => step(-1)} className="flex items-center gap-1 rounded-lg border border-gray-700 px-3 py-2 text-sm hover:bg-gray-800">
                  <ChevronLeft className="h-4 w-4" />前の山
                </button>
                <a
                  href={selectedPhoto?.pageUrl ?? `https://ja.wikipedia.org/wiki/${encodeURIComponent(selected.wiki)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-xs text-gray-400 hover:text-white"
                >
                  写真・詳しく：Wikipedia<ExternalLink className="h-3 w-3" />
                </a>
                <button onClick={() => step(1)} className="flex items-center gap-1 rounded-lg border border-gray-700 px-3 py-2 text-sm hover:bg-gray-800">
                  次の山<ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        </section>

        {/* 山の一覧 */}
        <section className="mt-14">
          <h2 className="flex items-center gap-2 text-2xl font-black"><MountainIcon className="h-6 w-6 text-amber-300" />山を写真で選ぶ</h2>
          {area !== "all" && <p className="mt-1 text-sm text-gray-400">{areaById(area).description}</p>}
          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {visible.map((m) => {
              const a = areaById(m.area)
              return (
                <button
                  key={m.id}
                  onClick={() => pick(m.id)}
                  className={cn(
                    "group overflow-hidden rounded-2xl border bg-[#0c111b] text-left transition hover:-translate-y-1",
                    m.id === selectedId ? "border-white" : "border-gray-800 hover:border-gray-500",
                  )}
                >
                  <div className="relative">
                    <Photo mountain={m} size="thumb" className="aspect-[4/3] w-full transition group-hover:scale-105" />
                    <span className="absolute left-2 top-2 h-3 w-3 rounded-full border-2 border-white" style={{ background: a.color }} />
                  </div>
                  <div className="p-3">
                    <p className="font-bold">{m.name}</p>
                    <p className="text-xs text-gray-400">{m.elevation}m・{a.name}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </section>

        {/* 高さくらべ */}
        <section className="mt-14">
          <h2 className="text-2xl font-black">高さくらべ</h2>
          <div className="mt-4 space-y-2 rounded-2xl border border-gray-800 bg-[#0c111b] p-5">
            {ranking.map((m, i) => {
              const a = areaById(m.area)
              const pct = ((m.elevation - 2300) / (3190 - 2300)) * 100
              return (
                <button key={m.id} onClick={() => pick(m.id)} className="grid w-full grid-cols-[2rem_6.5rem_1fr_4rem] items-center gap-2 text-left text-sm hover:opacity-80">
                  <span className="text-gray-500">{i + 1}</span>
                  <span className="font-bold">{m.name}</span>
                  <span className="h-3 rounded-full" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${a.color}55, ${a.color})` }} />
                  <span className="text-right text-gray-300">{m.elevation}m</span>
                </button>
              )
            })}
            <p className="pt-2 text-xs text-gray-500">バーは2300mからの差を強調して表示しています。</p>
          </div>
        </section>

        <p className="mt-10 text-xs leading-6 text-gray-500">
          地図：国土地理院（地理院タイル）。写真：Wikipedia／Wikimedia Commons（各写真の作者とライセンスはリンク先の記事から確認できます）。
          標高は国土地理院の公表値。逸話には伝説・諸説を含みます。登山の計画には最新の山の情報を確認してください。
        </p>
      </div>
    </div>
  )
}
