"use client";
import { asset } from "@/lib/asset";
import { useMemo, useState, useRef } from "react";
import { Search, Upload, Plus, Minus, Heart, Trash2, Star, FileArchive } from "lucide-react";
import type { Place, Category } from "@/data/types";
import { categories, personalPlaces, personalPicks, savedList, editorialOnly } from "@/data/locations";
import { districts, districtById } from "@/data/districts";
import { useFavorites, useImported, useStored, placeGoogle } from "@/lib/util";
import { importTakeout, type ImportReport } from "@/lib/takeout";
import { SectionHead, MapLinks, FavButton, Modal, SourceTags } from "./ui";

const plural = (n: number, a: string, b: string, c: string) => (n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? b : c);
const catLabel = (c: Category) => categories.find((x) => x.id === c)?.label ?? c;

/** Все места сайта (личные + импорт + добавленные вручную + редакция) */
export function useAllPlaces() {
  const [imported] = useImported();
  const [custom] = useStored<Place[]>("seoul.custom", []);
  return useMemo(() => {
    const seen = new Set<string>();
    return [...personalPlaces, ...personalPicks, ...savedList, ...custom, ...imported, ...editorialOnly].filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)));
  }, [imported, custom]);
}

export default function LocationCollection() {
  const all = useAllPlaces();
  const [fav] = useFavorites();
  const [, setImported] = useImported();
  const [custom, setCustom] = useStored<Place[]>("seoul.custom", []);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<Category | "all">("all");
  const [dist, setDist] = useState("all");
  const [src, setSrc] = useState<"all" | "personal" | "editorial">("all");
  const [onlyFav, setOnlyFav] = useState(false);
  const [open, setOpen] = useState<Record<string, boolean>>({ cafes: true, food: true });
  const [detail, setDetail] = useState<Place | null>(null);
  const [report, setReport] = useState<ImportReport | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [adding, setAdding] = useState(false);
  const [by, setBy] = useState<"cat" | "dist">("cat");
  const fileRef = useRef<HTMLInputElement>(null);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return all.filter((p) =>
      (cat === "all" || p.category === cat) &&
      (dist === "all" || p.district === dist) &&
      (src === "all" || p.source === src) &&
      (!onlyFav || fav.includes(p.id)) &&
      (!s || [p.name, p.nameKo, p.nameEn, p.description, p.note, districtById[p.district]?.ru].join(" ").toLowerCase().includes(s)),
    );
  }, [all, q, cat, dist, src, onlyFav, fav]);

  const groups = (by === "cat"
    ? categories.map((c) => ({ id: c.id as string, label: c.label, items: list.filter((p) => p.category === c.id) }))
    : [...districts.map((d) => ({ id: d.id, label: d.ru, items: list.filter((p) => p.district === d.id) })), { id: "other", label: "Другие районы", items: list.filter((p) => !districtById[p.district]) }]
  ).filter((g) => g.items.length);

  async function onFile(f?: File | null) {
    if (!f) return;
    setBusy(true); setErr("");
    try {
      const { places, report } = await importTakeout(f);
      setImported(places.filter((p) => !personalPlaces.some((x) => x.googleUrl && x.googleUrl === p.googleUrl)));
      setReport(report);
    } catch { setErr("Не получилось прочитать файл. Нужен ZIP из Google Takeout или JSON / KML из него."); }
    setBusy(false);
  }

  return (
    <section className="section">
      <style>{CSS}</style>
      <div className="wrap">
        <SectionHead num="02" title="Мои места в Сеуле" kicker="Личная коллекция">
          {savedList.length + 1} {plural(savedList.length + 1, "место", "места", "мест")} из моего списка Google «Favorite places» и отзывов. <span className="tag tag-personal">Личное</span> значит, что место сохранила я. <span className="tag tag-editorial">Редакция</span> добавлена для контекста.
        </SectionHead>

        <div className="lc-stats reveal">
          {[
            [String(savedList.length + 1), "мест в Сеуле"],
            [String(new Set(savedList.map((p) => p.district)).size), "районов"],
            [String(savedList.filter((p) => p.note).length + 1), "с заметками"],
          ].map(([n, t]) => <div key={t}><b className="display">{n}</b><span>{t}</span></div>)}
        </div>

        <div className="lc-tools reveal">
          <label className="lc-drop" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); onFile(e.dataTransfer.files[0]); }}>
            <Upload aria-hidden />
            <span><b>{busy ? "Читаю архив…" : "Загрузить Google Takeout"}</b><br /><small>ZIP целиком или «Сохраненные места.json», «Отзывы.json», KML. Всё обрабатывается в браузере и никуда не отправляется.</small></span>
            <input ref={fileRef} type="file" accept=".zip,.json,.kml,.kmz" className="sr" onChange={(e) => onFile(e.target.files?.[0])} />
          </label>
          {report && (
            <p className="lc-msg" role="status">
              Найдено записей: {report.total}. В Сеуле: {report.seoul}. За пределами Сеула: {report.outside}. Нужно уточнить: {report.unresolved}. Дубликатов убрано: {report.duplicates}.
              {" "}<button className="btn btn-sm" onClick={() => { setImported([]); setReport(null); }}>Очистить импорт</button>
            </p>
          )}
          {err && <p className="lc-msg" role="alert" style={{ color: "var(--color-volt)" }}>{err}</p>}
        </div>

        <div className="lc-filters">
          <div className="lc-search">
            <Search size={18} aria-hidden />
            <input className="field" type="search" id="lc-q" placeholder="Поиск по местам, районам и заметкам" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Поиск по местам" />
          </div>
          <select className="field" id="lc-dist" value={dist} onChange={(e) => setDist(e.target.value)} aria-label="Район">
            <option value="all">Все районы</option>
            {districts.map((d) => <option key={d.id} value={d.id}>{d.ru}</option>)}
            <option value="other">Другие</option>
          </select>
          <select className="field" id="lc-src" value={src} onChange={(e) => setSrc(e.target.value as typeof src)} aria-label="Источник">
            <option value="all">Личные и редакция</option>
            <option value="personal">Только личные</option>
            <option value="editorial">Только редакция</option>
          </select>
        </div>
        <div className="lc-chips" role="group" aria-label="Категории">
          <button className="chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>Все</button>
          {categories.map((c) => <button key={c.id} className="chip" aria-pressed={cat === c.id} onClick={() => setCat(cat === c.id ? "all" : c.id)}>{c.label}</button>)}
          <button className="chip" aria-pressed={onlyFav} onClick={() => setOnlyFav(!onlyFav)}><Heart size={14} aria-hidden style={{ display: "inline", verticalAlign: -2 }} /> Избранное ({fav.length})</button>
          <button className="chip" onClick={() => setAdding(true)}><Plus size={14} aria-hidden style={{ display: "inline", verticalAlign: -2 }} /> Добавить своё место</button>
        </div>

        <div className="lc-by" role="group" aria-label="Группировать">
          <span className="kicker">Группировать:</span>
          <button className="chip" aria-pressed={by === "cat"} onClick={() => setBy("cat")}>по категориям</button>
          <button className="chip" aria-pressed={by === "dist"} onClick={() => { setBy("dist"); setOpen({ myeongdong: true, gangnam: true }); }}>по районам</button>
        </div>
        <div className="lc-groups">
          {groups.length === 0 && <p className="lead">Ничего не найдено. Попробуйте снять фильтры.</p>}
          {groups.map((g) => {
            const on = open[g.id] ?? false;
            return (
              <div key={g.id} className={`lc-group ${on ? "acc-open" : ""}`}>
                <h3 style={{ margin: 0 }}>
                  <button className="lc-ghead" aria-expanded={on} onClick={() => setOpen({ ...open, [g.id]: !on })}>
                    <span className="display">{g.label}</span>
                    <span className="lc-count">{g.items.length}</span>
                    {on ? <Minus aria-hidden /> : <Plus aria-hidden />}
                  </button>
                </h3>
                <div className="acc-body"><div>
                  <div className="lc-grid">
                    {g.items.map((p) => (
                      <article key={p.id} id={`place-${p.id}`} className="lc-card">
                        {p.photo ? <div className="photo lc-ph"><img src={asset(p.photo)} alt="" loading="lazy" /></div> : null}
                        <SourceTags personal={p.source === "personal"} verified={p.verification === "verified"} />
                        <h4 className="display">{p.name}</h4>
                        {(p.nameKo || p.nameEn) && <p className="lc-alt"><span className="ko">{p.nameKo}</span>{p.nameKo && p.nameEn && p.nameEn !== p.name ? " · " : ""}{p.nameEn !== p.name ? p.nameEn : ""}</p>}
                        <p className="lc-dist">{districtById[p.district]?.ru ?? "Другой район"}{p.origin ? ` · ${p.origin.replace("Список «Favorite places»", "из списка")}` : ""}</p>
                        {p.note && <blockquote>{p.rating ? <span className="lc-stars" aria-label={`Моя оценка ${p.rating} из 5`}>{"★".repeat(p.rating)}</span> : null}«{p.note.length > 140 ? p.note.slice(0, 140) + "…" : p.note}»</blockquote>}
                        {!p.note && p.description && <p className="lc-desc">{p.description}</p>}
                        <div className="lc-act">
                          <button className="btn btn-sm" onClick={() => setDetail(p)}>Подробнее</button>
                          <FavButton id={p.id} label={p.name} />
                        </div>
                      </article>
                    ))}
                  </div>
                </div></div>
              </div>
            );
          })}
        </div>
      </div>

      <Modal open={!!detail} onClose={() => setDetail(null)} title={detail?.name ?? ""}>
        {detail && (
          <div className="lc-modal">
            {detail.photo && <img src={asset(detail.photo)} alt="" style={{ width: "100%", aspectRatio: "16/9", objectFit: "cover", marginBottom: 16 }} />}
            <SourceTags personal={detail.source === "personal"} verified={detail.verification === "verified"} />
            <h3 className="display" style={{ fontSize: 44, margin: "12px 0 4px" }}>{detail.name}</h3>
            {(detail.nameKo || detail.nameEn) && <p className="kicker"><span className="ko">{detail.nameKo}</span> {detail.nameEn}</p>}
            <p><b>Район:</b> {districtById[detail.district]?.ru ?? "не определён"} · <b>Категория:</b> {catLabel(detail.category)}</p>
            {detail.description && <p className="lead">{detail.description}</p>}
            {detail.note && (
              <>
                <h4 style={{ marginBottom: 4 }}>Моя заметка {detail.rating ? <span className="lc-stars">{"★".repeat(detail.rating)}</span> : null}</h4>
                <blockquote style={{ whiteSpace: "pre-line" }}>{detail.note}</blockquote>
                {detail.noteDate && <p className="kicker">Оставлена {new Date(detail.noteDate + "T12:00:00").toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" })} · без изменений из Google Maps</p>}
              </>
            )}
            {detail.origin && <p className="kicker">Источник: {detail.origin}</p>}
            {detail.approx && <p className="kicker">Точка примерная, ссылки ведут на поиск по названию.</p>}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 16 }}>
              <MapLinks q={detail.query || detail.name} google={placeGoogle(detail)} small={false} />
              <FavButton id={detail.id} label={detail.name} />
              {detail.id.startsWith("custom-") && (
                <button className="btn" onClick={() => { setCustom(custom.filter((c) => c.id !== detail.id)); setDetail(null); }}><Trash2 size={16} aria-hidden /> Удалить</button>
              )}
            </div>
          </div>
        )}
      </Modal>

      <Modal open={adding} onClose={() => setAdding(false)} title="Добавить своё место">
        <AddForm onSave={(p) => { setCustom([...custom, p]); setAdding(false); }} />
      </Modal>
    </section>
  );
}

