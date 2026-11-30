import { useState } from 'react';
import { Link } from 'react-router-dom';
import { img, srcSet, SITE, COURSES, ACADEMY_GALLERY } from '../data/site.js';
import { PageHero, SectionHead, WaButton, Gallery, CtaBand, inr, Price } from '../components/ui.jsx';

export default function MakeupAcademy() {
  const [tab, setTab] = useState(COURSES[0].id);
  const c = COURSES.find((x) => x.id === tab);
  return (
    <>
      <PageHero eyebrow="BlushWithAjita · Since 2022" title="Makeup" italic="Academy" sub="Hands-on professional makeup training with bridal makeup artist Ajita Bhadoria. Turn your passion into a profession." image="makeup-artist-at-work.jpg">
        <Link className="btn btn-gold" to="/makeup-courses">Explore Courses</Link>
        <Link className="btn btn-ghost" to="/contact">Contact Us</Link>
      </PageHero>

      <section className="section">
        <div className="wrap narrow center">
          <p className="eyebrow">About the Academy</p>
          <h2 className="h2">Empowering women through <em>makeup artistry</em></h2>
          <p>At BlushWithAjita Academy, we transform makeup enthusiasts into professional artists. Our comprehensive training programs combine technical skills with creative expression, business knowledge with hands-on practice, and traditional techniques with modern trends.</p>
        </div>
        <div className="wrap stats-row">
          {[['4+', 'Years Experience'], ['50+', 'Students Trained'], ['100%', 'Practical Learning'], ['24/7', 'Career Support']].map(([n, l]) => (
            <div key={l}><strong>{n}</strong><span>{l}</span></div>
          ))}
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap split">
          <div className="split-media"><img src={img('picture4.jpg')} srcSet={srcSet('picture4.jpg')} sizes="(max-width: 900px) 100vw, 50vw" alt="Ajita Bhadoria demonstrating eye makeup on a model during a makeup class" loading="lazy" /></div>
          <div>
            <p className="eyebrow">Our Teaching Philosophy</p>
            <h2 className="h2">We believe in <em className="nowrap">learning by doing</em></h2>
            <p>Our hands-on, in-person training gives you real experience with:</p>
            <ul className="ticks">
              <li>Live model practice sessions</li>
              <li>Industry-standard products and tools</li>
              <li>Current market trends and techniques</li>
              <li>Business development guidance</li>
            </ul>
            <Link className="btn btn-outline" to="/contact">Talk to Us</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Why BlushWithAjita" title="Why train with us?" />
          <div className="cards-4 text-cards center">
            {[
              ['👩‍🏫', 'Personalized Training', '1:1 attention with batch sizes limited to 8 students'],
              ['🎓', 'Professional Certification', 'Industry-recognized certification upon completion'],
              ['💄', 'Product Knowledge', 'Training with premium, cruelty-free products'],
              ['🤝', 'Lifetime Support', 'Ongoing guidance even after course completion'],
            ].map(([i, t, d]) => <div className="text-card" key={t}><div className="feature-icon">{i}</div><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <SectionHead eyebrow="Courses" title="Choose your course" />
          <div className="tabs" role="tablist">
            {COURSES.map((x) => (
              <button key={x.id} role="tab" aria-selected={tab === x.id} className={tab === x.id ? 'is-active' : ''} onClick={() => setTab(x.id)}>{x.tab}</button>
            ))}
          </div>
          <div className="course-detail">
            <div className="course-facts">
              <h3>{c.name}</h3>
              <dl>
                <dt>Duration</dt><dd>{c.duration}</dd>
                <dt>Price</dt><dd><Price n={c.price} /></dd>
                <dt>Mode</dt><dd>{c.mode}</dd>
                <dt>Level</dt><dd>{c.level}</dd>
                <dt>Certification</dt><dd>{c.cert}</dd>
              </dl>
              <WaButton text={`Hi Ajita! I want to enroll in the ${c.name} (${inr(c.price)}).`}>Enroll Now</WaButton>
            </div>
            <div className="course-lists">
              <div><h4>What you’ll learn</h4><ul className="ticks">{c.learn.map((i) => <li key={i}>{i}</li>)}</ul></div>
              <div><h4>What’s included</h4><ul className="ticks">{c.includes.map((i) => <li key={i}>{i}</li>)}</ul></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Inside the academy" title="Academy gallery" />
          <Gallery images={ACADEMY_GALLERY} label="Academy Moment" uniform />
          <div className="center mt"><a className="btn btn-outline" href={SITE.instagram} target="_blank" rel="noopener">View More on Instagram</a></div>
        </div>
      </section>

      <CtaBand title="Ready to Start Your" italic="Makeup Career?" sub="Join our next batch and transform your passion into a profession with expert guidance and hands-on training">
        <WaButton text="Hi Ajita! I'd like to book a free demo class.">Book a Free Demo Class</WaButton>
        <WaButton className="btn btn-ghost">WhatsApp Us</WaButton>
      </CtaBand>
    </>
  );
}
