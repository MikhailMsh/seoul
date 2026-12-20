import { photoCredits } from "@/data/credits";

const LABEL: Record<string, string> = {
  hero: "Главная, ночная улица", myeongdong: "Мёндон", mdfood: "Уличная еда Мёндона", seongsu: "Сонсу", ikseon: "Иксон-дон", samcheong: "Самчхон-дон",
  bukchon: "Пукчон", insadong: "Инсадон", hannam: "Ханнам-дон", rooftop: "Ночной Сеул", hangang: "Ёыйдо", namsan: "Намсан",
  bbq: "Барбекю", samgyeopsal: "Самгёпсаль", tteokbokki: "Ттокпокки", hotteok: "Хотток", kimbap: "Кимпаб", chicken: "Курица", bingsu: "Пинсу",
  mandu: "Манду", japchae: "Чапчхэ", gejang: "Кеджан", streetfood: "Уличная еда", gwangjang: "Кванджан", gwangjang2: "Кванджан, вечер",
  namdaemun: "Рынок", hanbok: "Ханбок", palace: "Кёнбоккун", jjimjilbang: "Чимчильбан", bookstore: "Книжный", teahouse: "Инсадон, улица",
};

export default function Footer() {
  return (
    <footer className="ft">
      <style>{`.ft{border-top:1px solid #ffffff14;padding:56px 0 40px;color:var(--color-mute);font-size:14px}
      .ft-top{display:grid;gap:24px;grid-template-columns:minmax(0,1fr)}
      @media(min-width:900px){.ft-top{grid-template-columns:minmax(0,5fr) minmax(0,7fr)}}
      .ft-logo{font:800 32px/1 var(--font-sans);letter-spacing:-.04em;color:var(--color-cream);margin:0 0 10px}
      .ft p{margin:0 0 8px;max-width:56ch}
      .ft h2{font:600 15px/1.3 var(--font-sans);color:var(--color-cream);margin:0 0 12px}
      .ft-cr{columns:2 240px;column-gap:28px;list-style:none;margin:0;padding:0;font-size:13px}
      .ft-cr li{break-inside:avoid;margin:0 0 6px}.ft-cr a{color:#d9d4ca}
      .ft-cr span{color:#8d8c86}`}</style>
      <div className="wrap ft-top">
        <div>
          <p className="ft-logo">SEOUL</p>
          <p>Путеводитель по Сеулу. Места, отмеченные как наши, мы сохранили сами. Адреса, часы работы и рейтинги не выдумываем, цены указаны примерно. Перед визитом проверьте место в Naver Map.</p>
          <p>Избранное и чек-лист хранятся только в вашем браузере.</p>
        </div>
        <section aria-labelledby="ft-cr">
          <h2 id="ft-cr">Фото и авторские права</h2>
          <ul className="ft-cr">
            {Object.entries(photoCredits).map(([k, c]) => (
              <li key={k}>{LABEL[k] ?? k}: <a href={c.page} target="_blank" rel="noopener noreferrer">{c.artist || "автор не указан"}</a> <span>{c.license}</span></li>
            ))}
            <li>Карта: <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>, <a href="https://carto.com/attributions" target="_blank" rel="noopener noreferrer">CARTO</a></li>
            <li>Иконки приложений: App Store</li>
          </ul>
        </section>
      </div>
    </footer>
  );
}
