// Приложения для поездки. Ссылки проверены: App Store (по ID через iTunes API)
// и Google Play (по идентификатору пакета) — декабрь 2026.
export interface AppInfo {
  id: string; name: string; icon: string; text: string; why: string; ios: string; android: string;
}
const ios = (id: number) => `https://apps.apple.com/app/id${id}`;
const gp = (id: string) => `https://play.google.com/store/apps/details?id=${id}`;

export const apps: AppInfo[] = [
  { id: "naver", name: "Naver Map", icon: "/icons/naver.webp", text: "Главная карта Кореи: маршруты на метро и автобусе, точное время пересадок, отзывы и меню.", why: "Google Maps в Корее не строит пешеходные маршруты и плохо знает заведения. Naver — знает всё.", ios: ios(311867728), android: gp("com.nhn.android.nmap") },
  { id: "kakaomap", name: "KakaoMap", icon: "/icons/kakaomap.webp", text: "Вторая большая карта Кореи, удобная для поиска заведений и маршрутов.", why: "Запасной вариант, если в Naver что-то не находится.", ios: ios(304608425), android: gp("net.daum.android.map") },
  { id: "papago", name: "Papago", icon: "/icons/papago.webp", text: "Переводчик от Naver, особенно хорош с корейским. Умеет переводить меню по фото.", why: "Меню, вывески, разговор с таксистом — всё через камеру.", ios: ios(1147874819), android: gp("com.naver.labs.translator") },
  { id: "kakaot", name: "Kakao T", icon: "/icons/kakaot.webp", text: "Вызов такси. Можно привязать иностранную карту или платить водителю.", why: "Поймать такси с улицы поздно вечером сложно — в приложении проще.", ios: ios(981110422), android: gp("com.kakao.taxi") },
  { id: "korail", name: "Korail Talk", icon: "/icons/korail.webp", text: "Билеты на скоростные поезда KTX и обычные поезда по Корее.", why: "Если планируете Пусан или Кёнджу — билеты на выходные раскупают заранее.", ios: ios(1000558562), android: gp("com.korail.talk") },
  { id: "subway", name: "Subway Korea", icon: "/icons/subway.webp", text: "Схема метро Сеула и других городов, маршрут с лучшим вагоном для пересадки.", why: "Быстрее, чем карта, когда нужно просто понять, где выходить.", ios: ios(325924444), android: gp("com.imagedrome.jihachul") },
  { id: "catchtable", name: "Catchtable", icon: "/icons/catchtable.webp", text: "Бронирование ресторанов и электронные очереди. Глобальная версия — на английском.", why: "В популярные места без брони или онлайн-очереди не попасть.", ios: ios(1639046576), android: gp("kr.co.catchtable.global.catchtable_global") },
  { id: "kakaotalk", name: "KakaoTalk", icon: "/icons/kakaotalk.webp", text: "Главный мессенджер Кореи. Через него пишут в гостиницы, магазины и поп-апы.", why: "Многие места принимают брони и вопросы только в Kakao.", ios: ios(362057947), android: gp("com.kakao.talk") },
  { id: "wowpass", name: "WOWPASS", icon: "/icons/wowpass.webp", text: "Предоплаченная карта для туристов: обмен валюты в автоматах, оплата и транспорт T-money.", why: "Решает проблему иностранных карт, которые не везде проходят.", ios: ios(1626691440), android: gp("com.wow.wowpass") },
  { id: "creatrip", name: "Creatrip", icon: "/icons/creatrip.webp", text: "Туристический сервис: бронь активностей, бьюти-процедур, обмен валюты, гайды.", why: "Удобно бронировать на английском то, что обычно доступно только корейцам.", ios: ios(1221245620), android: gp("com.creatrip") },
];
