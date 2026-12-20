"use client";
/**
 * Вступление. Кадр остаётся цельным: внизу лежит та же фотография,
 * но «выключенная» (темнее и бледнее). Поверх неё — светлые слои того же
 * снимка с мягкими масками: левые вывески, правые вывески, центр улицы.
 * В покое они точно совпадают с основой, поэтому кадр выглядит как оригинал.
 * При прокрутке камера «входит» в улицу: вывески расходятся к краям домов
 * и гаснут, центр приближается, город уходит в темноту следующего раздела.
 */
import { useEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { asset } from "@/lib/asset";

const END = 1700; // длина сцены в px прокрутки

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const inOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

// Мягкие маски светлых слоёв (в процентах кадра)
const MASKS = {
  left: "radial-gradient(ellipse 30% 62% at 15% 42%, #000 48%, transparent 78%)",
  right: "radial-gradient(ellipse 27% 56% at 85% 36%, #000 48%, transparent 78%)",
  street: "radial-gradient(ellipse 30% 62% at 50% 66%, #000 46%, transparent 80%)",
};

export default function ScrollStory() {
  const root = useRef<HTMLElement>(null);
  const el = useRef<Record<string, HTMLElement | null>>({});
  const set = (k: string) => (n: HTMLElement | null) => { el.current[k] = n; };
  const [reduced, setReduced] = useState(false);

  useEffect(() => { setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  useEffect(() => {
    if (reduced) return;
    const R = root.current!, E = el.current;
    let target = 0, cur = 0, raf = 0, running = false, px = 0, py = 0, tx = 0, ty = 0;
    const st = (k: string, tf: string | null, o?: number) => {
      const n = E[k]; if (!n) return;
      if (tf !== null) n.style.transform = tf;
      if (o !== undefined) n.style.opacity = String(o);
    };
    const read = () => { target = clamp(-R.getBoundingClientRect().top, 0, END); };
    const frame = () => {
      cur += (target - cur) * 0.1;
      px += (tx - px) * 0.06; py += (ty - py) * 0.06;
      if (Math.abs(target - cur) < 0.2) cur = target;
      const s = cur, mx = px * 10, my = py * 6;

      // камера: общий наезд
      const cam = 1 + ease(range(s, 0, END)) * 0.16;
      st("base", `translate3d(${-mx * 0.3}px,${-my * 0.3}px,0) scale(${cam})`);
      // 1. полный светлый кадр гаснет по краям → остаются вывески и улица
      st("full", `translate3d(${-mx * 0.3}px,${-my * 0.3}px,0) scale(${cam})`, 1 - inOut(range(s, 60, 520)));
      // 2. вывески уходят к краям домов и гаснут
      const sign = inOut(range(s, 380, 1150));
      st("left", `translate3d(${-sign * 9 - mx * 0.09}vw,${-sign * 2}vh,0) scale(${cam + sign * 0.14})`, 1 - range(s, 700, 1150));
      st("right", `translate3d(${sign * 9 - mx * 0.09}vw,${-sign * 2}vh,0) scale(${cam + sign * 0.14})`, 1 - range(s, 700, 1150));
      // 3. улица приближается, потом тоже уходит в ночь
      const walk = inOut(range(s, 300, 1500));
      st("street", `translate3d(${-mx * 0.5}px,${walk * 3}vh,0) scale(${cam + walk * 0.32})`, 1 - range(s, 1150, 1560));
      // общий уход в темноту следующего раздела
      st("night", null, inOut(range(s, 1050, 1650)) * 0.9);

      // титул
      const t1 = ease(range(s, 0, 560));
      st("title", `translate3d(0,${-t1 * 8}vh,0)`, 1 - range(s, 120, 560));
      st("cue", null, 1 - range(s, 0, 140));
      // короткое редакционное вступление
      const ti = ease(range(s, 620, 980)), to = range(s, 1250, 1520);
      st("scrim", null, ti * (1 - to));
      st("intro", `translate3d(0,${(1 - ti) * 24 - to * 20}px,0)`, ti * (1 - to));

      if (Math.abs(target - cur) > 0.1 || Math.abs(tx - px) > 0.002 || Math.abs(ty - py) > 0.002) raf = requestAnimationFrame(frame);
      else running = false;
    };
    const kick = () => { if (!running) { running = true; raf = requestAnimationFrame(frame); } };
    const onScroll = () => { read(); kick(); };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX / window.innerWidth - 0.5; ty = e.clientY / window.innerHeight - 0.5; kick();
    };
    read(); cur = target; kick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); window.removeEventListener("pointermove", onMove); };
  }, [reduced]);

  const layer = (k: string, src: string, srcSm: string, mask?: string, alt = "") => (
    <div ref={set(k)} className="hs-layer" style={mask ? { WebkitMaskImage: mask, maskImage: mask } : undefined}>
      <picture>
        <source media="(max-width: 760px)" srcSet={asset(srcSm)} />
        <img src={asset(src)} alt={alt} aria-hidden={alt ? undefined : true} fetchPriority="high" decoding="async" />
      </picture>
    </div>
  );

  return (
    <section ref={root} className={reduced ? "hs hs-static" : "hs"} aria-label="Сеул">
      <style>{CSS}</style>
      <div className="hs-stage">
        {layer("base", "/img/hero-dark.webp", "/img/hero-dark-sm.webp")}
        {layer("street", "/img/hero.webp", "/img/hero-sm.webp", MASKS.street)}
        {layer("left", "/img/hero.webp", "/img/hero-sm.webp", MASKS.left)}
        {layer("right", "/img/hero.webp", "/img/hero-sm.webp", MASKS.right)}
        {layer("full", "/img/hero.webp", "/img/hero-sm.webp", undefined, "Ночная улица Сеула: неоновые вывески, прохожие и курьер на мопеде")}
        <div className="hs-shade" aria-hidden />
        <div ref={set("night")} className="hs-night" aria-hidden />
        <div ref={set("scrim")} className="hs-scrim" aria-hidden />

        <div ref={set("title")} className="hs-title wrap">
          <p className="hs-kicker"><span className="ko">서울</span>Путеводитель по Сеулу</p>
          <h1>SEOUL</h1>
        </div>
        <div ref={set("cue")} className="hs-cue"><ArrowDown size={16} aria-hidden /> Листайте</div>

        <div ref={set("intro")} className="hs-intro wrap">
          <h2 className="display">Шестисотлетние дворцы и кофейни, открывшиеся на прошлой неделе.</h2>
          <p className="lead">Районы, еда, наши сохранённые места и всё, что пригодится в дороге.</p>
        </div>
      </div>
    </section>
  );
}

