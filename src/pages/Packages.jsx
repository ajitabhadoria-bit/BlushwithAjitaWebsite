import { useState } from 'react';
import { PACKAGES, ADDITIONAL_SERVICES, PACKAGE_GALLERY } from '../data/site.js';
import { PageHero, SectionHead, PackageCard, Gallery, CtaBand, WaButton } from '../components/ui.jsx';

const SHOOTS = [
  ['🎬', 'Music Video Shoots', 'Character and performance looks that hold up under lights, close-ups and long shoot days.'],
  ['📸', 'Ad, Fashion & Editorial', 'Commercial, catalogue, editorial and portfolio shoots, from clean beauty to bold creative looks.'],
  ['⭐', 'Celebrity & Event Makeup', 'Red-carpet, stage and event-ready makeup with discreet, professional on-set support.'],
  ['🎥', 'Film, Reels & Content', 'Makeup for short films, brand reels and influencer content, built for HD cameras.'],
  ['💄', 'On-Set Touch-ups', 'Continuity checks and touch-ups between takes so every shot matches.'],
  ['🚐', 'We Come to Set', 'Full professional kit on location, with a team for larger casts on request.'],
];

export default function Packages() {
  const tabs = Object.keys(PACKAGES);
  const [tab, setTab] = useState(tabs[0]);
  const items = PACKAGES[tab].items;
  return (
    <>
      <PageHero eyebrow="Makeup Packages" title="Bridal Makeup" italic="Packages" sub="Choose from our curated packages designed for every special occasion" image="bride-red-2.jpg" />

      <section className="section">
        <div className="wrap">
          <SectionHead title="Find your perfect package" />
          <div className="tabs" role="tablist">
            {tabs.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'is-active' : ''} onClick={() => setTab(t)}>
                {PACKAGES[t].icon} {t}
              </button>
            ))}
          </div>
          <div className={`pkg-grid count-${items.length}`}>{items.map((p) => <PackageCard key={p.name} p={p} />)}</div>
        </div>
      </section>

      <section className="section section-dark" id="shoots">
        <div className="wrap">
          <SectionHead eyebrow="Shoots & Celebrity Makeup" title="On set, camera-ready, every take" sub="We’re available for music videos, ad & fashion shoots and celebrity makeup across Delhi, NCR, Dehradun, Rishikesh, Mussoorie and Haridwar." />
          <div className="cards-3 shoot-cards">
            {SHOOTS.map(([icon, t, d]) => (
              <div className="text-card" key={t}><div className="feature-icon">{icon}</div><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
          <div className="center mt">
            <WaButton text="Hi Ajita! I'd like makeup for a shoot. Type of shoot: , Date: , Location: , Number of artists/models: ">Enquire for a Shoot</WaButton>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <SectionHead title="Our Work Gallery" sub="See our beautiful makeup transformations across different packages and occasions" />
          <Gallery images={PACKAGE_GALLERY} label="Look" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead title="Additional Services" sub="Enhance your experience with our additional services" />
          <div className="cards-3 text-cards center">
            {ADDITIONAL_SERVICES.map(([t, d]) => <div className="text-card" key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <CtaBand title="Ready to Book Your" italic="Perfect Look?" sub="Contact us today to discuss your requirements and book your session">
        <WaButton>📱 WhatsApp Us</WaButton>
        <WaButton className="btn btn-ghost" text="Hi Ajita! I'd like a quote. Package: , Date: , Venue: ">Get Quote</WaButton>
      </CtaBand>
    </>
  );
}
