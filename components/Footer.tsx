import { photoCredits } from "@/data/credits";

export default function Footer() {
  return (
    <footer className="section" style={{ paddingBottom: 48 }}>
      <style>{`.ft-big{font-family:var(--font-display);font-size:clamp(80px,22vw,320px);line-height:.8;margin:0;color:transparent;-webkit-text-stroke:1px #ffffff40}
      .ft-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:24px;margin-top:40px;color:var(--color-mute);font-size:14px}
      .ft-grid h4{color:var(--color-cream);margin:0 0 8px;font-size:15px}
      .ft-cr{columns:2 260px;font-size:12px;color:#8d8c86;margin-top:24px}.ft-cr li{break-inside:avoid;margin:0 0 4px}.ft-cr a{color:#aaa9a3}`}</style>
      <div className="wrap">
        <p className="ft-big" aria-hidden>SEOUL</p>
        <div className="ft-grid">
          <div><h4>Как читать пометки</h4><p><span className="tag tag-personal">Личное</span> — мои сохранённые места и заметки из Google. <span className="tag tag-editorial">Редакция</span> — известные места для контекста. <span className="tag tag-ok">Проверено</span> / <span className="tag tag-check">Нужно проверить</span> — насколько уверенно можно полагаться на данные.</p></div>
          <div><h4>Честно о данных</h4><p>Адреса, часы работы и рейтинги здесь не выдумываются. Цены — ориентир. Перед визитом проверяйте место в Naver Map.</p></div>
          <div><h4>Ваши данные</h4><p>Избранное, чек-лист, курсы и импорт Takeout хранятся только в вашем браузере.</p></div>
        </div>
        <details style={{ marginTop: 32 }}>
          <summary className="kicker" style={{ cursor: "pointer" }}>Авторы фотографий</summary>
          <ul className="ft-cr">
            {Object.entries(photoCredits).map(([k, c]) => (
              <li key={k}><a href={c.page} target="_blank" rel="noopener noreferrer">{c.title.replace(/^File:/, "")}</a> — {c.artist || "автор не указан"}, {c.license}</li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  );
}
