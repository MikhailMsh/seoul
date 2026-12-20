"use client";
/**
 * Карта на Google Maps.
 * 1) Есть ключ API (NEXT_PUBLIC_GOOGLE_MAPS_API_KEY или config.googleMapsApiKey) →
 *    полноценная Google Maps JavaScript API: все места маркерами, фильтры,
 *    карточки, тёмный стиль, «показать всё».
 * 2) Ключа нет, но есть ссылка встраивания Google My Maps → она.
 * 3) Ни того ни другого → официальная встраиваемая Google-карта выбранного места
 *    (без ключа), список мест сбоку.
 */
import { asset } from "@/lib/asset";
import { useEffect, useMemo, useRef, useState } from "react";
import { Download, Copy, ExternalLink, Search, LocateFixed } from "lucide-react";
import type { Category, Place } from "@/data/types";
import { categories } from "@/data/locations";
import { districtById } from "@/data/districts";
import { config } from "@/data/guide";
import { toKML, toCSV, download, copyText, placeGoogle, gmaps } from "@/lib/util";
import { useAllPlaces } from "./LocationCollection";
import { SectionHead, MapLinks, SourceTags } from "./ui";

const catLabel = (c: Category) => categories.find((x) => x.id === c)?.label ?? c;
const COLORS: Partial<Record<Category, string>> = { cafes: "#ff3d7f", food: "#ffe24a", markets: "#ff8a3d", sights: "#b8a7ff", shopping: "#3dffa2", fun: "#4ad8ff", favorites: "#ff3d7f", other: "#aaa9a3", review: "#aaa9a3" };
const KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || config.googleMapsApiKey;
const SEOUL = { lat: 37.555, lng: 126.985 };

