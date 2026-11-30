import { useEffect, useState } from 'react';
import { img, srcSet, waLink, altFor } from '../data/site.js';

// Indian number format (₹2,500 · ₹21,000 · ₹1,50,000) written by hand, so every phone shows
// commas. toLocaleString depends on the device and some in-app browsers print "21.000".
export const inr = (n) => {
  const s = String(Math.round(n));
  if (s.length <= 3) return '₹' + s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `₹${rest},${last3}`;
};

// Price for display: same text, but each comma is drawn in the bold sans font so it is easy to see.
export const Price = ({ n }) => <>{inr(n).split(',').flatMap((part, i) => (i ? [<span key={i} className="price-comma">,</span>, part] : [part]))}</>;

export function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.32l-.35-.2-3.57.93.95-3.48-.22-.36a9.42 9.42 0 0 1-1.45-5.03c0-5.2 4.24-9.44 9.45-9.44 2.52 0 4.89.99 6.67 2.77a9.37 9.37 0 0 1 2.76 6.68c0 5.21-4.24 9.45-9.43 9.45M20.08 3.9A11.3 11.3 0 0 0 12.05.58C5.79.58.7 5.67.7 11.93c0 2 .52 3.95 1.52 5.67L.6 23.5l6.04-1.58a11.33 11.33 0 0 0 5.41 1.38h.01c6.25 0 11.35-5.1 11.35-11.36 0-3.03-1.18-5.88-3.33-8.03" />
    </svg>
  );
}

export function WaButton({ text, children, className = 'btn btn-gold' }) {
  return (
    <a className={className} href={waLink(text)} target="_blank" rel="noopener">
      <WhatsAppIcon /> {children}
    </a>
  );
}

export function PageHero({ eyebrow, title, italic, sub, image, children, tall }) {
  return (
    <section className={`page-hero ${tall ? 'is-tall' : ''}`}>
      {image && <img className="page-hero-bg" src={img(image)} srcSet={srcSet(image)} sizes="100vw" alt={altFor(image)} fetchpriority="high" />}
      <div className="page-hero-scrim" />
      <div className="wrap page-hero-inner">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="display">{title}{italic && <><br /><em>{italic}</em></>}</h1>
        {sub && <p className="lead">{sub}</p>}
        {children && <div className="hero-actions">{children}</div>}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, sub, center = true }) {
  return (
    <div className={`section-head ${center ? 'center' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="h2">{title}</h2>
      {sub && <p className="muted">{sub}</p>}
    </div>
  );
}

// Full package card (Packages page)
export function PackageCard({ p }) {
  return (
    <article className={`pkg ${p.popular ? 'is-popular' : ''}`}>
      {p.popular && <span className="pkg-badge">Most Popular</span>}
      <div className="pkg-icon" aria-hidden="true">{p.icon}</div>
      <h3>{p.name}</h3>
      <p className="pkg-note">{p.tagline}</p>
      <div className="pkg-price"><Price n={p.price} /></div>
      <p className="pkg-hours">Duration: {p.hours}</p>
      <p className="pkg-label">What’s included:</p>
      <ul className="ticks">{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
      <p className="pkg-tip">💡 {p.note}</p>
      <WaButton className={`btn ${p.popular ? 'btn-gold' : 'btn-outline'}`} text={`Hi Ajita! I'd like to book the ${p.name} package (${inr(p.price)}). My date is: `}>
        {p.popular ? 'Book Now – Popular' : 'Book Now'}
      </WaButton>
    </article>
  );
}

// Compact package card (About page)
export function MiniPackage({ p }) {
  return (
    <div className={`mini-card ${p.popular ? 'is-popular' : ''}`}>
      <h4>{p.short}</h4>
      <div className="mini-price"><Price n={p.price} /></div>
      <ul>{p.summary.map((s) => <li key={s}>{s}</li>)}</ul>
      <WaButton className="btn btn-outline btn-sm" text={`Hi Ajita! I'd like to book ${p.name} (${inr(p.price)}).`}>Book Now</WaButton>
    </div>
  );
}

// Compact course card (About page)
export function MiniCourse({ c }) {
  return (
    <div className="mini-card">
      <h4>{c.name}</h4>
      <div className="mini-price"><Price n={c.price} /></div>
      <p className="mini-sub">{c.short}</p>
      <ul>{c.highlights.map((s) => <li key={s}>{s}</li>)}</ul>
      <WaButton className="btn btn-outline btn-sm" text={`Hi Ajita! I want to enroll in the ${c.name} (${inr(c.price)}).`}>Enroll Now</WaButton>
    </div>
  );
}

export function Quotes({ items }) {
  return (
    <div className="quotes">
      {items.map((t) => (
        <figure className="quote" key={t.name}>
          <div className="stars" aria-label="5 stars">★★★★★</div>
          <blockquote>“{t.quote}”</blockquote>
          <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
        </figure>
      ))}
    </div>
  );
}

export function Gallery({ images, label = 'Bridal Look', limit, uniform }) {
  const [active, setActive] = useState(null);
  const list = limit ? images.slice(0, limit) : images;
  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null);
      if (e.key === 'ArrowRight') setActive((a) => (a + 1) % list.length);
      if (e.key === 'ArrowLeft') setActive((a) => (a - 1 + list.length) % list.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, list.length]);

  return (
    <>
      <div className={`masonry ${uniform ? 'is-uniform' : ''}`}>
        {list.map((src, i) => (
          <button key={src} className="masonry-item" onClick={() => setActive(i)} aria-label={`View ${label} #${i + 1}`}>
            <img src={img(src)} srcSet={srcSet(src)} sizes="(max-width: 760px) 50vw, 25vw" alt={altFor(src, `${label} by BlushWithAjita`)} loading="lazy" decoding="async" />
            <span className="masonry-cap">{label} #{i + 1}<small>View Details</small></span>
          </button>
        ))}
      </div>
      {active !== null && (
        <div className="lightbox" onClick={() => setActive(null)} role="dialog" aria-modal="true">
          <button className="lb-close" aria-label="Close">×</button>
          <button className="lb-nav lb-prev" aria-label="Previous" onClick={(e) => { e.stopPropagation(); setActive((active - 1 + list.length) % list.length); }}>‹</button>
          <img src={img(list[active])} srcSet={srcSet(list[active])} sizes="90vw" alt={altFor(list[active], label)} onClick={(e) => e.stopPropagation()} />
          <button className="lb-nav lb-next" aria-label="Next" onClick={(e) => { e.stopPropagation(); setActive((active + 1) % list.length); }}>›</button>
        </div>
      )}
    </>
  );
}

