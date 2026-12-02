"use client"

import { useEffect, useRef } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import { MOUNTAINS, areaById, type AreaId } from "@/lib/alps-data"

export type BaseLayer = "std" | "relief" | "photo"

const GSI_ATTR = '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noreferrer">国土地理院</a>'

const LAYERS: Record<BaseLayer, { url: string; maxNativeZoom: number }> = {
  std: { url: "https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png", maxNativeZoom: 18 },
  relief: { url: "https://cyberjapandata.gsi.go.jp/xyz/relief/{z}/{x}/{y}.png", maxNativeZoom: 15 },
  photo: { url: "https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg", maxNativeZoom: 18 },
}

function markerIcon(color: string, name: string, elevation: number, selected: boolean) {
  const size = selected ? 22 : 14
  return L.divIcon({
    className: "alps-marker",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    html: `
      <div style="position:relative;width:${size}px;height:${size}px">
        <div style="width:100%;height:100%;border-radius:50%;background:${color};border:3px solid #fff;box-shadow:0 0 0 ${selected ? 6 : 0}px ${color}55,0 2px 8px rgba(0,0,0,.5)"></div>
        <div style="position:absolute;left:${size + 4}px;top:50%;transform:translateY(-50%);white-space:nowrap;font:700 ${selected ? 14 : 12}px/1.2 system-ui,sans-serif;color:#111;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 3px #fff">
          ${name}<span style="font-weight:500;font-size:10px;margin-left:3px;color:#444">${elevation}m</span>
        </div>
      </div>`,
  })
}

interface Props {
  selectedId: string | null
  onSelect: (id: string) => void
  baseLayer: BaseLayer
  areaFilter: AreaId | "all"
}

export default function AlpsMap({ selectedId, onSelect, baseLayer, areaFilter }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const tileRef = useRef<L.TileLayer | null>(null)
  const markersRef = useRef<Map<string, L.Marker>>(new Map())
  const onSelectRef = useRef(onSelect)
  onSelectRef.current = onSelect

  // 地図の初期化
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return
    const map = L.map(containerRef.current, {
      center: [36.43, 137.65],
      zoom: 10,
      minZoom: 8,
      maxZoom: 17,
      zoomControl: true,
    })
    mapRef.current = map

    MOUNTAINS.forEach((m) => {
      const marker = L.marker([m.lat, m.lng], {
        icon: markerIcon(areaById(m.area).color, m.name, m.elevation, false),
        riseOnHover: true,
      })
        .addTo(map)
        .on("click", () => onSelectRef.current(m.id))
      markersRef.current.set(m.id, marker)
    })

    return () => {
      map.remove()
      mapRef.current = null
      markersRef.current.clear()
    }
  }, [])

  // ベース地図の切り替え
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    tileRef.current?.remove()
    const cfg = LAYERS[baseLayer]
    tileRef.current = L.tileLayer(cfg.url, {
      attribution: GSI_ATTR,
      maxNativeZoom: cfg.maxNativeZoom,
      maxZoom: 17,
    }).addTo(map)
  }, [baseLayer])

  // 選択とエリア絞り込みの反映
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    MOUNTAINS.forEach((m) => {
      const marker = markersRef.current.get(m.id)
      if (!marker) return
      const visible = areaFilter === "all" || m.area === areaFilter
      const selected = m.id === selectedId
      marker.setIcon(markerIcon(areaById(m.area).color, m.name, m.elevation, selected))
      marker.setZIndexOffset(selected ? 1000 : 0)
      if (visible && !map.hasLayer(marker)) marker.addTo(map)
      if (!visible && map.hasLayer(marker)) marker.remove()
    })
  }, [selectedId, areaFilter])

  // 選んだ山へ移動
  useEffect(() => {
    const map = mapRef.current
    if (!map || !selectedId) return
    const m = MOUNTAINS.find((x) => x.id === selectedId)
    if (m) map.flyTo([m.lat, m.lng], Math.max(map.getZoom(), 12), { duration: 1.2 })
  }, [selectedId])

  // エリアを選んだら全体が見えるように
  useEffect(() => {
    const map = mapRef.current
    if (!map) return
    const list = MOUNTAINS.filter((m) => areaFilter === "all" || m.area === areaFilter)
    if (list.length === 0) return
    map.flyToBounds(L.latLngBounds(list.map((m) => [m.lat, m.lng] as [number, number])).pad(0.3), { duration: 1 })
  }, [areaFilter])

  return <div ref={containerRef} className="h-full w-full" />
}
