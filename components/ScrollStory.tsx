"use client";
/**
 * Вступление. Фото разрезано на три реальных куска (left / center / right),
 * которые в покое складываются в исходный кадр без швов. При скролле
 * боковые панели расходятся, как двери, а центр — улица — приближается.
 * Никаких полупрозрачных копий одного кадра, размытия и бликов:
 * только transform и opacity, по одному движению за раз.
 */
import { asset } from "@/lib/asset";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, MapPin } from "lucide-react";

// Фазы (px прокрутки внутри сцены)
const P = { title: 500, doors: 1300, districts: 2400, saved: 3100, end: 3400 };

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const DISTRICTS = [
  { name: "MYEONGDONG", ru: "Мёндон", ko: "명동", text: "Неон, косметика и уличная еда до ночи", img: "/img/myeongdong.webp", href: "/districts/#district-myeongdong" },
  { name: "SEONGSU", ru: "Сонсу", ko: "성수", text: "Фабрики, ставшие кофейнями и поп-апами", img: "/img/seongsu.webp", href: "/districts/#district-seongsu" },
  { name: "HONGDAE", ru: "Хондэ", ko: "홍대", text: "Музыка на улицах, винтаж и молодость", img: "/img/hero-sm.webp", href: "/districts/#district-hongdae" },
];
const SAVED = [
  { name: "Shinleedoga", where: "Мапхо · рядом с Хондэ", tag: "Из моего архива", img: null as string | null },
  { name: "House of No.", where: "Самчхон-дон", tag: "Моя рекомендация", img: null },
  { name: "Ханоки Иксон-дона", where: "Чонно", tag: "Редакция", img: "/img/ikseon.webp" },
  { name: "Рынок Кванджан", where: "Чонно", tag: "Редакция", img: "/img/gwangjang.webp" },
];

