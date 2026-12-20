import { unzipSync, strFromU8 } from "fflate";
import type { Place, Category } from "@/data/types";
import { districts } from "@/data/districts";

/** Сеул (с запасом по границам города) */
const SEOUL = { s: 37.41, n: 37.72, w: 126.76, e: 127.19 };
const inSeoul = (lat: number, lng: number) => lat > SEOUL.s && lat < SEOUL.n && lng > SEOUL.w && lng < SEOUL.e;

/** Ближайший район из справочника (в пределах ~2,2 км), иначе "other" */
function nearestDistrict(lat: number, lng: number) {
  let best = "other", bd = Infinity;
  for (const d of districts) {
    const dist = Math.hypot((d.lat - lat) * 111, (d.lng - lng) * 88);
    if (dist < bd) { bd = dist; best = d.id; }
  }
  return bd < 2.2 ? best : "other";
}

const RULES: [Category, RegExp][] = [
  ["markets", /market|시장|рынок/i],
  ["cafes", /caf[eé]|coffee|кофе|카페|커피|bakery|베이커리|dessert|tea\b|찻집/i],
  ["food", /restaurant|bbq|grill|chicken|noodle|kitchen|bistro|pub|bar\b|식당|고기|치킨|국수|ресторан/i],
  ["shopping", /store|shop|mall|outlet|olive young|daiso|boutique|백화점|магазин/i],
  ["sights", /palace|temple|tower|park|museum|gallery|village|궁|사\b|공원|박물관|미술관|дворец|храм|музей|парк/i],
  ["fun", /karaoke|노래방|club|cinema|arcade|spa|찜질방|photo/i],
];
const categorize = (s: string): Category => RULES.find(([, r]) => r.test(s))?.[0] ?? "other";

export interface ImportReport { total: number; seoul: number; outside: number; unresolved: number; duplicates: number; files: string[] }

/** Разбор GeoJSON из Takeout: «Сохраненные места.json», «Отзывы.json» и т.п. */
function fromGeoJSON(json: any, file: string, out: Place[], rep: ImportReport) {
  for (const f of json?.features ?? []) {
    rep.total++;
    const p = f.properties ?? {};
    const [lng, lat] = f.geometry?.coordinates ?? [0, 0];
    const loc = p.location ?? {};
    const name: string = loc.name || p.Title || p.name || "";
    const note: string | undefined = p.review_text_published || p.note || p.Comment_text || undefined;
    const url: string | undefined = p.google_maps_url || p["Google Maps URL"];
    const addr: string = loc.address || "";
    const unresolved = !name || (!lat && !lng);
    if (!unresolved && !inSeoul(lat, lng)) { rep.outside++; continue; }
    if (unresolved && !/Seoul|서울|Сеул/i.test(addr)) {
      // нельзя уверенно определить — в «Нужно уточнить»
      rep.unresolved++;
      out.push({ id: "imp-" + (url || Math.random().toString(36).slice(2)), name: name || "Место без названия", district: "other", category: "review", source: "personal", verification: "check", note, noteDate: p.date?.slice(0, 10), rating: p.five_star_rating_published, googleUrl: url, query: name, description: "Из архива Takeout: Google не отдал название или координаты." });
      continue;
    }
    rep.seoul++;
    const cat = categorize(`${name} ${addr} ${file}`);
    out.push({
      id: "imp-" + (url || `${lat},${lng}`), name, nameEn: /[a-z]/i.test(name) ? name : undefined, nameKo: /[가-힣]/.test(name) ? name : undefined,
      district: nearestDistrict(lat, lng), category: p.five_star_rating_published === 5 && cat === "other" ? "favorites" : cat,
      source: "personal", verification: "verified", description: addr || undefined, note, noteDate: p.date?.slice(0, 10),
      rating: p.five_star_rating_published, googleUrl: url, query: `${name} ${addr}`.trim(), lat, lng,
    });
  }
}

/** Разбор KML (Мои карты) */
function fromKML(text: string, out: Place[], rep: ImportReport) {
  const doc = new DOMParser().parseFromString(text, "application/xml");
  doc.querySelectorAll("Placemark").forEach((pm) => {
    rep.total++;
    const name = pm.querySelector("name")?.textContent?.trim() || "";
    const desc = pm.querySelector("description")?.textContent?.trim();
    const [lng, lat] = (pm.querySelector("coordinates")?.textContent || "").trim().split(",").map(Number);
    if (!lat || !inSeoul(lat, lng)) { rep.outside++; return; }
    rep.seoul++;
    out.push({ id: `imp-kml-${lat},${lng}`, name, district: nearestDistrict(lat, lng), category: categorize(name + " " + (desc || "")), source: "personal", verification: "verified", note: desc, query: name, lat, lng });
  });
}

/** Принимает ZIP Takeout, отдельный JSON, KML или KMZ */
export async function importTakeout(file: File): Promise<{ places: Place[]; report: ImportReport }> {
  const rep: ImportReport = { total: 0, seoul: 0, outside: 0, unresolved: 0, duplicates: 0, files: [] };
  const out: Place[] = [];
  const buf = new Uint8Array(await file.arrayBuffer());
  const handle = (name: string, data: Uint8Array) => {
    const lower = name.toLowerCase();
    try {
      if (lower.endsWith(".json")) {
        const j = JSON.parse(strFromU8(data));
        if (j?.type === "FeatureCollection") { rep.files.push(name.split("/").pop()!); fromGeoJSON(j, name, out, rep); }
      } else if (lower.endsWith(".kml")) { rep.files.push(name.split("/").pop()!); fromKML(strFromU8(data), out, rep); }
      else if (lower.endsWith(".kmz")) { const z = unzipSync(data); Object.entries(z).forEach(([n, d]) => n.endsWith(".kml") && fromKML(strFromU8(d), out, rep)); }
    } catch { /* пропускаем повреждённые файлы */ }
  };
  if (/\.(zip|kmz)$/i.test(file.name)) {
    const z = unzipSync(buf, { filter: (f) => /\.(json|kml|kmz)$/i.test(f.name) && !/Фото|Photo/i.test(f.name) });
    for (const [n, d] of Object.entries(z)) handle(n, d);
  } else handle(file.name, buf);
  // дубликаты: по ссылке Google либо по названию + координатам
  const seen = new Set<string>();
  const places = out.filter((p) => {
    const k = p.googleUrl || `${p.name}|${p.lat?.toFixed(4)}|${p.lng?.toFixed(4)}`;
    if (seen.has(k)) { rep.duplicates++; return false; }
    seen.add(k); return true;
  });
  return { places, report: rep };
}
