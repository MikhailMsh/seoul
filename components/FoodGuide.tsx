"use client";
import { asset } from "@/lib/asset";
import { useState } from "react";
import { dishes, foodCats, type FoodCat } from "@/data/food";
import { SectionHead, MapLinks, FavButton } from "./ui";

export default function FoodGuide() {
  const [cat, setCat] = useState<FoodCat | "all">("all");
  const list = dishes.filter((d) => cat === "all" || d.cats.includes(cat));
  return (
    <section className="section">
      <style>{CSS}</style>
      <div className="wrap">
        <SectionHead num="04" title="Корейская еда" kicker="Что заказывать и где пробовать">
          Одиннадцать вещей, ради которых стоит прилететь голодным. Цены — ориентир на 2025–2026 годы: в туристических местах дороже, на рынках дешевле.
        </SectionHead>
        <div className="fd-chips" role="group" aria-label="Тип еды">
          <button className="chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>Всё</button>
          {foodCats.map((c) => <button key={c.id} className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.label}</button>)}
        </div>
        <div className="fd-grid">
          {list.map((d, i) => (
            <article key={d.id} id={`dish-${d.id}`} className={`fd-card reveal ${i === 0 && cat === "all" ? "fd-wide" : ""}`} style={{ ["--d" as string]: `${(i % 3) * 80}ms` }}>
              <div className="photo grain fd-ph"><img src={asset(d.photo)} alt={d.name} loading="lazy" decoding="async" /></div>
              <div className="fd-body">
                <p className="ko fd-ko">{d.ko}</p>
                <h3 className="display">{d.name}</h3>
                <p>{d.text}</p>
                <p className="fd-taste">{d.taste.map((t) => <span key={t}>{t}</span>)}</p>
                <dl>
                  <dt>Цена</dt><dd>{d.price} <small>(примерно)</small></dd>
                  <dt>Где</dt><dd>{d.where}</dd>
                </dl>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <MapLinks q={`${d.query} Seoul`} />
                  <FavButton id={`dish:${d.id}`} label={d.name} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const CSS = `
.fd-chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:28px}
.fd-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(320px,100%),1fr));gap:clamp(20px,3vw,40px) 24px}
.fd-card{display:flex;flex-direction:column}
.fd-wide{grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1fr);gap:24px}
@media(min-width:900px){.fd-wide{grid-template-columns:minmax(0,3fr) minmax(0,2fr);align-items:end}}
.fd-ph{aspect-ratio:4/3}
.fd-wide .fd-ph{aspect-ratio:16/10}
.fd-body h3{font-size:clamp(34px,3.6vw,48px);margin:2px 0 10px;line-height:1}
.fd-body p{color:#d9d4ca;margin:0 0 12px}
.fd-ko{color:var(--color-neon)!important;margin:16px 0 0!important;font-size:18px}
.fd-taste{display:flex;flex-wrap:wrap;gap:6px}.fd-taste span{font-size:13px;padding:2px 10px;background:#ffffff12;border-radius:999px;color:var(--color-cream)}
.fd-body dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 14px;margin:0 0 14px;font-size:15px}
.fd-body dt{color:var(--color-mute)}.fd-body dd{margin:0}.fd-body small{color:var(--color-mute)}
`;
