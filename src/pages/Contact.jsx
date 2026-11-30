import { useState } from 'react';
import { SITE, waLink } from '../data/site.js';
import { Link } from 'react-router-dom';
import { PageHero, WhatsAppForm, WhatsAppIcon, WaButton, PhoneIcon, MapEmbed, GoogleLinks } from '../components/ui.jsx';

function CopyButton({ value }) {
  const [done, setDone] = useState(false);
  return (
    <button type="button" className="copy-btn" onClick={() => { navigator.clipboard?.writeText(value); setDone(true); setTimeout(() => setDone(false), 1500); }}>
      {done ? 'Copied' : 'Copy'}
    </button>
  );
}

const CITY_PAGES = { Rishikesh: '/bridal-makeup-artist-rishikesh', Dehradun: '/bridal-makeup-artist-dehradun', Haridwar: '/bridal-makeup-artist-haridwar', Mussoorie: '/bridal-makeup-artist-mussoorie' };

export default function Contact() {
  const cards = [
    { icon: <WhatsAppIcon size={22} />, title: 'WhatsApp (Fastest Response)', value: '8178936014', note: SITE.workingHours, href: waLink() },
    { icon: <PhoneIcon size={20} />, title: 'Phone', value: SITE.phone, note: SITE.workingHours, href: `tel:${SITE.phone}` },
    { icon: '✉', title: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: '◎', title: 'Instagram', value: SITE.instagramHandle, href: SITE.instagram },
    { icon: '⌖', title: 'We Work In', value: SITE.areasText, note: 'We come to your home or venue' },
    { icon: '◷', title: 'Working Hours', value: SITE.workingHours, note: 'Flexible timing available' },
  ];
  return (
    <>
      <PageHero eyebrow="Contact · Get In Touch" title="Book Your Bridal" italic="Makeup Artist" sub="Let’s create something beautiful together" image="bride-pink-seated.jpg">
        <WaButton>Start Conversation</WaButton>
      </PageHero>

      <section className="section">
        <div className="wrap contact-grid">
          <div>
            <h2 className="h2">We’d Love to Hear From You</h2>
            <p className="muted">Whether you’re a bride-to-be, a makeup enthusiast, or someone ready to start their journey as a certified makeup artist, we’re here to help you every step of the way.</p>
            <ul className="contact-list">
              {cards.map((c) => {
                const body = <><span>{c.icon}</span><div><strong>{c.title}</strong>{c.value}{c.note && <small>{c.note}</small>}</div></>;
                return (
                  <li key={c.title} className="contact-row">
                    {c.href
                      ? <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener">{body}</a>
                      : <div className="contact-static">{body}</div>}
                    <CopyButton value={c.value} />
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="form-card">
            <h3>Send us a Message</h3>
            <WhatsAppForm />
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap narrow center">
          <p className="eyebrow">Where We Work</p>
          <h2 className="h2">We come to you</h2>
          <p>We work across <strong>{SITE.areasText}</strong>, at your home, hotel or wedding venue.</p>
          <ul className="city-list">{SITE.areas.map((a) => <li key={a}>{CITY_PAGES[a] ? <Link to={CITY_PAGES[a]}>{a}</Link> : <span>{a}</span>}</li>)}</ul>
          <MapEmbed query="Rishikesh, Uttarakhand" title="BlushWithAjita is based in Rishikesh, Uttarakhand" zoom={10} />
          <GoogleLinks SITE={SITE} />
        </div>
      </section>
    </>
  );
}
