// Готовые маршруты. Время — ориентир без учёта очередей.
export interface Stop { name: string; query: string; tip?: string; food?: boolean }
export interface Route { id: string; title: string; lead: string; duration: string; transport: string; stops: Stop[] }

export const routes: Route[] = [
  {
    id: "myeongdong", title: "Один день в Мёндоне", lead: "Шопинг днём, Намсан на закате, уличная еда вечером.",
    duration: "6–8 часов", transport: "Метро до Myeongdong (линия 4), дальше пешком и канатная дорога",
    stops: [
      { name: "Рынок Намдэмун", query: "Namdaemun Market", tip: "Утром спокойнее, удобно за сувенирами" },
      { name: "Обед: калькуксу в Мёндоне", query: "Myeongdong Kalguksu", food: true },
      { name: "Магазины косметики Мёндона", query: "Myeongdong shopping street" },
      { name: "Собор Мёндон", query: "Myeongdong Cathedral" },
      { name: "Канатная дорога и N Seoul Tower", query: "N Seoul Tower", tip: "Поднимайтесь за час до заката" },
      { name: "Ужин: уличная еда Мёндона", query: "Myeongdong Street Food", food: true },
    ],
  },
  {
    id: "seongsu", title: "День в Сонсу", lead: "Кофе, поп-апы и зелёный парк в бывшем фабричном районе.",
    duration: "5–7 часов", transport: "Метро до Seongsu (линия 2) или Seoul Forest (Suin-Bundang)",
    stops: [
      { name: "Завтрак и кофе в Сонсу", query: "Seongsu cafe", food: true },
      { name: "Сеульский лес", query: "Seoul Forest", tip: "Весной цветут тюльпаны и вишни" },
      { name: "Поп-апы и бренды на улицах Сонсу", query: "Seongsu-dong popup store" },
      { name: "Обед: корейский барбекю у станции", query: "Seongsu Korean BBQ", food: true },
      { name: "Галереи и концепт-сторы", query: "Seongsu concept store" },
    ],
  },
  {
    id: "ikseon", title: "Красивый день в Иксон-доне", lead: "Ханоки, чайные и вечерние огни старого Сеула.",
    duration: "4–6 часов", transport: "Метро до Jongno 3-ga (линии 1, 3, 5)",
    stops: [
      { name: "Переулки Иксон-дона", query: "Ikseon-dong Hanok Street", tip: "Лучше утром в будни" },
      { name: "Кофе во дворике ханока", query: "Ikseon-dong cafe", food: true },
      { name: "Дворец Чхандоккун", query: "Changdeokgung Palace" },
      { name: "Инсадон и Ssamziegil", query: "Ssamziegil" },
      { name: "Ужин: поча у Чонно 3-га", query: "Jongno 3-ga pocha street", food: true },
    ],
  },
  {
    id: "traditional", title: "Традиционный Сеул", lead: "Дворец, ханбок, ханоки и чайная — классика за один день.",
    duration: "6–8 часов", transport: "Метро до Gyeongbokgung (линия 3), дальше пешком",
    stops: [
      { name: "Прокат ханбока у дворца", query: "hanbok rental Gyeongbokgung", tip: "В ханбоке вход во дворец бесплатный" },
      { name: "Дворец Кёнбоккун", query: "Gyeongbokgung Palace", tip: "Смена караула — проверьте расписание" },
      { name: "Деревня Пукчон", query: "Bukchon Hanok Village", tip: "Говорите тише — тут живут люди" },
      { name: "Обед в Самчхон-доне", query: "Samcheong-dong restaurant", food: true },
      { name: "Чайная в Инсадоне", query: "Insadong traditional tea house", food: true },
    ],
  },
  {
    id: "shopping", title: "Шопинг и кафе", lead: "Корейские бренды, бутики и красивые кафе между ними.",
    duration: "6–8 часов", transport: "Линия 6 до Hangangjin, затем линия 3 до Sinsa",
    stops: [
      { name: "Бутики Ханнам-дона", query: "Hannam-dong boutique" },
      { name: "Музей Leeum", query: "Leeum Museum of Art" },
      { name: "Обед в Ханнам-доне", query: "Hannam-dong restaurant", food: true },
      { name: "Garosu-gil", query: "Garosu-gil Sinsa" },
      { name: "Десерт: пинсу", query: "Sinsa bingsu", food: true },
    ],
  },
  {
    id: "evening", title: "Вечерний Сеул", lead: "Рынок, река и огни города — маршрут от заката до ночи.",
    duration: "5–6 часов", transport: "Метро; от Ёыйдо обратно удобнее на такси через Kakao T",
    stops: [
      { name: "Ужин на рынке Кванджан", query: "Gwangjang Market", food: true, tip: "Пиндэтток и мэяк-кимпаб" },
      { name: "Dongdaemun Design Plaza", query: "Dongdaemun Design Plaza" },
      { name: "Парк Ёыйдо Ханган", query: "Yeouido Hangang Park", tip: "Курица и пиво с доставкой прямо в парк" },
      { name: "Ночной Хондэ", query: "Hongdae Walking Street" },
    ],
  },
];
