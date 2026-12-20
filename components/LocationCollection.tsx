"use client";
import { useMemo, useState, useRef } from "react";
import dynamic from "next/dynamic";
import { Search, Heart, ChevronDown } from "lucide-react";
import type { Place, Category } from "@/data/types";
import { categories, personalPlaces, savedList } from "@/data/locations";
import { districts, districtById } from "@/data/districts";
import { useFavorites, placeGoogle, nmaps, toKML, download, copyText } from "@/lib/util";
import { CAT_COLOR } from "./PlacesMap";

const PlacesMap = dynamic(() => import("./PlacesMap"), { ssr: false, loading: () => <div className="pm-map" style={{ height: "min(70svh,620px)", minHeight: 380, background: "#0d0f0e" }} /> });

/** Все наши места: отзыв + список Google Maps */
const ALL: Place[] = [...personalPlaces, ...savedList];
export function useAllPlaces() { return ALL; }

const catLabel = (c: Category) => categories.find((x) => x.id === c)?.label ?? c;

export default function LocationCollection() {
  const [fav, setFav] = useFavorites();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "all">("all");
  const [dist, setDist] = useState("all");
  const [onlyFav, setOnlyFav] = useState(false);
  const [by, setBy] = useState<"cat" | "dist">("cat");
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [focus, setFocus] = useState<string | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return ALL.filter((p) =>
      (cat === "all" || p.category === cat) && (dist === "all" || p.district === dist) && (!onlyFav || fav.includes(p.id)) &&
      (!s || [p.name, p.nameKo, p.nameEn, p.description, p.note, p.address, districtById[p.district]?.ru].join(" ").toLowerCase().includes(s)));
  }, [q, cat, dist, onlyFav, fav]);

  const cats = categories.filter((c) => ALL.some((p) => p.category === c.id));
  const groups = (by === "cat"
    ? cats.map((c) => ({ id: c.id as string, label: c.label, items: list.filter((p) => p.category === c.id) }))
    : [...districts.map((d) => ({ id: d.id, label: d.ru, items: list.filter((p) => p.district === d.id) })), { id: "other", label: "Другие районы", items: list.filter((p) => !districtById[p.district]) }]
  ).filter((g) => g.items.length);
  const isOpen = (id: string, i: number) => open[id] ?? (q.trim() !== "" || i < 2);

  const showOnMap = (id: string) => { setFocus(null); requestAnimationFrame(() => setFocus(id)); mapRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }); };

  return (
    <section className="section">
      <style>{CSS}</style>
      <div className="wrap">
        <header className="pl-head reveal">
          <h1 className="sec-title">Места, которые мы сохранили</h1>
          <p className="lead">Кафе, рестораны, рынки и прогулки из нашего списка в Google Maps. На карте все {ALL.length} точек, у каждой есть ссылки на Google Maps и Naver.</p>
        </header>

        <div className="pl-controls">
          <div className="pl-tabs" role="group" aria-label="Категории">
            <button className="chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>Все<small>{ALL.length}</small></button>
            {cats.map((c) => (
              <button key={c.id} className="chip" aria-pressed={cat === c.id} onClick={() => setCat(cat === c.id ? "all" : c.id)}>
                {c.label}<small>{ALL.filter((p) => p.category === c.id).length}</small>
              </button>
            ))}
          </div>
          <div className="pl-row">
            <label className="pl-search"><Search size={17} aria-hidden /><input className="field" type="search" id="pl-q" placeholder="Название, район, заметка" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Поиск по местам" /></label>
            <select className="field" id="pl-dist" value={dist} onChange={(e) => setDist(e.target.value)} aria-label="Район">
              <option value="all">Все районы</option>
              {districts.filter((d) => ALL.some((p) => p.district === d.id)).map((d) => <option key={d.id} value={d.id}>{d.ru}</option>)}
              <option value="other">Другие</option>
            </select>
            <button className="chip pl-fav" aria-pressed={onlyFav} onClick={() => setOnlyFav(!onlyFav)}><Heart size={15} aria-hidden fill={onlyFav ? "currentColor" : "none"} /> Избранное<small>{fav.filter((f) => ALL.some((p) => p.id === f)).length}</small></button>
          </div>
        </div>

        <div ref={mapRef} className="pl-map">
          <PlacesMap places={list} focus={focus} onFocus={setFocus} />
          <p className="pl-kml">Хотите эти точки у себя в телефоне?{" "}
            <button onClick={() => { const k = toKML(ALL, catLabel); if (!download("seoul-places.kml", k, "application/vnd.google-earth.kml+xml")) copyText(k); }}>Скачать KML</button>{" "}
            и импортируйте его в <a href="https://www.google.com/maps/d/" target="_blank" rel="noopener noreferrer">Google My Maps</a>.</p>
        </div>

        <div className="pl-listhead">
          <p className="kicker" role="status">{list.length === ALL.length ? `Все ${ALL.length} мест` : `Найдено: ${list.length}`}</p>
          <div role="group" aria-label="Группировать">
            <button className="chip" aria-pressed={by === "cat"} onClick={() => { setBy("cat"); setOpen({}); }}>По категориям</button>
            <button className="chip" aria-pressed={by === "dist"} onClick={() => { setBy("dist"); setOpen({}); }}>По районам</button>
          </div>
        </div>

        {groups.length === 0 && <p className="lead">Ничего не нашлось. Попробуйте другой запрос или снимите фильтры.</p>}
        {groups.map((g, i) => {
          const on = isOpen(g.id, i);
          return (
            <div key={g.id} className={`pl-group ${on ? "acc-open" : ""}`}>
              <h2 style={{ margin: 0 }}>
                <button className="pl-ghead" aria-expanded={on} onClick={() => setOpen({ ...open, [g.id]: !on })}>
                  <span className="display">{g.label}</span>
                  <span className="pl-count">{g.items.length}</span>
                  <ChevronDown className="acc-chev" aria-hidden />
                </button>
              </h2>
              <div className="acc-body"><div>
                <ul className="pl-list">
                  {g.items.map((p) => {
                    const isFav = fav.includes(p.id);
                    return (
                      <li key={p.id} id={`place-${p.id}`} className="pl-item">
                        <div className="pl-main">
                          <h3>{p.name}{p.nameKo && p.nameKo !== p.name && <span className="ko">{p.nameKo}</span>}</h3>
                          <p className="pl-meta"><i style={{ background: CAT_COLOR[p.category] }} />{catLabel(p.category)} · {districtById[p.district]?.ru ?? "Сеул"}</p>
                          {p.description && <p className="pl-desc">{p.description}{p.verification === "check" && <em className="pl-check"> Тип заведения уточняем.</em>}</p>}
                          {p.note && <blockquote>{p.note.length > 220 ? p.note.slice(0, 220) + "…" : p.note}<small>{p.rating ? "Наш отзыв" : "Наша заметка"}</small></blockquote>}
                        </div>
                        <div className="pl-act">
                          <a href={placeGoogle(p)} target="_blank" rel="noopener noreferrer">Открыть в Google Maps ↗</a>
                          <a href={nmaps(p.nameKo || p.query || p.name)} target="_blank" rel="noopener noreferrer">Naver Map ↗</a>
                          {p.lat && <button onClick={() => showOnMap(p.id)}>Показать на карте</button>}
                          <button aria-pressed={isFav} aria-label={isFav ? `Убрать ${p.name} из избранного` : `Добавить ${p.name} в избранное`} onClick={() => setFav(isFav ? fav.filter((x) => x !== p.id) : [...fav, p.id])} className="pl-heart">
                            <Heart size={16} aria-hidden fill={isFav ? "currentColor" : "none"} />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div></div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const CSS = `
.pl-head{display:grid;gap:16px;margin-bottom:28px}
@media(min-width:900px){.pl-head{grid-template-columns:minmax(0,7fr) minmax(0,4fr);align-items:end}.pl-head .lead{margin:0}}
.pl-controls{position:sticky;top:64px;z-index:20;background:#080a09f2;backdrop-filter:blur(10px);margin:0 -16px;padding:6px 16px 12px;border-bottom:1px solid #ffffff14}
.pl-tabs{display:flex;overflow-x:auto;scrollbar-width:none;margin-bottom:8px}.pl-tabs::-webkit-scrollbar{display:none}
.pl-row{display:grid;grid-template-columns:minmax(0,1fr) 220px auto;gap:10px;align-items:center}
@media(max-width:700px){.pl-row{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.pl-search{grid-column:1/-1}}
.pl-search{position:relative;display:block}.pl-search svg{position:absolute;left:15px;top:50%;translate:0 -50%;color:var(--color-mute);pointer-events:none}.pl-search .field{padding-left:44px}
.pl-fav{display:inline-flex;align-items:center;gap:6px;margin:0}
.pl-map{margin:20px 0 40px;scroll-margin-top:180px}
.pl-kml{margin:10px 0 0;font-size:14px;color:var(--color-mute)}.pl-kml button,.pl-kml a{background:none;border:0;padding:0;color:var(--color-cream);font-weight:600;cursor:pointer;border-bottom:1px solid #ffffff40;text-decoration:none;font-size:14px}
.pl-listhead{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;border-bottom:1px solid #ffffff1f;padding-bottom:4px}
.pl-listhead .kicker{margin:0}
.pl-group{border-bottom:1px solid #ffffff1f}
.pl-ghead{width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto 22px;gap:16px;align-items:center;padding:20px 0;background:none;border:0;cursor:pointer;text-align:left}
.pl-ghead .display{font-size:clamp(28px,3.4vw,44px);line-height:1}
.pl-ghead:hover .display{color:var(--color-neon)}
.pl-count{font-size:15px;color:var(--color-mute);font-variant-numeric:tabular-nums}
.pl-list{list-style:none;margin:0;padding:0 0 24px}
.pl-item{display:grid;grid-template-columns:minmax(0,1fr);gap:10px 32px;padding:20px 0;border-top:1px solid #ffffff0f}
@media(min-width:900px){.pl-item{grid-template-columns:minmax(0,1fr) 230px}}
.pl-item h3{margin:0;font:500 clamp(24px,2.4vw,30px)/1.1 var(--font-display)}
.pl-item h3 .ko{font:400 15px/1 "Apple SD Gothic Neo","Noto Sans KR",sans-serif;color:var(--color-mute);margin-left:10px}
.pl-meta{margin:6px 0 0;font-size:14px;color:var(--color-mute)}
.pl-meta i{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:8px;vertical-align:1px}
.pl-desc{margin:8px 0 0;color:#d9d4ca;max-width:62ch}
.pl-check{color:var(--color-volt);font-style:normal;font-size:14px}
.pl-item blockquote{margin:12px 0 0;padding-left:14px;border-left:2px solid var(--color-neon);font-style:italic;color:#e8e2d7;max-width:62ch;white-space:pre-line}
.pl-item blockquote small{display:block;font-style:normal;color:var(--color-mute);font-size:12px;margin-top:4px}
.pl-act{display:flex;flex-wrap:wrap;align-content:flex-start;gap:4px 16px}
@media(min-width:900px){.pl-act{flex-direction:column;gap:6px;align-items:flex-start}}
.pl-act a,.pl-act button{font-size:14px;font-weight:600;color:var(--color-cream);text-decoration:none;background:none;border:0;padding:6px 0;cursor:pointer;border-bottom:1px solid #ffffff33;min-height:32px}
.pl-act a:hover,.pl-act button:hover{border-color:var(--color-neon)}
.pl-heart{border:0!important;color:var(--color-mute)!important}.pl-heart[aria-pressed="true"]{color:var(--color-neon)!important}
`;