function AddForm({ onSave }: { onSave: (p: Place) => void }) {
  const [f, setF] = useState({ name: "", district: "samcheong", category: "favorites" as Category, note: "", link: "" });
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!f.name.trim()) return;
        onSave({ id: "custom-" + Date.now(), name: f.name.trim(), district: f.district, category: f.category, source: "personal", verification: "check", note: f.note.trim() || undefined, googleUrl: /^https?:\/\//.test(f.link) ? f.link : undefined, query: f.name.trim() + " Seoul", noteDate: new Date().toLocaleDateString("sv-SE") });
      }}
      style={{ display: "grid", gap: 12 }}
    >
      <h3 className="display" style={{ fontSize: 40, margin: 0 }}>Своё место</h3>
      <p className="kicker" style={{ margin: 0 }}>Сохраняется только в этом браузере.</p>
      <input className="field" id="af-name" required placeholder="Название" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
      <select className="field" id="af-dist" value={f.district} onChange={(e) => setF({ ...f, district: e.target.value })} aria-label="Район">
        {districts.map((d) => <option key={d.id} value={d.id}>{d.ru}</option>)}<option value="other">Другой</option>
      </select>
      <select className="field" id="af-cat" value={f.category} onChange={(e) => setF({ ...f, category: e.target.value as Category })} aria-label="Категория">
        {categories.filter((c) => c.id !== "review").map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
      </select>
      <textarea className="field" id="af-note" rows={3} placeholder="Личная заметка" value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} />
      <input className="field" id="af-link" placeholder="Ссылка Google Maps (необязательно)" value={f.link} onChange={(e) => setF({ ...f, link: e.target.value })} />
      <button className="btn btn-solid" type="submit"><Star size={16} aria-hidden /> Сохранить</button>
    </form>
  );
}

