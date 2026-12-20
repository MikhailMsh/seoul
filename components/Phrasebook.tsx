"use client";
import { useEffect, useState } from "react";
import { Copy, Volume2, Search, Plus, Minus, Check } from "lucide-react";
import { phrases, phraseCats } from "@/data/phrases";
import { copyText } from "@/lib/util";
import { SectionHead } from "./ui";

export default function Phrasebook() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<Record<string, boolean>>({ basic: true });
  const [copied, setCopied] = useState("");
  const [tts, setTts] = useState(false);
  useEffect(() => { setTts(typeof window !== "undefined" && "speechSynthesis" in window); }, []);

  const speak = (t: string) => {
    try {
      const u = new SpeechSynthesisUtterance(t);
      u.lang = "ko-KR"; u.rate = 0.85;
      const v = speechSynthesis.getVoices().find((v) => v.lang.startsWith("ko"));
      if (v) u.voice = v;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch {}
  };
  const s = q.trim().toLowerCase();
  const match = (p: (typeof phrases)[number]) => !s || [p.ko, p.tr, p.ru].join(" ").toLowerCase().includes(s);

  return (
    <section className="section">
      <style>{`
      .pb-search{position:relative;margin-bottom:20px;max-width:560px}.pb-search svg{position:absolute;left:14px;top:15px;color:var(--color-mute)}.pb-search .field{padding-left:42px}
      .pb-g{border-top:1px solid #ffffff1f}.pb-g:last-child{border-bottom:1px solid #ffffff1f}
      .pb-h{width:100%;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:18px 0;background:none;border:0;cursor:pointer;text-align:left}
      .pb-h .display{font-size:clamp(28px,3.6vw,44px)}
      .pb-row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1.2fr) auto;gap:8px 20px;align-items:center;padding:14px 0;border-top:1px solid #ffffff0f}
      .pb-ko{font-size:22px;color:var(--color-cream)}
      .pb-tr{color:var(--color-neon);font-style:italic}
      .pb-ru{color:#d9d4ca}
      .pb-btns{display:flex;gap:6px}
      @media(max-width:700px){.pb-row{grid-template-columns:minmax(0,1fr) auto}.pb-tr,.pb-ru{grid-column:1}.pb-btns{grid-column:2;grid-row:1/4;flex-direction:column}}
      `}</style>
      <div className="wrap">
        <SectionHead num="09" title="Корейский разговорник" kicker="Минимум, который работает">
          Корейцы очень ценят даже пару слов на их языке. Кнопка с динамиком произносит фразу голосом вашего устройства{tts ? "" : " (в этом браузере озвучка недоступна)"}; «Копировать» — чтобы показать фразу на экране или вставить в Papago.
        </SectionHead>
        <div className="pb-search">
          <Search size={18} aria-hidden />
          <input className="field" type="search" id="pb-q" placeholder="Найти фразу: «счёт», «туалет», 얼마…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Поиск по разговорнику" />
        </div>
        {phraseCats.map((c) => {
          const items = phrases.filter((p) => p.cat === c.id && match(p));
          if (!items.length) return null;
          const on = s ? true : !!open[c.id];
          return (
            <div key={c.id} className={`pb-g ${on ? "acc-open" : ""}`}>
              <h3 style={{ margin: 0 }}>
                <button className="pb-h" aria-expanded={on} onClick={() => setOpen({ ...open, [c.id]: !open[c.id] })}>
                  <span className="display">{c.label} <small className="kicker">{items.length}</small></span>
                  {on ? <Minus aria-hidden /> : <Plus aria-hidden />}
                </button>
              </h3>
              <div className="acc-body"><div>
                {items.map((p) => (
                  <div key={p.ko} className="pb-row">
                    <span className="ko pb-ko" lang="ko">{p.ko}</span>
                    <span className="pb-tr">{p.tr}</span>
                    <span className="pb-ru">{p.ru}</span>
                    <span className="pb-btns">
                      {tts && <button className="btn btn-sm" onClick={() => speak(p.ko)} aria-label={`Произнести: ${p.ru}`}><Volume2 size={15} aria-hidden /></button>}
                      <button className="btn btn-sm" onClick={async () => { if (await copyText(p.ko)) { setCopied(p.ko); setTimeout(() => setCopied(""), 1500); } }} aria-label={`Копировать: ${p.ru}`}>
                        {copied === p.ko ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
                      </button>
                    </span>
                  </div>
                ))}
              </div></div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
