"use client";
/**
 * Карта всех мест. Ключа Google Maps JavaScript API в проекте нет, поэтому
 * карта строится на Leaflet с подложкой OpenStreetMap (затемнена фильтром):
 * она показывает все точки сразу и не требует ключа. Каждая точка ведёт
 * в Google Maps и Naver Map. Кластеры появляются только при мелком масштабе.
 */
import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import type { Place, Category } from "@/data/types";
import { categories } from "@/data/locations";
import { districtById } from "@/data/districts";
import { placeGoogle, nmaps } from "@/lib/util";

export const CAT_COLOR: Record<Category, string> = {
  cafes: "#ff3d7f", food: "#ffb03d", markets: "#ff6a3d", sights: "#b8a7ff",
  shopping: "#3dffa2", fun: "#4ad8ff", favorites: "#ff3d7f", other: "#aaa9a3", review: "#aaa9a3",
};
const catLabel = (c: Category) => categories.find((x) => x.id === c)?.label ?? c;

export default function PlacesMap({ places, focus, onFocus }: { places: Place[]; focus: string | null; onFocus?: (id: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const api = useRef<{ L: any; map: any; group: any; markers: Map<string, any> } | null>(null);

  // создание карты
  useEffect(() => {
    let dead = false;
    (async () => {
      const L = (await import("leaflet")).default;
      (window as any).L = L;
      await import("leaflet.markercluster");
      if (dead || !box.current || api.current) return;
      const map = L.map(box.current, { zoomControl: true, scrollWheelZoom: false, attributionControl: true }).setView([37.55, 126.99], 12);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19, className: "pm-tiles",
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);
      const group = (L as any).markerClusterGroup({ showCoverageOnHover: false, maxClusterRadius: 36, disableClusteringAtZoom: 15, spiderfyOnMaxZoom: true,
        iconCreateFunction: (c: any) => L.divIcon({ html: `<span>${c.getChildCount()}</span>`, className: "pm-cluster", iconSize: [38, 38] }) });
      map.addLayer(group);
      map.on("focus", () => map.scrollWheelZoom.enable());
      map.on("blur", () => map.scrollWheelZoom.disable());
      api.current = { L, map, group, markers: new Map() };
      draw();
    })();
    return () => { dead = true; api.current?.map.remove(); api.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function popup(p: Place) {
    const d = document.createElement("div"); d.className = "pm-pop";
    const k = document.createElement("small"); k.textContent = `${catLabel(p.category)} · ${districtById[p.district]?.ru ?? "Сеул"}`;
    const h = document.createElement("b"); h.textContent = p.name;
    d.append(k, h);
    if (p.description) { const t = document.createElement("p"); t.textContent = p.description; d.append(t); }
    const row = document.createElement("div");
    const a = document.createElement("a"); a.href = placeGoogle(p); a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = "Открыть в Google Maps ↗";
    const n = document.createElement("a"); n.href = nmaps(p.nameKo || p.query || p.name); n.target = "_blank"; n.rel = "noopener noreferrer"; n.textContent = "Naver Map ↗";
    row.append(a, n); d.append(row);
    return d;
  }

  // перерисовка точек при смене фильтров
  function draw() {
    const A = api.current; if (!A) return;
    const { L, map, group, markers } = A;
    group.clearLayers(); markers.clear();
    const pts = places.filter((p) => p.lat && p.lng);
    pts.forEach((p) => {
      const icon = L.divIcon({ className: "pm-pin", html: `<i style="--c:${CAT_COLOR[p.category]}"></i>`, iconSize: [18, 18], iconAnchor: [9, 9], popupAnchor: [0, -8] });
      const m = L.marker([p.lat, p.lng], { icon, title: p.name, keyboard: true, alt: p.name }).bindPopup(() => popup(p), { maxWidth: 280, className: "pm-popup" });
      m.on("click", () => onFocus?.(p.id));
      markers.set(p.id, m); group.addLayer(m);
    });
    if (pts.length) map.fitBounds(L.latLngBounds(pts.map((p) => [p.lat, p.lng])), { padding: [36, 36], maxZoom: 15 });
  }
  useEffect(draw, [places]); // eslint-disable-line react-hooks/exhaustive-deps

  // показать выбранное место
  useEffect(() => {
    const A = api.current; if (!A || !focus) return;
    const m = A.markers.get(focus); if (!m) return;
    A.group.zoomToShowLayer(m, () => m.openPopup());
  }, [focus]);

  return (
    <div className="pm">
      <style>{CSS}</style>
      <div ref={box} className="pm-map" role="region" aria-label="Карта сохранённых мест" tabIndex={0} />
      <ul className="pm-legend" aria-label="Цвета категорий">
        {categories.filter((c) => places.some((p) => p.category === c.id)).map((c) => (
          <li key={c.id}><i style={{ background: CAT_COLOR[c.id] }} />{c.label}</li>
        ))}
      </ul>
    </div>
  );
}

const CSS = `
.pm-map{height:min(70svh,620px);min-height:380px;background:#0d0f0e;outline:none}
.pm-map:focus-visible{outline:2px solid var(--color-acid)}
.pm .pm-tiles{filter:invert(1) hue-rotate(180deg) brightness(.78) contrast(.92) saturate(.5)}
.pm .leaflet-container{font-family:var(--font-sans);background:#0d0f0e}
.pm-pin i{display:block;width:14px;height:14px;margin:2px;border-radius:50%;background:var(--c);box-shadow:0 0 0 2px #080a09,0 0 12px var(--c)}
.pm-pin:hover i,.pm-pin:focus i{transform:scale(1.35)}
.pm-cluster{display:grid;place-items:center;border-radius:50%;background:#f5f0e7;color:#080a09;font:700 13px/1 var(--font-sans);box-shadow:0 0 0 4px #f5f0e733}
.pm-popup .leaflet-popup-content-wrapper{border-radius:0;background:#101211;color:#f5f0e7;box-shadow:0 10px 40px #000a}
.pm-popup .leaflet-popup-tip{background:#101211}
.pm-popup .leaflet-popup-content{margin:14px 16px}
.pm-popup a.leaflet-popup-close-button{color:#aaa9a3}
.pm-pop small{display:block;color:#aaa9a3;font-size:12px}
.pm-pop b{display:block;font:500 22px/1.1 var(--font-display);margin:2px 0 6px}
.pm-pop p{margin:0 0 10px;font-size:13px;line-height:1.45;color:#d9d4ca}
.pm-pop div{display:flex;flex-wrap:wrap;gap:6px 14px}
.pm-pop a{color:#f5f0e7;font-weight:600;font-size:13px;text-decoration:none;border-bottom:1px solid #ff3d7f}
.pm .leaflet-control-zoom a{background:#101211;color:#f5f0e7;border-color:#ffffff26;border-radius:0!important}
.pm .leaflet-control-attribution{background:#080a09b3;color:#8d8c86}.pm .leaflet-control-attribution a{color:#aaa9a3}
.pm-legend{display:flex;flex-wrap:wrap;gap:6px 18px;list-style:none;margin:12px 0 0;padding:0;font-size:13px;color:var(--color-mute)}
.pm-legend i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:7px;vertical-align:1px}
`;
