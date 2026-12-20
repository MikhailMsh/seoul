import type { Place, Category } from "./types";
import { savedList } from "./savedList";

export const categories: { id: Category; label: string }[] = [
  { id: "cafes", label: "Кафе и кофейни" },
  { id: "food", label: "Рестораны и еда" },
  { id: "shopping", label: "Шопинг и магазины" },
  { id: "sights", label: "Достопримечательности" },
  { id: "markets", label: "Рынки" },
  { id: "fun", label: "Развлечения" },
  { id: "favorites", label: "Личные фавориты" },
  { id: "other", label: "Другие места" },
  { id: "review", label: "Нужно уточнить" },
];

/* ──────────────────────────────────────────────────────────────
   ЛИЧНЫЕ МЕСТА
   Импортировано из Google Takeout (takeout-20261220T080550Z).
   Из 40 мест в архиве (39 отзывов + 1 сохранённое) в Сеуле
   оказалось одно. Остальные · Вьетнам, Китай, Гонконг, Малайзия,
   Сингапур · исключены. Одна запись без координат («Хороший кофе»)
   не может быть надёжно определена и вынесена в «Нужно уточнить».
   Заметки сохранены дословно, без перевода и правок.
   ────────────────────────────────────────────────────────────── */
export const personalPlaces: Place[] = [
  {
    id: "shinleedoga",
    name: "Shinleedoga",
    nameEn: "Shinleedoga",
    district: "hongdae",
    category: "cafes",
    source: "personal",
    verification: "verified",
    description: "Кафе в ханоке на Jandari-ro, Мапхо. Пешком от Хапчона и Хондэ.",
    origin: "Мой отзыв в Google Maps · есть в списке «Favorite places»",
    note:
      "beautiful hanok-style café that perfectly blends tradition with modern design.\nThe space feels calm and thoughtfully curated, with warm wood details and soft natural light.\nGreat coffee, well-balanced desserts, and a peaceful atmosphere · an ideal spot to slow down and enjoy the moment.\nDefinitely worth a visit if you appreciate aesthetics and quality.",
    noteDate: "2026-02-18",
    rating: 5,
    googleUrl: "https://www.google.com/maps/place//data=!4m2!3m1!1s0x0:0xcadf26537072451c",
    query: "Shinleedoga 20-12 Jandari-ro Mapo-gu Seoul",
    lat: 37.5514191,
    lng: 126.9209612,
  },
  {
    id: "takeout-unknown-coffee",
    name: "Кофейня без названия",
    district: "other",
    category: "review",
    source: "personal",
    verification: "check",
    description: "Отзыв из архива без названия и координат. Неизвестно, в Сеуле ли это место.",
    origin: "Мой отзыв в Google Maps",
    note: "Хороший кофе",
    noteDate: "2025-11-11",
    rating: 5,
    googleUrl: "https://www.google.com/maps/place//data=!4m2!3m1!1s0x0:0xc844c307a61a637",
    query: "",
  },
];

/* ──────────────────────────────────────────────────────────────
   ЛИЧНЫЕ РЕКОМЕНДАЦИИ · редактируемый список.
   Добавляйте сюда места вручную: адреса и детали не выдумываем,
   поэтому всё, что не подтверждено, помечено verification: "check".
   ────────────────────────────────────────────────────────────── */
export const personalPicks: Place[] = [
  {
    id: "house-of-no",
    name: "House of No.",
    district: "samcheong",
    category: "favorites",
    source: "personal",
    verification: "check",
    description: "Личная рекомендация. Адреса нет ни в архиве, ни в списке: найдите место на карте и сохраните точку.",
    origin: "Личная рекомендация",
    query: "House of No. Seoul",
  },
];

/* ──────────────────────────────────────────────────────────────
   РЕДАКЦИОННЫЕ МЕСТА · известные места, которые стоит знать.
   Координаты примерные (approx) и нужны только для схемы на сайте;
   ссылки ведут на поиск по названию, а не на выдуманный адрес.
   ────────────────────────────────────────────────────────────── */
const ed = (
  id: string, name: string, nameKo: string, nameEn: string, district: string, category: Category,
  lat: number, lng: number, description: string, photo?: string,
): Place => ({ id, name, nameKo, nameEn, district, category, source: "editorial", verification: "verified", query: nameEn + " Seoul", lat, lng, approx: true, description, photo });

