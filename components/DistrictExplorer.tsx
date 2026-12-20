"use client";
import { asset } from "@/lib/asset";
import { useEffect, useState } from "react";
import { Clock, TrainFront, ChevronDown } from "lucide-react";
import { districts } from "@/data/districts";
import { SectionHead, MapLinks, FavButton } from "./ui";

export default function DistrictExplorer() {
  const [open, setOpen] = useState<string | null>("myeongdong");
  useEffect(() => {
    const go = () => { const m = location.hash.match(/^#district-(.+)$/); if (m) { setOpen(m[1]); setTimeout(() => document.getElementById("district-" + m[1])?.scrollIntoView({ block: "start" }), 60); } };
    go(); window.addEventListener("hashchange", go); return () => window.removeEventListener("hashchange", go);
  }, []);
  return (
    <section className="section">
      <style>{CSS}</style>
      <div className="wrap">
        <SectionHead num="01" title="Районы Сеула" kicker="Десять кварталов">
          У каждого района свой ритм и своё лучшее время суток. Внутри: что делать, что есть и как доехать.
        </SectionHead>
        <div className="dl">
          {districts.map((d, i) => {
            const on = open === d.id;
            return (
              <article key={d.id} id={`district-${d.id}`} className={`drow reveal ${on ? "acc-open" : ""}`} style={{ ["--d" as string]: `${(i % 3) * 60}ms` }}>
                <h3 style={{ margin: 0 }}>
                  <button className="dhead" aria-expanded={on} aria-controls={`dp-${d.id}`} onClick={() => setOpen(on ? null : d.id)}>
                    <span className="dnum">{String(i + 1).padStart(2, "0")}</span>
                    <span className="dname display">{d.name.toUpperCase()}</span>
                    <span className="dru">{d.ru} <span className="ko">{d.ko}</span></span>
                    <ChevronDown className="acc-chev" aria-hidden />
                  </button>
                </h3>
                <div id={`dp-${d.id}`} className="acc-body" role="region" aria-label={d.ru}>
                  <div>
                    <div className="dbody">
                      {d.photo && (
                        <figure className="photo dimg">
                          <img src={asset(d.photo)} alt={d.photoCaption || d.ru} loading="lazy" decoding="async" />
                          <figcaption>{d.photoCaption}</figcaption>
                        </figure>
                      )}
                      <div className="dtext">
                        <p className="lead" style={{ marginTop: 0 }}>{d.lead}</p>
                        <div className="dcols">
                          <div><h4>Что делать</h4><ul>{d.todo.map((t) => <li key={t}>{t}</li>)}</ul></div>
                          <div><h4>Что есть</h4><ul>{d.eat.map((t) => <li key={t}>{t}</li>)}</ul></div>
                        </div>
                        <h4>Куда идти</h4>
                        <ul className="dplaces">
                          {d.places.map((p) => (
                            <li key={p.name}>
                              <span>{p.name}{p.note && <small> · {p.note}</small>}</span>
                              <MapLinks q={p.query} />
                            </li>
                          ))}
                        </ul>
                        <div className="dmeta">
                          <p><Clock size={16} aria-hidden /> <b>Когда:</b> {d.bestTime}</p>
                          <p><TrainFront size={16} aria-hidden /> <b>Метро:</b> {d.metro}</p>
                        </div>
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                          <MapLinks q={`${d.name} Seoul`} small={false} />
                          <FavButton id={`district:${d.id}`} label={d.ru} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const CSS = `
.dl{border-bottom:1px solid #ffffff1f}
.drow{border-top:1px solid #ffffff1f}
.dhead{width:100%;display:grid;grid-template-columns:36px minmax(0,1fr) auto 22px;align-items:center;gap:16px;padding:22px 0;background:none;border:0;cursor:pointer;text-align:left;transition:color .3s}
.dhead:hover .dname{color:var(--color-neon)}
.dnum{font-size:13px;color:var(--color-mute)}
.dname{font-size:clamp(30px,5vw,68px);line-height:1;transition:color .3s;overflow-wrap:normal;word-break:normal;hyphens:none}
.dru{color:var(--color-mute);font-size:15px;text-align:right}
.dbody{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(20px,4vw,48px);padding:8px 0 48px}
@media(min-width:900px){.dbody{grid-template-columns:minmax(0,5fr) minmax(0,6fr)}}
.dimg{margin:0;aspect-ratio:4/5;max-height:640px}
@media(max-width:899px){.dimg{aspect-ratio:16/10}}
.dimg figcaption{position:absolute;left:12px;bottom:10px;font-size:12px;color:#ddd;background:#080a09aa;padding:2px 8px}
.dtext h4{font-family:var(--font-display);font-weight:500;font-size:26px;margin:24px 0 10px}
.dtext ul{margin:0;padding-left:18px;color:#d9d4ca}.dtext li{margin:4px 0}
.dcols{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px 32px}
.dplaces{list-style:none;padding:0!important}
.dplaces li{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;padding:10px 0;border-top:1px solid #ffffff14}
.dplaces small{color:var(--color-volt)}
.dmeta{margin:24px 0;display:grid;gap:6px;color:#d9d4ca}
.dmeta p{margin:0;display:flex;gap:8px;align-items:baseline}.dmeta svg{flex:none;translate:0 2px;color:var(--color-acid)}
@media(max-width:600px){.dhead{grid-template-columns:28px minmax(0,1fr) 22px}.dname{font-size:clamp(26px,8.4vw,40px)}.dru{grid-column:2;grid-row:2;text-align:left;margin-top:-6px}.dhead svg{grid-column:3;grid-row:1}}
`;
