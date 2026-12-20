// Практическая информация. Всё, что меняется (правила въезда, тарифы),
// помечено «проверьте». Живых курсов и погоды на сайте нет.

export const config = {
  /** Ключ Google Maps JavaScript API. Лучше задать переменной окружения
   *  NEXT_PUBLIC_GOOGLE_MAPS_API_KEY (секрет GOOGLE_MAPS_API_KEY в GitHub). */
  googleMapsApiKey: "",
  /** Ссылка встраивания Google My Maps: «Поделиться» → «Встроить на сайт» → src="…" */
  myMapsEmbedUrl: "",
  /** Ссылка на саму карту для кнопки «Открыть мою карту» */
  myMapsViewUrl: "https://maps.app.goo.gl/fhDGLDiMWssEqQxaA",
};

export const checklist: { id: string; text: string; hint?: string }[] = [
  { id: "visa", text: "Визовый режим и K-ETA для своего паспорта", hint: "Правила меняются, смотрите k-eta.go.kr" },
  { id: "insurance", text: "Медицинская страховка" },
  { id: "esim", text: "eSIM или роутер из аэропорта" },
  { id: "naver", text: "Naver Map, Papago и Kakao T в телефоне" },
  { id: "card", text: "Способ оплаты: WOWPASS, воны, карта", hint: "Иностранные карты проходят не везде" },
  { id: "tmoney", text: "Транспортная карта T-money" },
  { id: "adapter", text: "Переходник, если вилки не европейские", hint: "220 В, розетки C и F" },
  { id: "offline", text: "Нужные места в избранном на этом сайте" },
  { id: "booking", text: "Брони в популярные рестораны через Catchtable" },
  { id: "hotel", text: "Адрес отеля на корейском для таксиста" },
  { id: "shoes", text: "Удобная обувь: 15–20 тысяч шагов в день обычное дело" },
  { id: "tax", text: "Паспорт с собой в магазины ради tax free" },
];

export const prices: { item: string; price: string }[] = [
  { item: "Метро по T-money", price: "≈ 1 550 ₩" },
  { item: "Американо в сетевой кофейне", price: "≈ 4 000–6 000 ₩" },
  { item: "Кофе в авторском кафе", price: "≈ 6 000–8 000 ₩" },
  { item: "Обед в простом кафе", price: "≈ 9 000–14 000 ₩" },
  { item: "Ттокпокки на улице", price: "≈ 4 000–7 000 ₩" },
  { item: "Соджу в ресторане", price: "≈ 5 000–7 000 ₩" },
  { item: "Билет в Кёнбоккун", price: "≈ 3 000 ₩, в ханбоке бесплатно" },
  { item: "Прокат ханбока на несколько часов", price: "≈ 15 000–30 000 ₩" },
  { item: "Посадка в такси днём", price: "≈ 4 800 ₩" },
  { item: "Фотобудка", price: "≈ 4 000–5 000 ₩" },
];

export const seasons: { name: string; months: string; text: string }[] = [
  { name: "Весна", months: "март–май", text: "Лучший сезон. Вишни цветут в начале апреля. Бывает пыль из Китая: смотрите индекс и берите маску." },
  { name: "Лето", months: "июнь–август", text: "Жарко и влажно, в июле сезон дождей. Днём музеи и кафе, гулять вечером." },
  { name: "Осень", months: "сентябрь–ноябрь", text: "Сухо и ясно. Листва краснеет к концу октября, гинкго на Сонрын-ро желтеет в ноябре." },
  { name: "Зима", months: "декабрь–февраль", text: "Ниже −5 °C и ветер. Мало туристов, горячий хотток и праздничная подсветка." },
];

export const transport: { title: string; text: string }[] = [
  { title: "Метро", text: "Быстрое и подписано по-английски. Карту прикладывают на входе и на выходе." },
  { title: "Из Инчхона", text: "Экспресс AREX до Seoul Station без остановок или обычный поезд подешевле. До крупных отелей ходят автобусы-лимузины." },
  { title: "Автобусы", text: "Пересадка с метро бесплатная, если приложить карту на выходе." },
  { title: "Такси", text: "Проще через Kakao T. Адрес показывайте на корейском или точкой на карте." },
  { title: "Ночью", text: "Метро закрывается около полуночи. Дальше ночные автобусы с буквой N и такси." },
];

