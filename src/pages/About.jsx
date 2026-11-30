import { Link } from 'react-router-dom';
import { img, srcSet, SITE, COURSES, PACKAGES } from '../data/site.js';
import { PageHero, SectionHead, WaButton, MiniCourse, MiniPackage } from '../components/ui.jsx';

export default function About() {
  return (
    <>
      <PageHero eyebrow="About BlushWithAjita" title="Ajita Bhadoria," italic="Bridal Makeup Artist" sub="Where beauty meets artistry, passion meets profession" image="bride-maroon-3.jpg">
        <Link className="btn btn-gold" to="/makeup-courses">Explore Courses</Link>
        <WaButton className="btn btn-ghost" text="Hi Ajita! I'd like to book a consultation.">Book Consultation</WaButton>
      </PageHero>

      <section className="section">
        <div className="wrap split">
          <div className="split-media">
            <img src={img('about.jpg')} srcSet={srcSet('about.jpg')} sizes="(max-width: 900px) 100vw, 50vw" alt="Ajita Bhadoria, makeup artist and founder of BlushWithAjita" loading="lazy" />
            <div className="since-badge"><strong>4+</strong><span>Years Experience</span></div>
          </div>
          <div>
            <p className="eyebrow">About BlushWithAjita</p>
            <h2 className="h2">More than a brand, <em>a movement</em></h2>
            <p>Founded by <strong>{SITE.owner}</strong>, a certified professional makeup artist with years of experience, we’re more than a brand. We’re a movement celebrating individuality through beauty.</p>
            <p>What began as a passion for bridal glam has blossomed into a premier destination for luxury makeup services and professional artistry education.</p>
            <div className="btn-row">
              <WaButton>📱 WhatsApp Us</WaButton>
              <Link className="btn btn-outline" to="/makeup-packages">View Services</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <SectionHead eyebrow="Our Makeup Philosophy" title="Makeup isn’t about masking. It’s about magnifying your natural beauty." />
          <div className="cards-3 text-cards">
            {[
              ['Enhance Natural Beauty', 'We highlight your unique features rather than covering them up'],
              ['Creative Expression', 'Makeup as an art form to express your personality'],
              ['Education Focus', 'Empowering you with skills and knowledge'],
            ].map(([t, d]) => <div className="text-card" key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Our Services" title="Everything for your beauty journey" sub="From professional makeup services to comprehensive training programs, we offer everything you need for your beauty journey." />
          <h3 className="sub-head">Academy Courses</h3>
          <div className="mini-grid">{COURSES.map((c) => <MiniCourse key={c.id} c={c} />)}</div>
          <h3 className="sub-head">Makeup Packages</h3>
          {Object.entries(PACKAGES).map(([cat, { items }]) => (
            <div key={cat} className="mini-group">
              <p className="eyebrow">{cat}</p>
              <div className="mini-grid">{items.map((p) => <MiniPackage key={p.name} p={p} />)}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <SectionHead title="Why Choose BlushWithAjita?" />
          <ul className="why-grid">
            {['Personalized 1-on-1 mentorship', 'Government-certified programs', 'Real bridal event experience', 'Cruelty-free premium products', 'Business development training', 'Lifetime artist support'].map((w) => <li key={w}>{w}</li>)}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Let’s Create Beauty Together</p>
            <h2 className="h2">Reach out for courses, bookings, or collaborations</h2>
            <ul className="plain-list">
              <li>📞 <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a></li>
              <li>📍 We work in {SITE.areasText}</li>
              <li>📸 <a href={SITE.instagram} target="_blank" rel="noopener">{SITE.instagramHandle}</a></li>
            </ul>
            <WaButton>Start Conversation</WaButton>
          </div>
          <div>
            <p className="eyebrow">Ready to Begin Your Journey?</p>
            <div className="journey-grid">
              {[
                ['Makeup Services', 'Bridal, party, and special event makeup', '/makeup-packages'],
                ['Academy Courses', 'Professional certification programs', '/makeup-courses'],
                ['Workshops', 'Self-grooming and skill enhancement', '/makeup-academy'],
                ['Consultations', 'Personalized beauty guidance', '/contact'],
                ['For Makeup Artists', 'Client leads, ads & business consultation', '/makeup-artist-consultation'],
              ].map(([t, d, to]) => <Link className="text-card link-card" key={t} to={to}><h3>{t}</h3><p>{d}</p></Link>)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
