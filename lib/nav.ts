// Структура сайта: одна точка правды для меню, хаба и пагинации
export type ArtKey = "places" | "districts" | "apps" | "phrases" | "trip" | "quiz" | "food";
export interface NavItem { href: string; label: string; text: string; art?: ArtKey; tone?: string; main: boolean }

export const NAV: NavItem[] = [
  { href: "/places/", label: "Наши места", text: "73 кафе, ресторана и прогулки, которые мы сохранили. Все на одной карте.", art: "places", tone: "#1c0b12", main: true },
  { href: "/districts/", label: "Районы", text: "Десять кварталов: что делать, что есть и когда идти.", art: "districts", tone: "#120f1f", main: true },
  { href: "/food/", label: "Еда и рынки", text: "Что заказывать, сколько стоит и на каком рынке пробовать.", art: "food", tone: "#1c0d0b", main: true },
  { href: "/apps/", label: "Приложения", text: "Карты, такси и переводчик со ссылками на установку.", art: "apps", tone: "#08161c", main: true },
  { href: "/phrases/", label: "Разговорник", text: "Хангыль, произношение и перевод. С озвучкой.", art: "phrases", tone: "#1a170a", main: true },
  { href: "/tools/", label: "Перед поездкой", text: "Связь, транспорт, оплата, цены и чек-лист.", art: "trip", tone: "#0a1a12", main: true },
  { href: "/quiz/", label: "Проверь себя", text: "Восемь вопросов о том, как устроена жизнь в Корее.", art: "quiz", tone: "#1c120a", main: true },
  { href: "/routes/", label: "Маршруты", text: "Шесть готовых дней с остановками на еду.", main: false },
  { href: "/lifestyle/", label: "Кафе и лайфстайл", text: "Кофе, пекарни, косметика, концепт-сторы.", main: false },
  { href: "/todo/", label: "Чем заняться", text: "Ханбок, чимчильбан, дворцы, смотровые.", main: false },
];