const CSS = `
.sr{position:absolute;width:1px;height:1px;opacity:0;overflow:hidden}
.lc-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;background:#ffffff1a;border:1px solid #ffffff1a;margin-bottom:28px}
.lc-stats div{background:var(--color-ink);padding:20px}.lc-stats b{display:block;font-size:clamp(44px,6vw,80px);line-height:1;color:var(--color-neon);font-weight:500}.lc-stats span{color:var(--color-mute);font-size:14px}
.lc-by{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:16px}
.lc-report{display:flex;gap:16px;align-items:flex-start;padding:20px;border-left:2px solid var(--color-neon);background:#ff3d7f0d;margin-bottom:24px;color:#d9d4ca}
.lc-report svg{flex:none;color:var(--color-neon)}.lc-report p{margin:0}
.lc-tools{display:grid;gap:12px;margin-bottom:28px}
.lc-drop{position:relative;display:flex;gap:16px;align-items:center;padding:20px;border:1px dashed #ffffff40;cursor:pointer;transition:border-color .2s}
.lc-drop:hover,.lc-drop:focus-within{border-color:var(--color-acid)}.lc-drop small{color:var(--color-mute)}.lc-drop svg{flex:none;color:var(--color-acid)}
.lc-msg{margin:0;color:#d9d4ca}
.lc-filters{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr) minmax(0,1fr);gap:10px;margin-bottom:12px}
@media(max-width:760px){.lc-filters{grid-template-columns:minmax(0,1fr)}}
.lc-search{position:relative}.lc-search svg{position:absolute;left:14px;top:15px;color:var(--color-mute)}.lc-search .field{padding-left:42px}
.lc-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:28px}
.lc-group{border-top:1px solid #ffffff1f}.lc-group:last-child{border-bottom:1px solid #ffffff1f}
.lc-ghead{width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto 28px;gap:16px;align-items:center;padding:18px 0;background:none;border:0;cursor:pointer;text-align:left}
.lc-ghead .display{font-size:clamp(28px,4vw,48px)}
.lc-count{font-size:14px;color:var(--color-ink);background:var(--color-cream);border-radius:999px;padding:2px 10px;font-weight:700}
.lc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr));gap:16px;padding:4px 0 28px}
.lc-card{display:flex;flex-direction:column;gap:8px;padding:18px;background:var(--color-coal);border:1px solid #ffffff14;transition:border-color .3s,transform .3s}
.lc-card:hover{border-color:#ffffff40;transform:translateY(-2px)}
.lc-ph{aspect-ratio:16/10;margin:-18px -18px 6px}
.lc-card h4{font-size:30px;margin:4px 0 0;line-height:1.05}
.lc-alt,.lc-dist{margin:0;color:var(--color-mute);font-size:14px}
.lc-desc{margin:0;color:#d9d4ca;font-size:15px}
blockquote{margin:6px 0;padding-left:14px;border-left:2px solid var(--color-neon);color:#e8e2d7;font-size:15px;font-style:italic}
.lc-stars{color:var(--color-volt);font-style:normal;margin-right:8px;letter-spacing:2px}
.lc-act{display:flex;gap:8px;flex-wrap:wrap;margin-top:auto;padding-top:8px}
`;
