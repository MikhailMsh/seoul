"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Search, Heart, Menu, X } from "lucide-react";
import { NAV } from "@/lib/nav";
import { districts } from "@/data/districts";
import { dishes } from "@/data/food";
import { routes } from "@/data/routes";
import { phrases } from "@/data/phrases";
import { apps } from "@/data/apps";
import { markets, things } from "@/data/guide";
import { useFavorites } from "@/lib/util";
import { useAllPlaces } from "./LocationCollection";
import { Modal } from "./ui";

type Hit = { t: string; s: string; href: string; k: string };
const MAIN = ["/places/", "/districts/", "/food/", "/phrases/", "/tools/"];

export default function SiteHeader() {
  const path = usePathname() || "/";
  const home = path === "/";
  const [solid, setSolid] = useState(!home);
  const [menu, setMenu] = useState(false);
  const [open, setOpen] = useState<"search" | "fav" | null>(null);
  const [q, setQ] = useState("");
  const [fav, setFav] = useFavorites();
  const places = useAllPlaces();

  useEffect(() => {
    setMenu(false);
    const on = () => setSolid(!home || window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    const key = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setOpen("search"); } };
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("keydown", key); };
  }, [home, path]);
  useEffect(() => { document.body.style.overflow = menu ? "hidden" : ""; }, [menu]);

  const index: Hit[] = useMemo(() => [
    ...districts.map((d) => ({ t: d.ru, s: `Район · ${d.name} ${d.ko}`, href: `/districts/#district-${d.id}`, k: `district:${d.id}` })),
    ...places.map((p) => ({ t: p.name, s: `${p.source === "personal" ? "Моё место" : "Место"} · ${p.nameKo ?? ""} ${p.note ?? p.description ?? ""}`, href: `/places/#place-${p.id}`, k: p.id })),
    ...dishes.map((d) => ({ t: d.name, s: `Еда · ${d.ko}`, href: `/food/#dish-${d.id}`, k: `dish:${d.id}` })),
    ...markets.map((m) => ({ t: m.name, s: `Рынок · ${m.ko}`, href: `/food/#market-${m.id}`, k: m.id })),
    ...routes.map((r) => ({ t: r.title, s: `Маршрут · ${r.stops.map((s) => s.name).join(", ")}`, href: `/routes/#${r.id}`, k: r.id })),
    ...things.map((t) => ({ t: t.title, s: "Чем заняться", href: "/todo/", k: t.title })),
    ...apps.map((a) => ({ t: a.name, s: `Приложение · ${a.text}`, href: `/apps/#app-${a.id}`, k: a.id })),
    ...phrases.map((p) => ({ t: p.ru, s: `Фраза · ${p.ko} · ${p.tr}`, href: "/phrases/", k: p.ko })),
    ...NAV.map((n) => ({ t: n.label, s: `Раздел · ${n.text}`, href: n.href, k: n.href })),
  ], [places]);
  const s = q.trim().toLowerCase();
  const hits = s ? index.filter((h) => (h.t + " " + h.s).toLowerCase().includes(s)).slice(0, 24) : [];
  const favHits = index.filter((h) => fav.includes(h.k));

  return (
    <>
      <style>{CSS}</style>
      <header className="hd" data-solid={solid || menu}>
        <div className="hd-in wrap">
          <Link href="/" className="hd-logo" aria-label="SEOUL, на главную">SEOUL</Link>
          <nav className="hd-nav" aria-label="Основные разделы">
            {NAV.filter((n) => MAIN.includes(n.href)).map((n) => (
              <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>{n.label}</Link>
            ))}
            <button className="hd-more" onClick={() => setMenu(true)}>Ещё</button>
          </nav>
          <div className="hd-act">
            <button className="btn btn-sm hd-ic" onClick={() => setOpen("search")} aria-label="Поиск по путеводителю"><Search size={17} aria-hidden /></button>
            <button className="btn btn-sm hd-ic" onClick={() => setOpen("fav")} aria-label={`Избранное: ${fav.length}`}><Heart size={17} aria-hidden />{fav.length > 0 && <b>{fav.length}</b>}</button>
            <button className="btn btn-sm hd-ic hd-burger" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Меню">{menu ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}</button>
          </div>
        </div>
      </header>

      {menu && (
        <div className="mn" role="dialog" aria-modal="true" aria-label="Все разделы">
          <div className="wrap mn-in">
            <button className="btn btn-sm mn-x" onClick={() => setMenu(false)} aria-label="Закрыть меню"><X size={18} aria-hidden /></button>
            {[["Исследуем Сеул", NAV.filter((n) => n.main)], ["Ещё", NAV.filter((n) => !n.main)]].map(([title, items]) => (
              <div key={title as string} className="mn-g">
                <p className="kicker">{title as string}</p>
                <ul>
                  {(items as typeof NAV).map((n) => (
                    <li key={n.href}>
                      <Link href={n.href} onClick={() => setMenu(false)} aria-current={path === n.href ? "page" : undefined}>
                        <span className="display">{n.label}</span>
                        <small>{n.text}</small>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      <Modal open={open === "search"} onClose={() => setOpen(null)} title="Поиск по путеводителю">
        <h3 className="display" style={{ fontSize: 40, margin: "0 0 12px" }}>Поиск</h3>
        <input className="field" type="search" id="global-q" autoFocus placeholder="Район, блюдо, место, фраза, приложение…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Что ищем" />
        {s && !hits.length && <p className="kicker">Ничего не нашлось.</p>}
        <ul className="sr-hits">{hits.map((h, i) => <li key={h.k + i}><Link href={h.href} onClick={() => setOpen(null)}><b>{h.t}</b><small>{h.s}</small></Link></li>)}</ul>
      </Modal>

      <Modal open={open === "fav"} onClose={() => setOpen(null)} title="Избранное">
        <h3 className="display" style={{ fontSize: 40, margin: 0 }}>Избранное</h3>
        <p className="kicker">Хранится в этом браузере.</p>
        {!favHits.length && <p>Пока пусто. Нажимайте «В избранное» на районах, местах и блюдах.</p>}
        <ul className="sr-hits">{favHits.map((h) => (
          <li key={h.k} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Link href={h.href} onClick={() => setOpen(null)} style={{ flex: 1 }}><b>{h.t}</b><small>{h.s}</small></Link>
            <button className="btn btn-sm" onClick={() => setFav(fav.filter((x) => x !== h.k))} aria-label={`Убрать ${h.t}`}>Убрать</button>
          </li>
        ))}</ul>
      </Modal>
    </>
  );
}

const CSS = `
.hd{position:fixed;inset:0 0 auto;z-index:60;transition:background .35s,border-color .35s;border-bottom:1px solid transparent}
.hd[data-solid="true"]{background:#080a09e6;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border-color:#ffffff14}
.hd-in{display:flex;align-items:center;gap:20px;height:64px}
.hd-logo{font:800 22px/1 var(--font-sans);letter-spacing:-.04em;text-decoration:none;letter-spacing:.02em;flex:none}
.hd-nav{display:flex;align-items:center;gap:4px;flex:1;justify-content:center}
.hd-nav a,.hd-more{padding:10px 12px;font-size:14px;text-decoration:none;color:#d9d4ca;background:none;border:0;cursor:pointer;position:relative}
.hd-nav a:hover,.hd-more:hover{color:var(--color-cream)}
.hd-nav a[aria-current="page"]{color:var(--color-cream)}
.hd-nav a[aria-current="page"]::after{content:"";position:absolute;left:12px;right:12px;bottom:4px;height:1px;background:var(--color-neon)}
.hd-act{display:flex;gap:6px;margin-left:auto}
.hd-ic{min-width:44px;min-height:44px;justify-content:center;border-color:transparent}
.hd-ic b{font-size:12px}
.hd-burger{display:none}
@media(max-width:1020px){.hd-nav{display:none}.hd-burger{display:inline-flex}}
.mn{position:fixed;inset:0;z-index:70;background:var(--color-ink);overflow:auto;animation:mnin .3s ease}
@keyframes mnin{from{opacity:0}}
.mn-in{position:relative;padding:88px 0 48px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:32px}
.mn-x{position:absolute;top:12px;right:0;min-width:44px;min-height:44px;justify-content:center}
.mn-g ul{list-style:none;margin:8px 0 0;padding:0}
.mn-g a{display:block;padding:12px 0;border-top:1px solid #ffffff14;text-decoration:none}
.mn-g .display{font-size:32px;line-height:1.05;display:block}
.mn-g a:hover .display,.mn-g a[aria-current="page"] .display{color:var(--color-neon)}
.mn-g small{color:var(--color-mute);font-size:14px}
.sr-hits{list-style:none;padding:0;margin:16px 0 0;display:grid;gap:2px}
.sr-hits a{display:block;padding:12px;text-decoration:none;border-top:1px solid #ffffff12}
.sr-hits a:hover,.sr-hits a:focus{background:#ffffff0d;outline:none}
.sr-hits b{display:block;font-weight:600}.sr-hits small{color:var(--color-mute);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
`;