// Тёмный стиль Google Maps в палитре сайта
const DARK: any[] = [
  { elementType: "geometry", stylers: [{ color: "#121413" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#9a9892" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0b0d0c" }] },
  { featureType: "poi", elementType: "labels.icon", stylers: [{ saturation: -100 }, { lightness: -30 }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#16201a" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#232624" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#2e302e" }] },
  { featureType: "transit.line", elementType: "geometry", stylers: [{ color: "#2b2d2c" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#0c2630" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#4b7c8c" }] },
];

let loader: Promise<void> | null = null;
function loadGoogle(): Promise<void> {
  if ((window as any).google?.maps) return Promise.resolve();
  if (loader) return loader;
  loader = new Promise((res, rej) => {
    (window as any).__gmInit = () => res();
    const s = document.createElement("script");
    s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(KEY)}&language=ru&region=KR&callback=__gmInit&loading=async`;
    s.async = true; s.onerror = () => rej(new Error("load"));
    document.head.appendChild(s);
  });
  return loader;
}
const pin = (color: string, personal: boolean) =>
  "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="34" height="44" viewBox="0 0 34 44"><path d="M17 43s15-14.6 15-26A15 15 0 0 0 2 17c0 11.4 15 26 15 26z" fill="${color}" stroke="#080a09" stroke-width="2"/><circle cx="17" cy="17" r="${personal ? 6 : 4.5}" fill="#080a09"/>${personal ? '<circle cx="17" cy="17" r="2.6" fill="#fff"/>' : ""}</svg>`);

export default function InteractiveMap() {
  const all = useAllPlaces();
  const [hidden, setHidden] = useState<Category[]>([]);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<Place | null>(null);
  const [state, setState] = useState<"idle" | "ready" | "error">("idle");
  const [msg, setMsg] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);
  const markers = useRef<Map<string, any>>(new Map());
  const info = useRef<any>(null);

  const mapped = useMemo(() => all.filter((p) => p.lat && p.lng), [all]);
  const visible = useMemo(() => {
    const s = q.trim().toLowerCase();
    return all.filter((p) => !hidden.includes(p.category) && (!s || [p.name, p.nameKo, p.nameEn, p.description, p.note, districtById[p.district]?.ru].join(" ").toLowerCase().includes(s)));
  }, [all, hidden, q]);
  const cats = categories.filter((c) => all.some((p) => p.category === c.id));

  // Инициализация Google Maps JS API
  useEffect(() => {
    if (!KEY || !box.current) return;
    let dead = false;
    loadGoogle().then(() => {
      if (dead || !box.current) return;
      const g = (window as any).google.maps;
      map.current = new g.Map(box.current, { center: SEOUL, zoom: 12, styles: DARK, disableDefaultUI: true, zoomControl: true, fullscreenControl: true, gestureHandling: "greedy", clickableIcons: true });
      info.current = new g.InfoWindow();
      setState("ready");
    }).catch(() => setState("error"));
    return () => { dead = true; };
  }, []);

  // Маркеры: синхронизация с фильтрами
  useEffect(() => {
    if (state !== "ready") return;
    const g = (window as any).google.maps;
    const ids = new Set(visible.map((p) => p.id));
    markers.current.forEach((m, id) => { if (!ids.has(id)) { m.setMap(null); markers.current.delete(id); } });
    const bounds = new g.LatLngBounds();
    visible.forEach((p) => {
      if (!p.lat || !p.lng) return;
      bounds.extend({ lat: p.lat, lng: p.lng });
      if (markers.current.has(p.id)) return;
      const m = new g.Marker({ position: { lat: p.lat, lng: p.lng }, map: map.current, title: p.name, icon: { url: pin(COLORS[p.category] ?? "#fff", p.source === "personal"), scaledSize: new g.Size(30, 39), anchor: new g.Point(15, 39) }, zIndex: p.source === "personal" ? 10 : 1 });
      m.addListener("click", () => setSel(p));
      markers.current.set(p.id, m);
    });
    if (!bounds.isEmpty() && !sel) map.current.fitBounds(bounds, 60);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, state]);

  // Выбранное место → центрируем и открываем подсказку
  useEffect(() => {
    if (state !== "ready" || !sel?.lat) return;
    const m = markers.current.get(sel.id);
    map.current.panTo({ lat: sel.lat, lng: sel.lng });
    if (map.current.getZoom() < 15) map.current.setZoom(15);
    const d = document.createElement("div");
    d.style.cssText = "color:#111;font:14px/1.4 Manrope,system-ui;max-width:220px";
    const b = document.createElement("b"); b.textContent = sel.name; d.appendChild(b);
    const sm = document.createElement("div"); sm.textContent = `${districtById[sel.district]?.ru ?? ""} · ${catLabel(sel.category)}`; sm.style.color = "#555"; d.appendChild(sm);
    info.current.setContent(d); if (m) info.current.open({ map: map.current, anchor: m });
  }, [sel, state]);

  const fitAll = () => {
    if (state !== "ready") return;
    const g = (window as any).google.maps; const b = new g.LatLngBounds();
    visible.forEach((p) => p.lat && b.extend({ lat: p.lat, lng: p.lng }));
    if (!b.isEmpty()) map.current.fitBounds(b, 60);
    info.current?.close(); setSel(null);
  };

  const embedQ = sel ? (sel.lat && !sel.approx ? `${sel.lat},${sel.lng}` : sel.query || sel.name) : "Seoul";
  const kml = () => toKML(all, catLabel), csv = () => toCSV(all, catLabel);

  return (
    <section className="section">
      <style>{CSS}</style>
      <div className="wrap">
        <SectionHead num="03" title="Сеул на моей карте" kicker="Все места — из одной базы данных">
          Выберите место в списке или на карте — откроется карточка со ссылками на Google Maps и Naver. Всю коллекцию можно забрать в Google My Maps файлом KML.
        </SectionHead>

        <div className="gm">
          <aside className="gm-list" aria-label="Список мест">
            <div className="gm-search"><Search size={16} aria-hidden /><input className="field" type="search" id="gm-q" placeholder="Найти место" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Поиск по местам на карте" /></div>
            <div className="gm-chips" role="group" aria-label="Категории">
              {cats.map((c) => {
                const on = !hidden.includes(c.id);
                return <button key={c.id} className="chip" aria-pressed={on} onClick={() => setHidden(on ? [...hidden, c.id] : hidden.filter((h) => h !== c.id))}><i style={{ background: COLORS[c.id] }} />{c.label}</button>;
              })}
            </div>
            <ul>
              {visible.map((p) => (
                <li key={p.id}>
                  <button className="gm-item" aria-pressed={sel?.id === p.id} onClick={() => setSel(p)}>
                    <i style={{ background: COLORS[p.category] }} />
                    <span><b>{p.name}</b><small>{p.source === "personal" ? "Личное · " : ""}{districtById[p.district]?.ru ?? "Другое"} · {catLabel(p.category)}{!p.lat ? " · без координат" : ""}</small></span>
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          <div className="gm-main">
            <div className="gm-map">
              {KEY ? (
                <>
                  <div ref={box} className="gm-canvas" role="region" aria-label="Google Maps с отмеченными местами" />
                  {state !== "ready" && <p className="gm-wait">{state === "error" ? "Google Maps не загрузилась. Проверьте ключ API и разрешённые домены." : "Загружаю Google Maps…"}</p>}
                  {state === "ready" && <button className="btn btn-sm gm-fit" onClick={fitAll}><LocateFixed size={14} aria-hidden /> Все места</button>}
                </>
              ) : config.myMapsEmbedUrl && !sel ? (
                <iframe title="Моя карта Сеула в Google My Maps" src={asset(config.myMapsEmbedUrl)} loading="lazy" className="gm-canvas" />
              ) : (
                <iframe key={embedQ} title={`Google Maps: ${sel?.name ?? "Сеул"}`} loading="lazy" className="gm-canvas" referrerPolicy="no-referrer-when-downgrade"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(embedQ)}&hl=ru&z=${sel ? 16 : 12}&output=embed`} />
              )}
            </div>

            {sel && (
              <div className="gm-card">
                <SourceTags personal={sel.source === "personal"} verified={sel.verification === "verified"} />
                <h3 className="display">{sel.name}</h3>
                <p className="kicker"><span className="ko">{sel.nameKo}</span> {districtById[sel.district]?.ru ?? ""} · {catLabel(sel.category)}</p>
                {sel.description && <p>{sel.description}</p>}
                {sel.note && <blockquote>«{sel.note.slice(0, 220)}{sel.note.length > 220 ? "…" : ""}»</blockquote>}
                {sel.approx && <p className="kicker">Точка на карте примерная — точное место откроется по ссылке.</p>}
                <MapLinks q={sel.query || sel.name} google={placeGoogle(sel)} />
              </div>
            )}

            <div className="gm-export">
              <div>
                <h4>Забрать карту с собой</h4>
                <ol>
                  <li>Скачайте <b>KML</b> ниже.</li>
                  <li>Откройте <a href="https://www.google.com/maps/d/" target="_blank" rel="noopener noreferrer">Google My Maps <ExternalLink size={12} aria-hidden style={{ display: "inline" }} /></a> → «Создать карту» → «Импорт».</li>
                  <li>Карта появится в Google Maps на телефоне: «Сохранённое» → «Карты».</li>
                </ol>
              </div>
              <div className="gm-btns">
                <button className="btn btn-sm" onClick={() => { if (!download("seoul-places.kml", kml(), "application/vnd.google-earth.kml+xml")) setMsg("Скачивание недоступно — скопируйте"); }}><Download size={14} aria-hidden /> KML ({mapped.length})</button>
                <button className="btn btn-sm" onClick={() => { if (!download("seoul-places.csv", csv(), "text/csv")) setMsg("Скачивание недоступно — скопируйте"); }}><Download size={14} aria-hidden /> CSV ({all.length})</button>
                <button className="btn btn-sm" onClick={async () => setMsg((await copyText(kml())) ? "KML скопирован" : "Не удалось скопировать")}><Copy size={14} aria-hidden /> Копировать KML</button>
                {config.myMapsViewUrl ? <a className="btn btn-sm" href={config.myMapsViewUrl} target="_blank" rel="noopener noreferrer">Открыть мою карту</a> : <a className="btn btn-sm" href={gmaps("Seoul")} target="_blank" rel="noopener noreferrer">Сеул в Google Maps</a>}
              </div>
              {msg && <p className="kicker" role="status">{msg}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const CSS = `
.gm{display:grid;grid-template-columns:minmax(0,1fr);gap:16px}
@media(min-width:980px){.gm{grid-template-columns:340px minmax(0,1fr);align-items:start}}
.gm-list{background:var(--color-coal);border:1px solid #ffffff14;padding:14px;display:flex;flex-direction:column;gap:12px}
@media(min-width:980px){.gm-list{position:sticky;top:80px;max-height:calc(100svh - 96px)}}
.gm-search{position:relative}.gm-search svg{position:absolute;left:14px;top:16px;color:var(--color-mute)}.gm-search .field{padding-left:40px}
.gm-chips{display:flex;flex-wrap:wrap;gap:6px}.gm-chips .chip{min-height:34px;padding:4px 10px;font-size:13px}
.gm-chips i,.gm-item i{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;flex:none}
.gm-chips .chip[aria-pressed="false"]{opacity:.45}
.gm-chips .chip[aria-pressed="true"]{background:transparent;color:var(--color-cream);border-color:#ffffff66}
.gm-list ul{list-style:none;margin:0;padding:0;overflow:auto;max-height:360px}
@media(min-width:980px){.gm-list ul{max-height:none;flex:1}}
.gm-item{width:100%;display:flex;align-items:baseline;gap:4px;text-align:left;background:none;border:0;border-top:1px solid #ffffff0f;padding:10px 6px;cursor:pointer;min-height:44px}
.gm-item:hover,.gm-item[aria-pressed="true"]{background:#ffffff0d}
.gm-item b{display:block;font-weight:600;font-size:15px}.gm-item small{color:var(--color-mute);font-size:13px}
.gm-map{position:relative;border:1px solid #ffffff1a;background:#121413}
.gm-canvas{display:block;width:100%;height:min(68svh,640px);min-height:380px;border:0}
.gm-wait{position:absolute;inset:0;display:grid;place-items:center;margin:0;color:var(--color-mute);padding:20px;text-align:center}
.gm-fit{position:absolute;left:10px;top:10px;background:#080a09d9}
.gm-card{margin-top:16px;background:var(--color-coal);border:1px solid #ffffff14;padding:20px}
.gm-card h3{font-size:36px;margin:10px 0 2px;line-height:1.05}
.gm-export{margin-top:16px;display:grid;grid-template-columns:minmax(0,1fr);gap:12px;padding:20px;border:1px solid #ffffff14}
@media(min-width:760px){.gm-export{grid-template-columns:minmax(0,1fr) auto;align-items:center}}
.gm-export h4{margin:0 0 6px}.gm-export ol{margin:0;padding-left:18px;color:#d9d4ca;font-size:14px}
.gm-btns{display:flex;flex-wrap:wrap;gap:8px}
`;
