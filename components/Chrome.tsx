"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { NAV } from "@/lib/nav";
import { ART } from "./NeonArt";
import { useRevealAll } from "./ui";

/** Неразрывные пробелы после коротких слов и перед тире: без висячих предлогов */
const SHORT = /(^|[\s\u00A0(«"])([А-Яа-яЁёA-Za-z]{1,2}|без|для|над|под|при|про|или|что|как|это|все|наш|наши)\s+/g;
function typograph(root: Node) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement?.closest("script,style,textarea,input,code,svg") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  let n: Node | null;
  while ((n = w.nextNode())) {
    const t = n.nodeValue || "";
    if (!/\s/.test(t)) continue;
    const r = t.replace(SHORT, (_m, a, b) => `${a}${b}\u00A0`).replace(/(\d)\s(₩|°C|км|мин|часов|часа|тысяч)/g, "$1\u00A0$2").replace(/\s—/g, "\u00A0—");
    if (r !== t) n.nodeValue = r;
  }
}

export function RevealInit() {
  useRevealAll();
  const path = usePathname();
  useEffect(() => {
    let raf = 0;
    const run = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => typograph(document.body)); };
    run();
    const mo = new MutationObserver(run);
    mo.observe(document.body, { childList: true, subtree: true, characterData: false });
    return () => { mo.disconnect(); cancelAnimationFrame(raf); };
  }, [path]);
  return null;
}

/** «Назад / Дальше» между разделами */
export function Pager() {
  const path = usePathname();
  const i = NAV.findIndex((n) => n.href === path);
  if (i < 0) return null;
  const prev = NAV[i - 1], next = NAV[i + 1];
  return (
    <nav className="pager wrap" aria-label="Соседние разделы">
      {prev ? <Link href={prev.href}><small>Назад</small><b>{prev.label}</b></Link> : <span />}
      {next && <Link href={next.href} className="next"><small>Дальше</small><b>{next.label}</b></Link>}
    </nav>
  );
}

/** «Исследуем Сеул»: главный хаб после вступления */
export function Hub() {
  const main = NAV.filter((n) => n.main);
  const extra = NAV.filter((n) => !n.main);
  return (
    <section className="ex" aria-labelledby="ex-title">
      <div className="wrap">
        <header className="ex-head reveal">
          <h2 id="ex-title" className="display">Исследуем Сеул</h2>
          <p className="lead">С чего начать: наши места на карте, районы, еда и всё, что нужно подготовить до вылета.</p>
        </header>
        <div className="ex-grid">
          {main.map((n, i) => (
            <Link key={n.href} href={n.href} className={`ex-card ex-${n.art} reveal`} style={{ ["--tone" as string]: n.tone, ["--d" as string]: `${(i % 3) * 70}ms` }}>
              <div className="ex-art">{n.art && ART[n.art]}</div>
              <div className="ex-txt">
                <h3>{n.label}</h3>
                <p>{n.text}</p>
                <span className="ex-go" aria-hidden>Открыть →</span>
              </div>
            </Link>
          ))}
        </div>
        <nav className="ex-more reveal" aria-label="Ещё разделы">
          <span>Ещё:</span>
          {extra.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
        </nav>
      </div>
    </section>
  );
}