export default function ScrollStory() {
  const root = useRef<HTMLElement>(null);
  const el = useRef<Record<string, HTMLElement | null>>({});
  const set = (k: string) => (n: HTMLElement | null) => { el.current[k] = n; };
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const R = root.current!, E = el.current;
    let target = 0, cur = 0, raf = 0, running = false, px = 0, tx = 0;
    const st = (k: string, tf: string | null, o?: number) => {
      const n = E[k]; if (!n) return;
      if (tf !== null) n.style.transform = tf;
      if (o !== undefined) { n.style.opacity = String(o); n.style.visibility = o < 0.01 ? "hidden" : "visible"; }
    };
    const read = () => { target = clamp(-R.getBoundingClientRect().top, 0, P.end); };

    const frame = () => {
      cur += (target - cur) * 0.12;
      px += (tx - px) * 0.08;
      if (Math.abs(target - cur) < 0.2) cur = target;
      const s = cur;

      // 1. Заголовок уходит вверх, кадр чуть приближается
      const t1 = ease(range(s, 0, P.title));
      st("title", `translate3d(0,${-t1 * 18}vh,0)`, 1 - t1);
      st("cue", null, 1 - range(s, 0, 120));

      // 2. Двери: боковые панели расходятся, улица приближается
      const t2 = inOut(range(s, P.title - 100, P.doors));
      const zoom = 1 + t1 * 0.05;
      st("frame", `translate(-50%,-50%) scale(${zoom})`);
      st("left", `translate3d(${-t2 * 105}%,0,0)`);
      st("right", `translate3d(${t2 * 105}%,0,0)`);
      st("center", `translate3d(${px * 6}px,0,0) scale(${1 + t2 * 0.55})`);
      const dark = range(s, P.doors - 350, P.doors + 50);
      st("dim", null, dark * 0.78);
      const t3 = ease(range(s, P.doors - 250, P.doors + 50));
      const out2 = range(s, P.doors + 250, P.doors + 420);
      st("intro", `translate3d(0,${(1 - t3) * 30}px,0)`, t3 * (1 - out2));
      // кадр уходит в темноту перед районами
      st("photo", null, 1 - range(s, P.doors + 300, P.doors + 480));

      // 3. Районы — строго по одному, без наложения
      const span = (P.districts - (P.doors + 420)) / DISTRICTS.length;
      DISTRICTS.forEach((_, i) => {
        const a = P.doors + 420 + i * span;
        const tin = ease(range(s, a, a + span * 0.3));
        const tout = range(s, a + span * 0.78, a + span);
        st("d" + i, null, tin * (1 - tout));
        st("d" + i + "p", `scale(${1.08 - tin * 0.08})`);
        st("d" + i + "t", `translate3d(0,${(1 - tin) * 30}px,0)`);
      });
      const dp = range(s, P.doors + 420, P.districts);
      st("dbar", `scaleX(${dp})`, dp > 0 && dp < 1 ? 1 : 0);

      // 4. Сохранённые места
      const t4 = range(s, P.districts, P.saved);
      st("saved", null, t4 > 0 ? 1 : 0);
      E.saved?.querySelectorAll<HTMLElement>("[data-card]").forEach((n, i) => {
        const t = ease(range(s, P.districts + i * 90, P.districts + 300 + i * 90));
        n.style.opacity = String(t); n.style.transform = `translate3d(0,${(1 - t) * 40}px,0)`;
      });
      st("savedTitle", null, ease(range(s, P.districts - 40, P.districts + 200)));

      if (Math.abs(target - cur) > 0.1 || Math.abs(tx - px) > 0.002) raf = requestAnimationFrame(frame);
      else running = false;
    };
    const kick = () => { if (!running) { running = true; raf = requestAnimationFrame(frame); } };
    const onScroll = () => { read(); kick(); };
    const onMove = (e: PointerEvent) => { if (e.pointerType === "mouse") { tx = e.clientX / window.innerWidth - 0.5; kick(); } };
    read(); cur = target; kick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { cancelAnimationFrame(raf); window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); window.removeEventListener("pointermove", onMove); };
  }, [reduced]);

  return (
    <section ref={root} className={reduced ? "st st-static" : "st"} aria-label="Вступление">
      <style>{CSS}</style>
      <div className="st-stage">
        <div ref={set("photo")} className="st-photo">
          <div ref={set("frame")} className="st-frame">
            <div ref={set("center")} className="st-p st-c"><img src={asset("/img/hero-center.webp")} alt="Ночная улица Сеула: неоновые вывески и прохожие" fetchPriority="high" /></div>
            <div ref={set("left")} className="st-p st-l"><img src={asset("/img/hero-left.webp")} alt="" fetchPriority="high" /></div>
            <div ref={set("right")} className="st-p st-r"><img src={asset("/img/hero-right.webp")} alt="" fetchPriority="high" /></div>
          </div>
          <div ref={set("dim")} className="st-dim" aria-hidden />
          <div className="st-vig" aria-hidden />
        </div>

        <div ref={set("title")} className="st-title">
          <h1 className="display">SEOUL</h1>
          <p>Город, в который хочется возвращаться</p>
        </div>
        <div ref={set("cue")} className="st-cue"><ArrowDown size={16} aria-hidden /> Листайте</div>

        <div ref={set("intro")} className="st-intro wrap">
          <p className="kicker">서울 · Личный путеводитель</p>
          <h2 className="display">Шестисотлетние дворцы и кофейни, открывшиеся на прошлой неделе.</h2>
          <p className="lead">Районы, еда, маршруты и места, которые я сохранила для себя. С честными пометками: где мой личный опыт, а где проверенная информация.</p>
        </div>

        <div className="st-dist">
          <div className="st-bar"><span ref={set("dbar")} /></div>
          {DISTRICTS.map((d, i) => (
            <div key={d.name} ref={set("d" + i)} className="st-d">
              <div className="st-dp"><img ref={set("d" + i + "p")} src={asset(d.img)} alt={`${d.ru}: атмосфера района`} loading="lazy" /></div>
              <div ref={set("d" + i + "t")} className="st-dt wrap">
                <p className="kicker">Район {i + 1} из 3 · <span className="ko">{d.ko}</span></p>
                <h2 className="display">{d.name}</h2>
                <p>{d.ru} — {d.text}</p>
                <Link href={d.href} className="btn btn-sm">Открыть район</Link>
              </div>
            </div>
          ))}
        </div>

        <div ref={set("saved")} className="st-saved wrap">
          <h2 ref={set("savedTitle")} className="display">Места, которые я сохранила</h2>
          <div className="st-grid">
            {SAVED.map((c) => (
              <Link key={c.name} data-card href="/places/" className="st-card">
                {c.img ? <img src={asset(c.img)} alt="" loading="lazy" /> : <div className="st-blank"><MapPin aria-hidden /></div>}
                <span className={c.tag === "Редакция" ? "tag tag-editorial" : "tag tag-personal"}>{c.tag}</span>
                <strong>{c.name}</strong>
                <small>{c.where}</small>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const CSS = `
.st{position:relative;height:calc(${P.end}px + 100svh);background:var(--color-ink)}
.st-stage{position:sticky;top:0;height:100svh;overflow:hidden}
.st-photo{position:absolute;inset:0;background:var(--color-ink)}
.st-frame{position:absolute;left:50%;top:50%;width:max(100vw,150.03svh);height:max(100svh,66.65vw);transform:translate(-50%,-50%);will-change:transform}
.st-p{position:absolute;top:0;bottom:0;will-change:transform;overflow:hidden}
.st-p img{width:100%;height:100%;object-fit:fill;display:block}
.st-l{left:0;width:calc(34% + 1px);box-shadow:12px 0 40px #000c}
.st-c{left:34%;width:32%;transform-origin:50% 62%}
.st-r{left:66%;width:34%;box-shadow:-12px 0 40px #000c}
.st-dim{position:absolute;inset:0;background:var(--color-ink);opacity:0}
.st-vig{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,#080a09b3 0%,transparent 18%,transparent 62%,#080a09 100%)}
.st-title{position:absolute;inset:0;display:grid;place-content:center;text-align:center;pointer-events:none;padding:16px;will-change:transform,opacity}
.st-title h1{font-size:clamp(96px,24vw,380px);margin:0;line-height:.85;text-shadow:0 4px 60px #000a}
.st-title p{margin:12px 0 0;font-family:var(--font-display);font-style:italic;font-size:clamp(18px,2.2vw,26px);text-shadow:0 2px 20px #000}
.st-cue{position:absolute;left:50%;bottom:28px;translate:-50% 0;display:flex;gap:8px;align-items:center;font-size:13px;color:#d9d4ca}
.st-intro{position:absolute;left:0;right:0;bottom:clamp(48px,12vh,140px);opacity:0;visibility:hidden}
.st-intro h2{font-size:clamp(36px,5.6vw,80px);margin:12px 0 20px;max-width:15ch}
.st-dist{position:absolute;inset:0;pointer-events:none}
.st-bar{position:absolute;left:16px;right:16px;top:76px;height:2px}
.st-bar span{display:block;height:100%;background:var(--color-neon);transform-origin:0 50%;transform:scaleX(0);opacity:0}
.st-d{position:absolute;inset:0;opacity:0;visibility:hidden;pointer-events:auto}
.st-dp{position:absolute;inset:0;overflow:hidden}
.st-dp img{width:100%;height:100%;object-fit:cover;will-change:transform}
.st-dp::after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#080a09f0 0%,#080a0999 35%,#080a0933 70%,#080a0980 100%)}
.st-dt{position:absolute;left:0;right:0;bottom:clamp(40px,10vh,110px)}
.st-dt h2{font-size:clamp(54px,11vw,180px);margin:6px 0 10px;line-height:.9;overflow-wrap:anywhere}
.st-dt p{margin:0 0 16px;font-size:clamp(16px,1.6vw,20px);color:#e8e2d7}
.st-saved{position:absolute;left:0;right:0;top:50%;translate:0 -46%;opacity:0;visibility:hidden}
.st-saved h2{font-size:clamp(40px,6vw,92px);margin:0 0 clamp(20px,4vh,40px);max-width:14ch}
.st-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.st-card{display:flex;flex-direction:column;gap:8px;text-decoration:none;background:#101211;border:1px solid #ffffff1a;padding:12px 12px 16px;opacity:0;transition:border-color .3s}
.st-card:hover{border-color:#ffffff59}
.st-card img,.st-blank{width:100%;aspect-ratio:4/3;object-fit:cover}
.st-blank{display:grid;place-items:center;background:radial-gradient(circle at 30% 30%,#ff3d7f33,#101211 70%);color:var(--color-neon)}
.st-card .tag{align-self:flex-start}
.st-card strong{font-family:var(--font-display);font-size:26px;font-weight:500;line-height:1.05}
.st-card small{color:var(--color-mute)}
@media(max-width:760px){.st-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.st-card{padding:8px 8px 12px}.st-card strong{font-size:19px}.st-dt h2{font-size:12.5vw}}
@media(max-width:760px) and (max-height:720px){.st-card small{display:none}}
.st-static{height:auto}.st-static .st-stage{position:relative;height:auto;overflow:visible}
.st-static .st-photo{position:relative;height:100svh}
.st-static .st-title{height:100svh;top:0}
.st-static .st-intro,.st-static .st-saved,.st-static .st-d,.st-static .st-card{position:relative;opacity:1;visibility:visible;translate:none;inset:auto}
.st-static .st-dist{position:relative}.st-static .st-d{height:80svh}.st-static .st-cue,.st-static .st-bar{display:none}
.st-static .st-intro,.st-static .st-saved{padding-block:64px}
`;
