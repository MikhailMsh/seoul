"use client";
import { useEffect, useState } from "react";
import { Clock, TrainFront, Utensils, Route as RouteIcon } from "lucide-react";
import { routes } from "@/data/routes";
import { SectionHead, MapLinks } from "./ui";

const dirUrl = (qs: string[]) => {
  const enc = (s: string) => encodeURIComponent(s + " Seoul");
  const mid = qs.slice(1, -1).map(enc).join("|");
  return `https://www.google.com/maps/dir/?api=1&origin=${enc(qs[0])}&destination=${enc(qs[qs.length - 1])}${mid ? `&waypoints=${mid}` : ""}&travelmode=walking`;
};

export default function RoutePlanner() {
  const [id, setId] = useState(routes[0].id);
  useEffect(() => { const h = location.hash.slice(1); if (routes.some((x) => x.id === h)) setId(h); }, []);
  const r = routes.find((x) => x.id === id)!;
  return (
    <section className="section">
      <style>{`
      .rt-tabs{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px;margin-bottom:28px;scrollbar-width:thin}
      .rt-tabs .chip{flex:none}
      .rt{display:grid;grid-template-columns:minmax(0,1fr);gap:32px}
      @media(min-width:900px){.rt{grid-template-columns:minmax(0,4fr) minmax(0,7fr)}}
      .rt h3{font-size:clamp(40px,5vw,72px);margin:0 0 12px;line-height:.95}
      .rt-meta{display:grid;gap:8px;margin:20px 0;color:#d9d4ca}.rt-meta p{margin:0;display:flex;gap:10px}.rt-meta svg{flex:none;color:var(--color-acid);translate:0 3px}
      .rt-list{list-style:none;margin:0;padding:0;counter-reset:s}
      .rt-list li{position:relative;display:grid;grid-template-columns:44px minmax(0,1fr);gap:16px;padding:0 0 26px}
      .rt-list li::before{counter-increment:s;content:counter(s);display:grid;place-items:center;width:44px;height:44px;border:1px solid #ffffff40;border-radius:50%;font-family:var(--font-display);font-size:22px;background:var(--color-ink);z-index:1}
      .rt-list li::after{content:"";position:absolute;left:21px;top:44px;bottom:0;width:1px;background:#ffffff26}
      .rt-list li:last-child::after{display:none}
      .rt-list li.food::before{border-color:var(--color-volt);color:var(--color-volt)}
      .rt-list h4{margin:8px 0 2px;font-size:19px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
      .rt-list p{margin:0 0 8px;color:var(--color-mute);font-size:15px}
      .rt-food{font-size:12px;color:var(--color-volt);border:1px solid currentColor;border-radius:999px;padding:1px 8px;font-weight:500}
      `}</style>
      <div className="wrap">
        <SectionHead num="10" title="Готовые маршруты" kicker="Шесть дней — шесть настроений">
          Каждый маршрут — по порядку, с остановками на еду. Кнопка «Весь маршрут» откроет его целиком в Google Maps.
        </SectionHead>
        <div className="rt-tabs" role="tablist" aria-label="Маршруты">
          {routes.map((x) => <button key={x.id} role="tab" aria-selected={x.id === id} className="chip" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{x.title}</button>)}
        </div>
        <div className="rt" role="tabpanel" aria-label={r.title}>
          <div>
            <h3 className="display">{r.title}</h3>
            <p className="lead">{r.lead}</p>
            <div className="rt-meta">
              <p><Clock size={16} aria-hidden /> {r.duration}</p>
              <p><TrainFront size={16} aria-hidden /> {r.transport}</p>
              <p><Utensils size={16} aria-hidden /> Остановок на еду: {r.stops.filter((s) => s.food).length}</p>
            </div>
            <a className="btn btn-solid" href={dirUrl(r.stops.map((s) => s.query))} target="_blank" rel="noopener noreferrer"><RouteIcon size={16} aria-hidden /> Весь маршрут в Google Maps</a>
          </div>
          <ol className="rt-list">
            {r.stops.map((s) => (
              <li key={s.name} className={s.food ? "food" : ""}>
                <div>
                  <h4>{s.name} {s.food && <span className="rt-food">еда</span>}</h4>
                  {s.tip && <p>{s.tip}</p>}
                  <MapLinks q={s.query + " Seoul"} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
