"use client";
import { asset } from "@/lib/asset";
import { Apple, Play } from "lucide-react";
import { apps } from "@/data/apps";
import { SectionHead } from "./ui";

export default function AppDirectory() {
  return (
    <section className="section">
      <style>{`
      .ap{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(340px,100%),1fr));gap:1px;background:#ffffff1a;border:1px solid #ffffff1a}
      .ap-card{display:grid;grid-template-columns:64px minmax(0,1fr);gap:16px;padding:22px;background:var(--color-ink);transition:background .3s}
      .ap-card:hover{background:var(--color-coal)}
      .ap-card img{width:64px;height:64px;border-radius:15px}
      .ap-card h3{margin:0;font-size:20px}
      .ap-card p{margin:6px 0;color:#d9d4ca;font-size:15px}
      .ap-why{color:var(--color-acid)!important;font-size:14px!important}
      .ap-links{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
      `}</style>
      <div className="wrap">
        <SectionHead num="08" title="Приложения, которые спасут поездку" kicker="Установите до вылета">
          В Корее своя цифровая экосистема: Google Maps здесь работает плохо, а такси, брони и мессенджер — свои. Ссылки ведут в официальные магазины приложений.
        </SectionHead>
        <div className="ap">
          {apps.map((a) => (
            <article key={a.id} id={`app-${a.id}`} className="ap-card reveal">
              <img src={asset(a.icon)} alt="" width={64} height={64} loading="lazy" />
              <div>
                <h3>{a.name}</h3>
                <p>{a.text}</p>
                <p className="ap-why">Зачем: {a.why}</p>
                <div className="ap-links">
                  <a className="btn btn-sm" href={a.ios} target="_blank" rel="noopener noreferrer" aria-label={`${a.name} в App Store`}><Apple size={14} aria-hidden /> App Store</a>
                  <a className="btn btn-sm" href={a.android} target="_blank" rel="noopener noreferrer" aria-label={`${a.name} в Google Play`}><Play size={14} aria-hidden /> Google Play</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
