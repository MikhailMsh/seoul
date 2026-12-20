/** Префикс для статики: на GitHub Pages сайт живёт в /seoul, на Vercel — в корне */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const asset = (p?: string | null) => (p && p.startsWith("/") ? BASE + p : p || "");