export const editorialPlaces: Place[] = [
  ed("gyeongbokgung", "Дворец Кёнбоккун", "경복궁", "Gyeongbokgung Palace", "samcheong", "sights", 37.5796, 126.977, "Главный дворец династии Чосон. В ханбоке вход бесплатный.", "/img/palace.webp"),
  ed("changdeokgung", "Дворец Чхандоккун", "창덕궁", "Changdeokgung Palace", "bukchon", "sights", 37.5794, 126.991, "Дворец ЮНЕСКО с Тайным садом (на сад · отдельная экскурсия)."),
  ed("bukchon-village", "Деревня Пукчон", "북촌한옥마을", "Bukchon Hanok Village", "bukchon", "sights", 37.5826, 126.983, "Жилой квартал ханоков. Проверьте часы, когда туристам можно гулять.", "/img/bukchon.webp"),
  ed("n-tower", "N Seoul Tower", "N서울타워", "N Seoul Tower", "myeongdong", "sights", 37.5512, 126.9882, "Башня на горе Намсан, лучший закат над городом.", "/img/namsan.webp"),
  ed("mmca", "MMCA Seoul", "국립현대미술관 서울", "MMCA Seoul", "samcheong", "fun", 37.5787, 126.98, "Национальный музей современного искусства рядом с дворцом."),
  ed("leeum", "Музей Leeum", "리움미술관", "Leeum Museum of Art", "hannam", "fun", 37.5383, 126.999, "Корейская керамика рядом с современным искусством."),
  ed("gwangjang", "Рынок Кванджан", "광장시장", "Gwangjang Market", "other", "markets", 37.57, 126.9996, "Самый вкусный рынок города: пиндэтток, кимпаб, сырое мясо юкхве.", "/img/gwangjang.webp"),
  ed("namdaemun", "Рынок Намдэмун", "남대문시장", "Namdaemun Market", "myeongdong", "markets", 37.5592, 126.9776, "Огромный оптово-розничный рынок: сувениры, одежда, кухонная утварь.", "/img/namdaemun.webp"),
  ed("mangwon", "Рынок Мангвон", "망원시장", "Mangwon Market", "hongdae", "markets", 37.556, 126.906, "Местный рынок с недорогой едой, рядом с Ханганом."),
  ed("myeongdong-food", "Уличная еда Мёндона", "명동 길거리 음식", "Myeongdong Street Food", "myeongdong", "food", 37.5636, 126.985, "Вечерние лотки на главных улицах Мёндона.", "/img/mdfood.webp"),
  ed("ssamziegil", "Ssamziegil", "쌈지길", "Ssamziegil", "insadong", "shopping", 37.5743, 126.9853, "Галерея лавок ремесленников со спиральным пандусом."),
  ed("seoul-forest", "Сеульский лес", "서울숲", "Seoul Forest", "seongsu", "sights", 37.5444, 127.0374, "Большой парк рядом с кофейнями Сонсу."),
  ed("starfield", "Библиотека Starfield", "별마당 도서관", "Starfield Library COEX", "gangnam", "sights", 37.5103, 127.0597, "Огромные книжные стены внутри ТЦ COEX."),
  ed("bongeunsa", "Храм Понынса", "봉은사", "Bongeunsa Temple", "gangnam", "sights", 37.5148, 127.0577, "Буддийский храм среди небоскрёбов Каннама."),
  ed("kyobo", "Kyobo Book Centre (Кванхвамун)", "교보문고 광화문점", "Kyobo Book Centre Gwanghwamun", "samcheong", "shopping", 37.5709, 126.9779, "Большой книжный с отделом корейских канцтоваров.", "/img/bookstore.webp"),
  ed("hongdae-walk", "Hongdae Walking Street", "홍대 걷고싶은거리", "Hongdae Walking Street", "hongdae", "fun", 37.5544, 126.9226, "Вечерний баскинг и кавер-танцы."),
  ed("ikseon-street", "Переулки Иксон-дона", "익선동 한옥거리", "Ikseon-dong Hanok Street", "ikseon", "cafes", 37.5743, 126.9897, "Кафе и пекарни в старых ханоках.", "/img/ikseon.webp"),
  ed("yeouido-hangang", "Парк Ёыйдо Ханган", "여의도한강공원", "Yeouido Hangang Park", "other", "fun", 37.5284, 126.9342, "Пикник у реки, рамён из автомата, вечерние огни.", "/img/hangang.webp"),
  ed("ddp", "Dongdaemun Design Plaza", "동대문디자인플라자", "Dongdaemun Design Plaza", "other", "sights", 37.5665, 127.0092, "Футуристичное здание Захи Хадид: выставки внутри, красивая подсветка вечером."),
];

// Редакционные места, которые уже есть в личном списке, не дублируем
const savedNames = new Set(savedList.map((p) => (p.nameEn || p.name).toLowerCase()));
export const editorialOnly = editorialPlaces.filter((p) => !savedNames.has((p.nameEn || "").toLowerCase()) && !savedNames.has(p.query.replace(/ Seoul$/, "").toLowerCase()));

export { savedList };
export const allPlaces: Place[] = [...personalPlaces, ...personalPicks, ...savedList, ...editorialOnly];