const CSS = `
.hs{position:relative;height:calc(${END}px + 100svh);background:var(--color-ink)}
.hs-stage{position:sticky;top:0;height:100svh;overflow:hidden;isolation:isolate}
.hs-layer{position:absolute;inset:0;will-change:transform,opacity;transform-origin:50% 62%}
.hs-layer img{width:100%;height:100%;object-fit:cover;object-position:50% 55%}
.hs-shade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,#080a09b3 0%,#080a0900 22%,#080a0900 45%,#080a09cc 78%,#080a09 100%)}
.hs-scrim{position:absolute;inset:0;opacity:0;pointer-events:none;background:linear-gradient(90deg,#080a09e6 0%,#080a09b3 40%,#080a0900 75%),linear-gradient(0deg,#080a09cc,#080a0900 60%)}
.hs-night{position:absolute;inset:0;background:var(--color-ink);opacity:0;pointer-events:none}
.hs-title{position:absolute;left:0;right:0;bottom:clamp(56px,11vh,120px);will-change:transform,opacity}
.hs-title h1{margin:0;font:800 clamp(88px,21vw,340px)/.8 var(--font-sans);letter-spacing:-.055em;color:var(--color-cream);margin-left:-.05em}
.hs-kicker{display:flex;gap:14px;align-items:baseline;margin:0 0 clamp(10px,2vw,22px);font-size:clamp(15px,1.5vw,19px);font-weight:600;color:var(--color-cream)}
.hs-kicker .ko{color:var(--color-neon);font-weight:700}
.hs-cue{position:absolute;right:clamp(16px,4vw,40px);bottom:28px;display:flex;gap:8px;align-items:center;font-size:13px;color:#d9d4ca}
.hs-intro{position:absolute;left:0;right:0;bottom:clamp(56px,14vh,150px);opacity:0}
.hs-intro h2{font-size:clamp(34px,5vw,68px);margin:0 0 18px;max-width:16ch;line-height:1}
.hs-static{height:auto}.hs-static .hs-stage{position:relative;height:100svh}
.hs-static .hs-intro,.hs-static .hs-scrim{display:none}
@media(max-width:760px){.hs-cue{display:none}}
`;
