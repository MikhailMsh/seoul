// Структура сайта: одна точка правды для меню, хаба и пагинации
export interface NavItem { href: string; label: string; short?: string; text: string; photo?: string; group: "guide" | "mine" | "practical" }

export const NAV: NavItem[] = [
  { href: "/districts/", label: "Районы", text: "Девять кварталов — от неона Мёндона до ханоков Пукчона", photo: "/img/bukchon.webp", group: "guide" },
  { href: "/places/", label: "Мои места", text: "Личная коллекция из Google Maps и рекомендации", photo: "/img/ikseon.webp", group: "mine" },
  { href: "/map/", label: "Карта", text: "Все места на Google Maps, экспорт в KML и CSV", photo: "/img/rooftop.webp", group: "mine" },
  { href: "/food/", label: "Еда", text: "11 блюд: что заказывать, сколько стоит, где пробовать", photo: "/img/bbq.webp", group: "guide" },
  { href: "/markets/", label: "Рынки", text: "Кванджан, Намдэмун и уличная еда Мёндона", photo: "/img/gwangjang.webp", group: "guide" },
  { href: "/lifestyle/", label: "Кафе и лайфстайл", short: "Кафе", text: "Кофе, пекарни, концепт-сторы, канцелярия", photo: "/img/bookstore.webp", group: "guide" },
  { href: "/todo/", label: "Чем заняться", short: "Занятия", text: "Ханбок, чимчильбан, дворцы, смотровые", photo: "/img/hanbok.webp", group: "guide" },
  { href: "/routes/", label: "Маршруты", text: "Шесть готовых дней с остановками на еду", photo: "/img/palace.webp", group: "guide" },
  { href: "/apps/", label: "Приложения", text: "Naver Map, Papago, Kakao T и ещё 7 нужных", group: "practical" },
  { href: "/phrases/", label: "Разговорник", text: "Фразы с озвучкой и кнопкой «копировать»", group: "practical" },
  { href: "/tools/", label: "В дорогу", text: "Чек-лист, цены, конвертер вон, сезоны, транспорт", group: "practical" },
];

export const GROUPS: { id: NavItem["group"]; label: string }[] = [
  { id: "guide", label: "Путеводитель" },
  { id: "mine", label: "Моё" },
  { id: "practical", label: "Практика" },
];

/** Путь с учётом префикса (для превью в подпапке) */
export const withBase = (p: string) => p;
