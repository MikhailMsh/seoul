"use client";
import { useEffect, useState, useCallback } from "react";
import type { Place, Category } from "@/data/types";

export const gmaps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
export const nmaps = (q: string) => `https://map.naver.com/p/search/${encodeURIComponent(q)}`;
export const placeGoogle = (p: Place) => p.googleUrl || (p.lat && !p.approx ? `https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}` : gmaps(p.query || p.name));

/** localStorage с безопасным фолбэком (в приватном режиме / песочнице хранилища может не быть) */
export function useStored<T>(key: string, initial: T) {
  const [val, setVal] = useState<T>(initial);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setVal(JSON.parse(raw));
    } catch {}
  }, [key]);
  const set = useCallback(
    (v: T | ((p: T) => T)) =>
      setVal((prev) => {
        const next = typeof v === "function" ? (v as (p: T) => T)(prev) : v;
        try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
        try { window.dispatchEvent(new CustomEvent("seoul:store", { detail: { key, value: next } })); } catch {}
        return next;
      }),
    [key],
  );
  // синхронизация между компонентами на одной странице
  useEffect(() => {
    const h = (e: Event) => {
      const d = (e as CustomEvent).detail;
      if (d?.key === key) setVal(d.value);
    };
    window.addEventListener("seoul:store", h);
    return () => window.removeEventListener("seoul:store", h);
  }, [key]);
  return [val, set] as const;
}

export const useFavorites = () => useStored<string[]>("seoul.favorites", []);
export const useImported = () => useStored<Place[]>("seoul.imported", []);

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[c]!);

/* ── Экспорт ───────────────────────────────────────── */
export function toKML(places: Place[], catLabel: (c: Category) => string) {
  const withC = places.filter((p) => p.lat && p.lng);
  const groups = new Map<string, Place[]>();
  withC.forEach((p) => groups.set(p.category, [...(groups.get(p.category) || []), p]));
  const folders = [...groups.entries()]
    .map(([c, ps]) => `  <Folder><name>${esc(catLabel(c as Category))}</name>\n${ps
      .map((p) => `    <Placemark><name>${esc(p.name)}</name><description>${esc([p.description, p.note ? "Заметка: " + p.note : "", p.approx ? "Координаты примерные" : "", placeGoogle(p)].filter(Boolean).join("\n"))}</description><Point><coordinates>${p.lng},${p.lat},0</coordinates></Point></Placemark>`)
      .join("\n")}\n  </Folder>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<kml xmlns="http://www.opengis.net/kml/2.2">\n<Document><name>SEOUL — мои места</name>\n${folders}\n</Document>\n</kml>\n`;
}

export function toCSV(places: Place[], catLabel: (c: Category) => string) {
  const q = (s: unknown) => `"${String(s ?? "").replace(/"/g, '""')}"`;
  const head = ["Название", "Корейское", "Английское", "Район", "Категория", "Источник", "Статус", "Широта", "Долгота", "Координаты примерные", "Описание", "Заметка", "Google Maps", "Naver Maps"];
  const rows = places.map((p) => [p.name, p.nameKo, p.nameEn, p.district, catLabel(p.category), p.source === "personal" ? "Наше место" : "Рекомендация", p.verification === "verified" ? "Проверено" : "Нужно проверить", p.lat, p.lng, p.approx ? "да" : "", p.description, p.note, placeGoogle(p), nmaps(p.query || p.name)].map(q).join(","));
  return "\uFEFF" + [head.map(q).join(","), ...rows].join("\n");
}

export function download(name: string, text: string, type: string) {
  try {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement("a");
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    return true;
  } catch { return false; }
}

export async function copyText(t: string) {
  try { await navigator.clipboard.writeText(t); return true; } catch { return false; }
}