export const things: { title: string; text: string; photo?: string; query: string }[] = [
  { title: "Арендовать ханбок", text: "Прокаты стоят у ворот Кёнбоккуна. В ханбоке вход во дворец бесплатный.", photo: "/img/hanbok.webp", query: "hanbok rental Gyeongbokgung" },
  { title: "Посидеть в чайной", text: "Лучшие в Инсадоне и Самчхон-доне. Попробуйте чай из юдзу или омиджа.", photo: "/img/teahouse.webp", query: "Insadong traditional tea house" },
  { title: "Сходить в чимчильбан", text: "Баня с саунами разной температуры и тёплыми полами. Можно остаться на ночь, одежду выдают.", photo: "/img/jjimjilbang.webp", query: "jjimjilbang Seoul" },
  { title: "Уход за кожей", text: "От бесплатной консультации в Olive Young до процедур в клиниках Каннама. Записывайтесь заранее.", query: "Olive Young Myeongdong Town" },
  { title: "Ночные рынки", text: "Кванджан вечером, лотки Мёндона, сезонные рынки у реки весной и осенью.", photo: "/img/gwangjang2.webp", query: "Seoul night market" },
  { title: "Фотобудки", text: "Life4Cuts, Photoism, Harufilm на каждом углу Хондэ и Сонсу. Ободки и очки бесплатно.", query: "photo booth Hongdae" },
  { title: "Смотровые", text: "N Seoul Tower, Seoul Sky в Lotte World Tower и закатное кафе Bean Brothers в Мапхо.", photo: "/img/namsan.webp", query: "BEAN BROTHERS COFFEEHOUSE SEOUL" },
  { title: "Дворцы", text: "Кёнбоккун, Чхандоккун с Тайным садом, Токсугун со сменой караула.", photo: "/img/palace.webp", query: "Deoksugung Palace" },
  { title: "Современное искусство", text: "MMCA Seoul, Leeum, Kukje Gallery и галереи Самчхон-дона.", query: "MMCA Seoul" },
];

export const markets = [
  {
    id: "gwangjang", name: "Рынок Кванджан", ko: "광장시장", photo: "/img/gwangjang.webp", query: "Gwangjang Market",
    blocks: [
      { t: "Что есть", items: ["Пиндэтток, оладьи из маша", "Мэяк-кимпаб", "Юкхве, тартар из говядины", "Манду и калькуксу"] },
      { t: "Что искать", items: ["Ткани и ханбоки на втором этаже", "Винтаж в соседнем корпусе"] },
      { t: "Как заказывать", items: ["Садитесь за стойку прилавка, это и есть ресторан", "Показывайте на витрину: «иго чусэё»", "Цены написаны над прилавком"] },
      { t: "Советы", items: ["Будни до вечернего наплыва", "Наличные: карты берут не везде", "Делите порции, чтобы попробовать больше"] },
    ],
  },
  {
    id: "namdaemun", name: "Рынок Намдэмун", ko: "남대문시장", photo: "/img/namdaemun.webp", query: "Namdaemun Market",
    blocks: [
      { t: "Шопинг", items: ["Одежда и аксессуары", "Посуда и кухонная утварь", "Ткани и детские вещи"] },
      { t: "Еда", items: ["Переулок калькуксу", "Хотток", "Тушёная рыба-сабля кальчи-чорим"] },
      { t: "Сувениры", items: ["Носки с персонажами, кошельки, магниты", "Женьшень: сравните цены в нескольких лавках"] },
    ],
  },
  {
    id: "myeongdong", name: "Уличная еда Мёндона", ko: "명동 길거리 음식", photo: "/img/mdfood.webp", query: "Myeongdong Street Food",
    blocks: [
      { t: "Популярное", items: ["Кальмар и гребешок с сыром", "Керан-ппан", "Танхулу, фрукты в карамели", "Ттокпокки и одэн"] },
      { t: "Когда идти", items: ["Лотки выстраиваются к вечеру", "Самое неоновое лицо города"] },
      { t: "Совет", items: ["Берите маленькие порции у разных лотков", "Здесь дороже, чем на рынках"] },
    ],
  },
  {
    id: "tongin", name: "Рынок Тхонъин", ko: "통인시장", photo: "/img/streetfood.webp", query: "Tongin Market",
    blocks: [
      { t: "Что есть", items: ["Масляные ттокпокки кирым-ттокпокки", "Обед-ассорти по старинным монетам: покупаете монеты и собираете поднос у прилавков"] },
      { t: "Где", items: ["Сочхон, пять минут от станции Gyeongbokgung"] },
    ],
  },
];

export const lifestyle: { title: string; text: string; query: string; photo?: string }[] = [
  { title: "Спешелти-кофе", text: "Fritz Coffee в Яндже, Bean Brothers в Мапхо, Not bad coffee в Ханнаме.", query: "Fritz Coffee Yangjae" },
  { title: "Пекарни", text: "Солёный хлеб, круассаны с кремом, веганская выпечка Leedorim у Кёнбоккуна.", query: "LEEDORIM Coffee Vegan Bakery Gyeongbokgung" },
  { title: "Концепт-сторы", text: "Haus Nowhere в Сонсу и шоурумы Ханнам-дона.", query: "HAUS NOWHERE SEOUL" },
  { title: "Корейская косметика", text: "Флагман Dasique в Сонсу и большие Olive Young в Мёндоне и Каннаме.", query: "Dasique Flagship Store" },
  { title: "Канцелярия", text: "Ручки, стикеры и блокноты в книжных Kyobo и магазинах Artbox.", query: "Kyobo Book Centre Gwanghwamun", photo: "/img/bookstore.webp" },
  { title: "Интерьеры", text: "Кафе в ханоках и бывших цехах. Cafe Archivist в Сочхоне, Shinleedoga в Мапхо.", query: "Cafe Archivist Seoul" },
  { title: "Фотобудки", text: "Четыре кадра, ободки и полоска фото на память. Обязательная часть вечера.", query: "Life4Cuts Seoul" },
];
