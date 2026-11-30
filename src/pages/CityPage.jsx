import { Link } from 'react-router-dom';
import { img, srcSet, SITE, PACKAGES, CLIENT_STORIES } from '../data/site.js';
import { POSTS } from '../data/blog.js';
import { CITIES } from '../data/cities.js';
import { PageHero, SectionHead, PackageCard, Gallery, CtaBand, WaButton, MapEmbed, GoogleLinks, Quotes } from '../components/ui.jsx';
import { PostCard } from './Blog.jsx';

export default function CityPage({ city: c }) {
  const bookText = `Hi Ajita! I'm looking for a bridal makeup artist in ${c.city}. My wedding date is: `;
  const related = c.related.map((s) => POSTS.find((p) => p.slug === s)).filter(Boolean);
  const other = CITIES.filter((x) => x.slug !== c.slug);
  return (
    <>
      <PageHero eyebrow={`${c.city} · Uttarakhand`} title="Bridal Makeup Artist" italic={`in ${c.city}`} sub={c.heroSub} image={c.hero} tall>
        <WaButton text={bookText}>Check My Date</WaButton>
        <Link className="btn btn-ghost" to="/makeup-packages">See All Packages</Link>
      </PageHero>

      <section className="section">
        <div className="wrap split">
          <div className="split-media">
            <img src={img('about.jpg')} srcSet={srcSet('about.jpg')} sizes="(max-width: 900px) 100vw, 50vw" alt={`Ajita Bhadoria, bridal makeup artist in ${c.city}, doing a bride’s makeup`} loading="lazy" />
          </div>
          <div>
            <p className="eyebrow">Your {c.city} wedding</p>
            <h2 className="h2">Bridal makeup that <em>lasts all day</em></h2>
            {c.intro.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            <div className="btn-row">
              <WaButton text={bookText}>Book on WhatsApp</WaButton>
              <a className="btn btn-outline" href={`tel:${SITE.phone}`}>Call {SITE.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <SectionHead eyebrow={`Why ${c.city} brides choose BlushWithAjita`} title="Planned around your venue and timings" />
          <div className="cards-3 text-cards center">
            {c.why.map(([i, t, d]) => <div className="text-card" key={t}><div className="feature-icon">{i}</div><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={`${c.city} bridal portfolio`} title={`Brides of ${c.city}`} sub="A few of the bridal looks from weddings in and around the city." />
          <Gallery images={c.gallery} label={`${c.city} Bride`} />
        </div>
      </section>

      {c.scenes.length > 0 && (
        <section className="section section-cream">
          <div className="wrap">
            <SectionHead eyebrow={`Getting married in ${c.city}`} title={`The beauty of ${c.city}`} sub={`Some of the places couples love for weddings and pre-wedding shoots in and around ${c.city}.`} />
            <div className="scenes">
              {c.scenes.map((x) => (
                <figure className="scene" key={x.src}>
                  <img src={img(x.src)} srcSet={srcSet(x.src)} sizes="(max-width: 760px) 100vw, 490px" alt={x.alt} loading="lazy" decoding="async" />
                  <figcaption>
                    <strong>{x.caption}</strong>
                    <small>Photo: <a href={x.source} target="_blank" rel="noopener">{x.credit}</a>, <a href={x.licenseUrl} target="_blank" rel="noopener license">{x.license}</a></small>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow={`Bridal makeup price in ${c.city}`} title="Bridal packages" sub="Same transparent prices across Uttarakhand. Travel outside the city is quoted on WhatsApp." />
          <div className={`pkg-grid count-${PACKAGES.Bridal.items.length}`}>{PACKAGES.Bridal.items.map((p) => <PackageCard key={p.name} p={p} />)}</div>
          <p className="center muted mt">Engagement makeup from ₹9,000 · Party &amp; family makeup from ₹2,500 · <Link to="/makeup-packages">All packages</Link></p>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap narrow center">
          <p className="eyebrow">Where I work</p>
          <h2 className="h2">{c.areasTitle}</h2>
          <p>I come to your home, hotel or wedding venue. Not on the list? Message me, I travel across Uttarakhand.</p>
          <ul className="city-list">{c.areas.map((a) => <li key={a}><span>{a}</span></li>)}</ul>
          <MapEmbed query={c.mapQuery} title={`Bridal makeup service area: ${c.city}`} />
          <GoogleLinks SITE={SITE} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Client stories" title="What brides say" />
          <Quotes items={CLIENT_STORIES.slice(0, 2)} />
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap narrow">
          <SectionHead eyebrow="FAQ" title={`Bridal makeup in ${c.city}: your questions`} />
          <div className="faq">
            {c.faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="row-head">
              <div><p className="eyebrow">From the blog</p><h2 className="h2">Planning a {c.city} wedding?</h2></div>
              <Link className="btn btn-link" to="/blog">All stories →</Link>
            </div>
            <div className="post-grid">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
          </div>
        </section>
      )}

      <CtaBand title={`Getting married in ${c.city}?`} italic="Let’s check your date" sub={`Also available in ${other.map((o) => o.city).join(', ')} and Delhi NCR.`}>
        <WaButton text={bookText}>Check My Date on WhatsApp</WaButton>
        {other.map((o) => <Link key={o.slug} className="btn btn-ghost" to={o.path}>Bridal makeup in {o.city}</Link>)}
      </CtaBand>
    </>
  );
}