export function CtaBand({ title, italic, sub, children }) {
  return (
    <section className="cta-band">
      <div className="wrap center">
        <h2 className="h2 on-dark">{title}{italic && <><br /><em>{italic}</em></>}</h2>
        {sub && <p className="lead on-dark">{sub}</p>}
        <div className="hero-actions center-actions">{children}</div>
      </div>
    </section>
  );
}

// Enquiry form: nothing is stored or sent to a server; it opens WhatsApp with a pre-filled message.
export function WhatsAppForm({ services, withDate = false, submitLabel = 'Send Message' }) {
  const [f, setF] = useState({ name: '', phone: '', service: services?.[0] || '', date: '', msg: '' });
  const up = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const text = [
      `Hi Ajita! I'm ${f.name}.`,
      f.phone && `Phone: ${f.phone}`,
      services && `Service: ${f.service}`,
      f.date && `Date: ${f.date}`,
      f.msg && `Message: ${f.msg}`,
    ].filter(Boolean).join('\n');
    window.open(waLink(text), '_blank', 'noopener');
  };
  return (
    <form className="wa-form" onSubmit={submit}>
      <label>Full Name *<input required value={f.name} onChange={up('name')} placeholder="Your name" /></label>
      <label>Phone Number *<input required type="tel" value={f.phone} onChange={up('phone')} placeholder="+91" /></label>
      {services && (
        <label className={withDate ? '' : 'full'}>Select Service
          <select value={f.service} onChange={up('service')}>{services.map((o) => <option key={o}>{o}</option>)}</select>
        </label>
      )}
      {withDate && <label>Event date<input type="date" value={f.date} onChange={up('date')} /></label>}
      <label className="full">Message *<textarea required rows={4} value={f.msg} onChange={up('msg')} placeholder="Tell us about your requirement" /></label>
      <button className="btn btn-gold full" type="submit"><WhatsAppIcon /> {submitLabel}</button>
      <p className="form-note full">Your message opens in WhatsApp. Nothing is stored on this website.</p>
    </form>
  );
}

export function PhoneIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

// Google map of a place or service area (no API key needed). Lazy-loaded so it never slows the page.
export function MapEmbed({ query, title, zoom = 11 }) {
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=${zoom}&output=embed`;
  return (
    <div className="map-embed">
      <iframe title={title || `Map of ${query}`} src={src} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
    </div>
  );
}

// "Find us / Review us on Google" buttons: shown only once the Google Business Profile links are set in site.js.
export function GoogleLinks({ SITE }) {
  if (!SITE.gbpUrl && !SITE.reviewUrl) return null;
  return (
    <div className="btn-row center-actions">
      {SITE.gbpUrl && <a className="btn btn-outline" href={SITE.gbpUrl} target="_blank" rel="noopener">View us on Google</a>}
      {SITE.reviewUrl && <a className="btn btn-gold" href={SITE.reviewUrl} target="_blank" rel="noopener">★ Review us on Google</a>}
    </div>
  );
}

// Social icons (single-colour, inherit text colour)
export function InstagramIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function FacebookIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21.9v-7.7h2.6l.4-3h-3V9.3c0-.9.3-1.5 1.5-1.5h1.6V5.1a21 21 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6v7.7a10 10 0 1 1 3.1 0z" />
    </svg>
  );
}
export function GoogleIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3zM12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22zM6.4 14a6 6 0 0 1 0-3.9V7.5H3.1a10 10 0 0 0 0 9zM12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.5l3.3 2.6C7.2 7.7 9.4 5.9 12 5.9z" />
    </svg>
  );
}
