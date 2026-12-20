"use client";
import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { ART } from "./NeonArt";

// Вопросы о бытовой Корее. Ответы — общеизвестные правила и факты.
const Q: { q: string; a: string[]; ok: number; why: string }[] = [
  { q: "Нужно ли оставлять чаевые в корейском кафе?", a: ["Да, 10%", "Нет, это не принято", "Только наличными"], ok: 1, why: "Чаевые в Корее не приняты. Цена в меню окончательная." },
  { q: "Что делать с картой T-money на выходе из метро?", a: ["Ничего", "Приложить к турникету", "Отдать контролёру"], ok: 1, why: "Карту прикладывают и на входе, и на выходе: от этого зависит тариф и бесплатная пересадка." },
  { q: "Какое приложение лучше прокладывает пешие маршруты в Сеуле?", a: ["Google Maps", "Naver Map", "Apple Maps"], ok: 1, why: "Google Maps в Корее не строит пешеходные маршруты. Naver Map и KakaoMap строят." },
  { q: "Какие розетки в Корее?", a: ["Как в Европе, 220 В", "Как в США, 110 В", "Как в Великобритании"], ok: 0, why: "Типы C и F, 220 В. Европейская вилка подходит без переходника." },
  { q: "Можно ли воткнуть палочки вертикально в рис?", a: ["Да, так удобнее", "Лучше не надо", "Только в ресторане"], ok: 1, why: "Так ставят палочки в поминальную еду. Кладите их на стол или на подставку." },
  { q: "Вы пьёте со старшим. Как правильно налить ему соджу?", a: ["Одной рукой", "Двумя руками", "Пусть наливает себе сам"], ok: 1, why: "Старшим наливают двумя руками или придерживая локоть второй рукой." },
  { q: "Где искать урну на улице Сеула?", a: ["На каждом углу", "Их мало, мусор часто несут с собой", "Только в метро"], ok: 1, why: "Урн на улицах мало. Мусор выбрасывают в магазинах у дома, на станциях или уносят с собой." },
  { q: "Что значит «24시» на вывеске?", a: ["Открыто круглосуточно", "24 места", "Скидка 24%"], ok: 0, why: "«시» значит «час». Такие вывески видно даже на фото с главной." },
];

export default function Quiz() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const done = i >= Q.length;
  const cur = Q[i];

  const choose = (k: number) => { if (pick !== null) return; setPick(k); if (k === cur.ok) setScore(score + 1); };
  const next = () => { setPick(null); setI(i + 1); };
  const reset = () => { setI(0); setPick(null); setScore(0); };

  return (
    <section className="section">
      <style>{CSS}</style>
      <div className="wrap qz">
        <div className="qz-art" aria-hidden>{ART.quiz}</div>
        <div>
          <h1 className="sec-title">Проверь себя</h1>
          {!done ? (
            <div className="qz-card" aria-live="polite">
              <p className="kicker">Вопрос {i + 1} из {Q.length}</p>
              <div className="qz-bar"><span style={{ width: `${(i / Q.length) * 100}%` }} /></div>
              <h2>{cur.q}</h2>
              <div className="qz-opts">
                {cur.a.map((a, k) => {
                  const state = pick === null ? "" : k === cur.ok ? "ok" : k === pick ? "bad" : "dim";
                  return <button key={a} className={`qz-opt ${state}`} onClick={() => choose(k)} disabled={pick !== null}>{a}</button>;
                })}
              </div>
              {pick !== null && (
                <div className="qz-why">
                  <p><b>{pick === cur.ok ? "Верно." : "Не совсем."}</b> {cur.why}</p>
                  <button className="btn btn-solid" onClick={next} autoFocus>{i + 1 < Q.length ? "Следующий вопрос" : "Результат"}</button>
                </div>
              )}
            </div>
          ) : (
            <div className="qz-card">
              <p className="qz-score display">{score} из {Q.length}</p>
              <p className="lead">{score >= 7 ? "Вы готовы к Сеулу." : score >= 4 ? "Почти готовы. Загляните в раздел «Перед поездкой»." : "Самое время прочитать «Перед поездкой» и разговорник."}</p>
              <button className="btn" onClick={reset}><RotateCcw size={16} aria-hidden /> Пройти ещё раз</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

const CSS = `
.qz{display:grid;grid-template-columns:minmax(0,1fr);gap:32px;align-items:start}
@media(min-width:900px){.qz{grid-template-columns:minmax(0,4fr) minmax(0,7fr)}}
.qz-art{background:#1c120a;padding:24px;display:grid;place-items:center}
.qz-art .neon-art{max-width:340px}
@media(max-width:899px){.qz-art{order:2}.qz-art .neon-art{max-width:200px}}
.qz-card{margin-top:24px;max-width:640px}
.qz-bar{height:2px;background:#ffffff1f;margin:8px 0 24px}.qz-bar span{display:block;height:100%;background:#ff8a3d;transition:width .4s}
.qz-card h2{font:500 clamp(28px,3.2vw,40px)/1.1 var(--font-display);margin:0 0 20px}
.qz-opts{display:grid;gap:8px}
.qz-opt{text-align:left;min-height:56px;padding:14px 18px;background:#ffffff08;border:1px solid #ffffff1f;cursor:pointer;font-size:17px;transition:background .2s,border-color .2s}
.qz-opt:hover:not(:disabled){border-color:#ffffff66}
.qz-opt.ok{border-color:var(--color-acid);background:#3dffa214}
.qz-opt.bad{border-color:#ff5a4d;background:#ff5a4d14}
.qz-opt.dim{opacity:.45}
.qz-opt:disabled{cursor:default;color:var(--color-cream)}
.qz-why{margin-top:20px}.qz-why p{color:#d9d4ca;margin:0 0 16px}
.qz-score{font-size:clamp(64px,10vw,120px);margin:0;color:#ff8a3d;line-height:1}
`;
