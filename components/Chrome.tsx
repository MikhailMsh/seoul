"use client";
import { asset } from "@/lib/asset";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "@/lib/nav";
import { useRevealAll } from "./ui";

export function RevealInit() { useRevealAll(); return null; }

/** Пагинация «предыдущий / следующий раздел» */
export function Pager() {
  const path = usePathname();
  const i = NAV.findIndex((n) => n.href === path);
  if (i < 0) return null;
  const prev = NAV[i - 1], next = NAV[i + 1];
  return (
    <nav className="pager wrap" aria-label="Соседние разделы">
      {prev && <Link href={prev.href}><small>← Назад</small><b>{prev.label}</b></Link>}
      {next && <Link href={next.href} className="next"><small>Дальше →</small><b>{next.label}</b></Link>}
    </nav>
  );
}

export function Hub() {
  return (
    <section className="section" aria-labelledby="hub-title">
      <div className="wrap">
        <header className="sec-head reveal">
          <div className="sec-num">✦</div>
          <div><h2 id="hub-title" className="sec-title">Путеводитель</h2><p className="lead" style={{ marginTop: 20 }}>Каждый раздел — отдельная страница. Меню всегда сверху, поиск — по кнопке с лупой.</p></div>
        </header>
        <div className="hub">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={`reveal ${n.photo ? "" : "nophoto"}`}>
              {n.photo && <img src={asset(n.photo)} alt="" loading="lazy" />}
              <span>{n.label}</span><small>{n.text}</small>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
