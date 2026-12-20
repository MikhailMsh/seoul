"use client";
// Рынки (05), Кафе и лайфстайл (06), Чем заняться (07)
import { asset } from "@/lib/asset";
import { markets, lifestyle, things } from "@/data/guide";
import { SectionHead, MapLinks } from "./ui";

export function Markets() {
  return (
    <section className="section">
      <style>{`
      .mk{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(48px,7vw,96px)}
      .mk-item{display:grid;grid-template-columns:minmax(0,1fr);gap:24px}
      @media(min-width:900px){.mk-item{grid-template-columns:minmax(0,6fr) minmax(0,5fr)}.mk-item:nth-child(even) .mk-ph{order:2}}
      .mk-ph{aspect-ratio:5/4;max-height:620px}
      .mk-item h3{font-size:clamp(40px,5vw,72px);margin:0}
      .mk-ko{color:var(--color-neon);margin:4px 0 16px}
      .mk-blocks{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));gap:16px 28px}
      .mk-blocks h4{margin:0 0 6px;font-size:15px;color:var(--color-acid)}
      .mk-blocks ul{margin:0 0 6px;padding-left:18px;color:#d9d4ca;font-size:15px}.mk-blocks li{margin:3px 0}
      `}</style>
      <div className="wrap">
        <SectionHead num="05" title="Рынки" kicker="Где Сеул ест по-настоящему">
          Рынок — самый быстрый способ попробовать всё сразу и увидеть город без глянца.
        </SectionHead>
        <div className="mk">
          {markets.map((m) => (
            <article key={m.id} id={`market-${m.id}`} className="mk-item reveal">
              <div className="photo grain mk-ph"><img src={asset(m.photo)} alt={m.name} loading="lazy" decoding="async" /></div>
              <div>
                <h3 className="display">{m.name}</h3>
                <p className="ko mk-ko">{m.ko}</p>
                <div className="mk-blocks">
                  {m.blocks.map((b) => <div key={b.t}><h4>{b.t}</h4><ul>{b.items.map((x) => <li key={x}>{x}</li>)}</ul></div>)}
                </div>
                <div style={{ marginTop: 16 }}><MapLinks q={m.query + " Seoul"} small={false} /></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Lifestyle() {
  return (
    <section className="section">
      <style>{`
      .ls{display:grid;grid-template-columns:minmax(0,1fr);gap:0}
      @media(min-width:900px){.ls{grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:48px}}
      .ls-ph{position:sticky;top:96px;aspect-ratio:3/4;max-height:76svh}
      @media(max-width:899px){.ls-ph{position:relative;top:0;aspect-ratio:16/10;margin-bottom:24px}}
      .ls-row{display:grid;grid-template-columns:48px minmax(0,1fr);gap:12px 20px;padding:24px 0;border-top:1px solid #ffffff1f}
      .ls-row span{font-family:var(--font-display);font-style:italic;color:var(--color-neon);font-size:22px}
      .ls-row h3{font-size:clamp(28px,3vw,40px);margin:0 0 6px;line-height:1}
      .ls-row p{margin:0 0 12px;color:#d9d4ca}
      `}</style>
      <div className="wrap">
        <SectionHead num="06" title="Кафе и лайфстайл" kicker="Кофе, дизайн, бумага и фотобудки">
          Сеул — город, где в кафе ходят смотреть интерьер, а в книжный — за канцелярией. Куда идти за этим настроением.
        </SectionHead>
        <div className="ls">
          <figure className="photo ls-ph reveal" style={{ margin: 0 }}><img src={asset("/img/bookstore.webp")} alt="Большой книжный магазин в Сеуле" loading="lazy" /></figure>
          <div>
            {lifestyle.map((l, i) => (
              <article key={l.title} className="ls-row reveal">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="display">{l.title}</h3>
                  <p>{l.text}</p>
                  <MapLinks q={l.query} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ThingsToDo() {
  return (
    <section className="section">
      <style>{`
      .td{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(300px,100%),1fr));gap:28px 24px}
      .td-card .photo{aspect-ratio:3/2;margin-bottom:14px}
      .td-noph{aspect-ratio:3/2;margin-bottom:14px;display:grid;place-items:end start;padding:16px;background:linear-gradient(135deg,#ff3d7f22,#101211 60%),#101211;border:1px solid #ffffff14}
      .td-noph b{font-family:var(--font-display);font-size:64px;font-weight:500;color:#ffffff22;line-height:1}
      .td-card h3{font-size:32px;margin:0 0 6px;line-height:1}
      .td-card p{margin:0 0 12px;color:#d9d4ca}
      `}</style>
      <div className="wrap">
        <SectionHead num="07" title="Чем заняться" kicker="Идеи, а не обязательная программа" />
        <div className="td">
          {things.map((t, i) => (
            <article key={t.title} className="td-card reveal" style={{ ["--d" as string]: `${(i % 3) * 80}ms` }}>
              {t.photo ? <div className="photo grain"><img src={asset(t.photo)} alt={t.title} loading="lazy" /></div> : <div className="td-noph" aria-hidden><b>{String(i + 1).padStart(2, "0")}</b></div>}
              <h3 className="display">{t.title}</h3>
              <p>{t.text}</p>
              <MapLinks q={t.query} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
