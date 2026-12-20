"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { Heart, X, MapPin, Navigation } from "lucide-react";
import { gmaps, nmaps, useFavorites } from "@/lib/util";

/** Плавное появление при скролле (IntersectionObserver на всю страницу) */
export function useRevealAll() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    const scan = () => document.querySelectorAll(".reveal:not(.in)").forEach((n) => io.observe(n));
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}

export function SectionHead({ num, title, kicker, children }: { num: string; title: string; kicker?: string; children?: ReactNode }) {
  return (
    <header className="sec-head reveal">
      <div className="sec-num">{num}</div>
      <div>
        {kicker && <p className="kicker" style={{ margin: "0 0 12px" }}>{kicker}</p>}
        <h2 className="sec-title">{title}</h2>
        {children && <div className="lead" style={{ marginTop: 20 }}>{children}</div>}
      </div>
    </header>
  );
}

export function MapLinks({ q, google, small = true }: { q: string; google?: string; small?: boolean }) {
  const c = small ? "btn btn-sm" : "btn";
  return (
    <span style={{ display: "inline-flex", gap: 8, flexWrap: "wrap" }}>
      <a className={c} href={google || gmaps(q)} target="_blank" rel="noopener noreferrer"><MapPin size={14} aria-hidden /> Google Maps</a>
      <a className={c} href={nmaps(q)} target="_blank" rel="noopener noreferrer"><Navigation size={14} aria-hidden /> Naver Map</a>
    </span>
  );
}

export function FavButton({ id, label }: { id: string; label: string }) {
  const [fav, setFav] = useFavorites();
  const on = fav.includes(id);
  return (
    <button
      type="button"
      className="btn btn-sm"
      aria-pressed={on}
      aria-label={on ? `Убрать «${label}» из избранного` : `Сохранить «${label}» в избранное`}
      onClick={() => setFav((f) => (on ? f.filter((x) => x !== id) : [...f, id]))}
      style={on ? { color: "var(--color-neon)", borderColor: "var(--color-neon)" } : undefined}
    >
      <Heart size={14} fill={on ? "currentColor" : "none"} aria-hidden /> {on ? "В избранном" : "В избранное"}
    </button>
  );
}

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>("button, a, input")?.focus();
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; prev?.focus?.(); };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="modal-back" onClick={onClose}>
      <style>{`.modal-back{position:fixed;inset:0;z-index:80;background:#080a09d9;backdrop-filter:blur(6px);display:grid;place-items:center;padding:16px;animation:fade .25s}
      .modal{position:relative;width:min(720px,100%);max-height:88svh;overflow:auto;background:var(--color-coal);border:1px solid #ffffff1f;padding:clamp(20px,4vw,40px)}
      .modal-x{position:absolute;top:10px;right:10px}
      @keyframes fade{from{opacity:0}}`}</style>
      <div ref={ref} className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <button className="btn btn-sm modal-x" onClick={onClose} aria-label="Закрыть"><X size={16} aria-hidden /></button>
        {children}
      </div>
    </div>
  );
}

export function SourceTags({ personal, verified }: { personal: boolean; verified: boolean }) {
  return (
    <span style={{ display: "inline-flex", gap: 6, flexWrap: "wrap" }}>
      <span className={personal ? "tag tag-personal" : "tag tag-editorial"}>{personal ? "Личное" : "Редакция"}</span>
      <span className={verified ? "tag tag-ok" : "tag tag-check"}>{verified ? "Проверено" : "Нужно проверить"}</span>
    </span>
  );
}
