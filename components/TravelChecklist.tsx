"use client";
import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { checklist, prices, seasons, transport } from "@/data/guide";
import { useStored } from "@/lib/util";
import { SectionHead } from "./ui";

const CUR = [
  { id: "RUB", label: "₽ рубль" }, { id: "USD", label: "$ доллар" }, { id: "EUR", label: "€ евро" }, { id: "UZS", label: "сум" }, { id: "KZT", label: "₸ тенге" },
];
const fmt = (n: number, d = 0) => (isFinite(n) ? n.toLocaleString("ru-RU", { maximumFractionDigits: d }) : "—");

export default function TravelChecklist() {
  const [done, setDone] = useStored<string[]>("seoul.checklist", []);
  const [rates, setRates] = useStored<Record<string, string>>("seoul.rates", {});
  const [cur, setCur] = useStored<string>("seoul.cur", "RUB");
  const [krw, setKrw] = useState("10000");
  const rate = parseFloat((rates[cur] || "").replace(",", "."));
  const k = parseFloat(krw.replace(/\s/g, "").replace(",", "."));
  const pct = Math.round((done.length / checklist.length) * 100);

  return (
    <section className="section">
      <style>{`
      .tl{display:grid;grid-template-columns:minmax(0,1fr);gap:24px}
      @media(min-width:960px){.tl{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
      .tl-box{background:var(--color-coal);border:1px solid #ffffff14;padding:clamp(20px,3vw,32px)}
      .tl-box h3{font-family:var(--font-display);font-weight:500;font-size:clamp(30px,3vw,42px);margin:0 0 6px;line-height:1}
      .tl-bar{height:4px;background:#ffffff1a;margin:14px 0 8px}.tl-bar span{display:block;height:100%;background:var(--color-acid);transition:width .4s}
      .tl-ck{list-style:none;padding:0;margin:0}
      .tl-ck label{display:grid;grid-template-columns:28px minmax(0,1fr);gap:12px;padding:10px 0;border-top:1px solid #ffffff0f;cursor:pointer;min-height:44px}
      .tl-ck input{appearance:none;width:24px;height:24px;border:1px solid #ffffff4d;display:grid;place-items:center;margin:0;cursor:pointer}
      .tl-ck input:checked{background:var(--color-acid);border-color:var(--color-acid)}
      .tl-ck input:checked + span{color:var(--color-mute);text-decoration:line-through}
      .tl-ck small{display:block;color:var(--color-mute);text-decoration:none}
      .tl-ck .ic{position:absolute;pointer-events:none;color:var(--color-ink)}
      .tl-tab{width:100%;border-collapse:collapse;font-size:15px}.tl-tab td{padding:9px 0;border-top:1px solid #ffffff0f;vertical-align:top}.tl-tab td:last-child{text-align:right;white-space:nowrap;padding-left:12px;color:var(--color-volt)}
      .tl-conv{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px;margin:14px 0}
      .tl-conv label{font-size:13px;color:var(--color-mute);display:grid;gap:6px}
      .tl-out{font-family:var(--font-display);font-size:clamp(36px,4vw,54px);line-height:1;margin:10px 0}
      .tl-seasons{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(220px,100%),1fr));gap:20px}
      .tl-seasons h4{font-family:var(--font-display);font-weight:500;font-size:30px;margin:0}
      .tl-seasons p{margin:6px 0 0;color:#d9d4ca;font-size:15px}
      .tl-tr{display:grid;gap:14px}.tl-tr h4{margin:0;font-size:16px;color:var(--color-acid)}.tl-tr p{margin:2px 0 0;color:#d9d4ca;font-size:15px}
      `}</style>
      <div className="wrap">
        <SectionHead num="11" title="В дорогу" kicker="Практичные инструменты">
          Чек-лист и курсы сохраняются в вашем браузере. Живых курсов валют и погоды здесь нет специально — они быстро устаревают, поэтому курс вы вводите сами из банка или приложения.
        </SectionHead>

        <div className="tl">
          <div className="tl-box reveal" id="checklist">
            <h3>Перед поездкой</h3>
            <div className="tl-bar" aria-hidden><span style={{ width: pct + "%" }} /></div>
            <p className="kicker" style={{ margin: "0 0 10px", display: "flex", justifyContent: "space-between", gap: 8 }}>
              <span>Готово {done.length} из {checklist.length}</span>
              {done.length > 0 && <button className="btn btn-sm" onClick={() => setDone([])}><RotateCcw size={14} aria-hidden /> Сбросить</button>}
            </p>
            <ul className="tl-ck">
              {checklist.map((c) => {
                const on = done.includes(c.id);
                return (
                  <li key={c.id}>
                    <label style={{ position: "relative" }}>
                      <input type="checkbox" id={`ck-${c.id}`} checked={on} onChange={() => setDone(on ? done.filter((x) => x !== c.id) : [...done, c.id])} />
                      <span>{c.text}{c.hint && <small>{c.hint}</small>}</span>
                      {on && <Check size={16} className="ic" style={{ left: 4, top: 14 }} aria-hidden />}
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          <div style={{ display: "grid", gap: 24, alignContent: "start" }}>
            <div className="tl-box reveal" id="converter">
              <h3>Конвертер вон</h3>
              <p className="kicker" style={{ margin: 0 }}>Впишите актуальный курс: сколько {CUR.find((c) => c.id === cur)?.label} стоит 1 000 ₩.</p>
              <div className="tl-conv">
                <label>Валюта
                  <select className="field" id="cv-cur" value={cur} onChange={(e) => setCur(e.target.value)}>{CUR.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}</select>
                </label>
                <label>Курс за 1 000 ₩
                  <input className="field" id="cv-rate" inputMode="decimal" placeholder="например, 60" value={rates[cur] || ""} onChange={(e) => setRates({ ...rates, [cur]: e.target.value })} />
                </label>
                <label style={{ gridColumn: "1 / -1" }}>Сумма в вонах
                  <input className="field" id="cv-krw" inputMode="decimal" value={krw} onChange={(e) => setKrw(e.target.value)} />
                </label>
              </div>
              <p className="tl-out" aria-live="polite">{rate > 0 && k >= 0 ? `≈ ${fmt((k / 1000) * rate, cur === "UZS" || cur === "KZT" ? 0 : 2)} ${CUR.find((c) => c.id === cur)?.label.split(" ")[0]}` : "Введите курс"}</p>
              {rate > 0 && <p className="kicker" style={{ margin: 0 }}>Быстро в уме: 10 000 ₩ ≈ {fmt(rate * 10, 0)} · 50 000 ₩ ≈ {fmt(rate * 50, 0)}</p>}
            </div>

            <div className="tl-box reveal" id="prices">
              <h3>Сколько что стоит</h3>
              <p className="kicker" style={{ margin: "0 0 8px" }}>Ориентир по Сеулу 2025–2026; на месте может отличаться.</p>
              <table className="tl-tab"><tbody>{prices.map((p) => <tr key={p.item}><td>{p.item}</td><td>{p.price}</td></tr>)}</tbody></table>
            </div>
          </div>

          <div className="tl-box reveal" style={{ gridColumn: "1 / -1" }} id="seasons">
            <h3 style={{ marginBottom: 20 }}>Когда ехать</h3>
            <div className="tl-seasons">{seasons.map((s) => <div key={s.name}><h4>{s.name}</h4><p className="kicker" style={{ margin: 0 }}>{s.months}</p><p>{s.text}</p></div>)}</div>
          </div>

          <div className="tl-box reveal" style={{ gridColumn: "1 / -1" }} id="transport">
            <h3 style={{ marginBottom: 20 }}>Как передвигаться</h3>
            <div className="tl-tr" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(260px,100%),1fr))" }}>{transport.map((t) => <div key={t.title}><h4>{t.title}</h4><p>{t.text}</p></div>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
