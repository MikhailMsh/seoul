// Гид по корейской еде. Цены: ориентир по Сеулу на 2025–2026 годы.

export type FoodCat = "street" | "restaurant" | "dessert" | "traditional";

export const foodCats: { id: FoodCat; label: string }[] = [
  { id: "street", label: "Уличная еда" },
  { id: "restaurant", label: "Рестораны" },
  { id: "dessert", label: "Десерты" },
  { id: "traditional", label: "Традиционная кухня" },
];

export interface Dish {
  id: string; name: string; ko: string; cats: FoodCat[]; photo: string;
  text: string; taste: string[]; price: string; where: string; query: string;
}

export const dishes: Dish[] = [
  {
    id: "bbq", name: "Корейское барбекю", ko: "고기구이", cats: ["restaurant"], photo: "/img/bbq.webp",
    text: "Мясо жарят на гриле в столе, к нему приносят десяток закусок. Кусок заворачивают в лист салата с чесноком и соусом ссамджан.",
    taste: ["дымный", "сочный", "солёно-сладкий"],
    price: "≈ 18 000–40 000 ₩ за порцию, говядина дороже",
    where: "Везде; в Мёндоне есть безлимит Pig Company", query: "Korean BBQ",
  },
  {
    id: "samgyeopsal", name: "Самгёпсаль", ko: "삼겹살", cats: ["restaurant"], photo: "/img/samgyeopsal.webp",
    text: "Толстые ломти свиной грудинки. Кимчи жарят рядом на том же жире, запивают соджу.",
    taste: ["жирный", "хрустящий"],
    price: "≈ 16 000–22 000 ₩ за порцию, заказывают от двух",
    where: "Хондэ, Чонно, Сонсу", query: "Samgyeopsal",
  },
  {
    id: "tteokbokki", name: "Ттокпокки", ko: "떡볶이", cats: ["street"], photo: "/img/tteokbokki.webp",
    text: "Рисовые палочки в остро-сладком соусе из перечной пасты. На рынке Тхонъин их жарят на масле, без соуса.",
    taste: ["острый", "сладкий", "тягучий"],
    price: "≈ 4 000–7 000 ₩",
    where: "Лотки, рынки, закусочные пунсик", query: "Tteokbokki",
  },
  {
    id: "hotteok", name: "Хотток", ko: "호떡", cats: ["street", "dessert"], photo: "/img/hotteok.webp",
    text: "Жареная лепёшка с коричневым сахаром, корицей и орехами. Сироп внутри обжигает, первый укус делайте осторожно.",
    taste: ["сладкий", "пряный"],
    price: "≈ 2 000–3 500 ₩",
    where: "Инсадон, Мёндон, Намдэмун", query: "Hotteok",
  },
  {
    id: "kimbap", name: "Кимпаб", ko: "김밥", cats: ["street", "traditional"], photo: "/img/kimbap.webp",
    text: "Рис с овощами и яйцом в листе водорослей. Самый дешёвый быстрый обед. На Кванджане продают мини-версию мэяк-кимпаб.",
    taste: ["нежный", "кунжутный"],
    price: "≈ 3 500–7 000 ₩ за ролл",
    where: "Рынок Кванджан, Sky Gimbap в Чонно", query: "Gimbap",
  },
  {
    id: "chicken", name: "Жареная курица", ko: "치킨", cats: ["restaurant", "street"], photo: "/img/chicken.webp",
    text: "Двойная обжарка: корка хрустит, мясо остаётся сочным. Берите половину классической и половину в соусе яннём, а к ней пиво.",
    taste: ["хрустящий", "сладко-острый", "чесночный"],
    price: "≈ 20 000–30 000 ₩ за целую, хватит на двоих-троих",
    where: "Kyochon в Сонсу, на вынос к реке Ханган", query: "Korean fried chicken",
  },
  {
    id: "bingsu", name: "Пинсу", ko: "빙수", cats: ["dessert"], photo: "/img/bingsu.webp",
    text: "Тонкая молочная стружка льда с фруктами, фасолью или шоколадом. Одной порции хватает на двоих.",
    taste: ["освежающий", "молочный"],
    price: "≈ 10 000–20 000 ₩, в отелях дороже",
    where: "Sulbing в Мёндоне и у Чунмуро", query: "Sulbing Myeongdong",
  },
  {
    id: "mandu", name: "Манду", ko: "만두", cats: ["street", "traditional"], photo: "/img/mandu.webp",
    text: "Корейские пельмени на пару, жареные или в супе. На рынках их лепят при вас.",
    taste: ["сочный", "чесночный"],
    price: "≈ 6 000–10 000 ₩ за порцию",
    where: "Рынок Кванджан, Инсадон", query: "Mandu",
  },
  {
    id: "japchae", name: "Чапчхэ", ko: "잡채", cats: ["traditional"], photo: "/img/japchae.webp",
    text: "Стеклянная лапша из батата с овощами и кунжутным маслом. Часто приходит бесплатной закуской.",
    taste: ["кунжутный", "сладковатый"],
    price: "≈ 8 000–15 000 ₩ отдельным блюдом",
    where: "Рестораны домашней кухни, рынки", query: "Japchae",
  },
  {
    id: "gejang", name: "Канджан кеджан", ko: "간장게장", cats: ["traditional", "restaurant"], photo: "/img/gejang.webp",
    text: "Сырой краб в соевом маринаде. Икру и мясо смешивают с рисом прямо в панцире, поэтому блюдо зовут «вором риса».",
    taste: ["солёный", "умами"],
    price: "≈ 35 000–50 000 ₩ за сет",
    where: "Специализированные рестораны, много у Синса", query: "Ganjang gejang",
  },
  {
    id: "street", name: "Уличная еда", ko: "길거리 음식", cats: ["street"], photo: "/img/streetfood.webp",
    text: "Одэн в бульоне, сундэ, кукуруза, керан-ппан. Берите понемногу у разных лотков.",
    taste: ["горячий", "разный"],
    price: "≈ 2 000–7 000 ₩ за позицию",
    where: "Мёндон вечером, Кванджан, Намдэмун", query: "Myeongdong street food",
  },
];
