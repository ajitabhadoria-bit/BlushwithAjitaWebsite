import { Link } from 'react-router-dom';
import { img, srcSet } from '../data/site.js';
import { PageHero, SectionHead, WaButton, WhatsAppForm, CtaBand } from '../components/ui.jsx';

const SERVICES = [
  {
    icon: '📩',
    title: 'Client Leads',
    text: 'We receive more bridal and party enquiries than we can take. We pass genuine client leads to trusted artists in their own city, anywhere in India.',
    points: ['Bridal, engagement & party enquiries', 'Leads matched to your city and budget', 'Destination wedding opportunities'],
  },
  {
    icon: '📣',
    title: 'Ads for Makeup Artists',
    text: 'We plan and run Instagram & Facebook ads that put your work in front of brides in your area, so you get enquiries directly on WhatsApp.',
    points: ['Ad strategy for your city', 'Creatives from your best looks', 'Budget planning & monthly review'],
  },
  {
    icon: '💡',
    title: 'Business Consultation',
    text: 'One-on-one guidance from a working bridal artist on everything beyond the brush: pricing, packages and turning enquiries into bookings.',
    points: ['Pricing & package design', 'Portfolio & Instagram profile review', 'Handling enquiries and closing bookings'],
  },
];

const STEPS = [
  ['Book a consultation', 'Message us on WhatsApp with your city, your Instagram and what you need help with.'],
  ['Understand your goals', 'A one-on-one call to look at your work, your pricing and where your clients come from.'],
  ['Get your growth plan', 'We suggest the right mix of leads, ads and guidance for your stage and budget.'],
  ['Grow with support', 'Ongoing check-ins as your enquiries and bookings start to grow.'],
];

const FOR_WHO = [
  'Budding makeup artists who have just finished a course',
  'Artists with great work but too few enquiries',
  'Freshers wondering how much to charge',
  'Artists ready to run ads but unsure where to start',
];

export default function ArtistConsultation() {
  return (
    <>
      <PageHero eyebrow="For Makeup Artists" title="Grow Your" italic="Makeup Business" sub="Client leads, ads and one-on-one consultation for budding makeup artists across India." image="makeup-artist-at-work.jpg">
        <WaButton text="Hi Ajita! I'm a makeup artist and I'd like a consultation for leads / ads. My city: , Instagram: ">Book a Consultation</WaButton>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="What We Offer" title="Leads, ads & guidance in one place" sub="Talent gets you started. Clients keep you going. We help budding artists with both." />
          <div className="cards-3">
            {SERVICES.map((s) => (
              <div className="text-card service-tile" key={s.title}>
                <div className="feature-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <ul className="ticks">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap split">
          <div className="split-media"><img src={img('about.jpg')} srcSet={srcSet('about.jpg')} sizes="(max-width: 900px) 100vw, 50vw" alt="Ajita Bhadoria doing a bride’s makeup" loading="lazy" /></div>
          <div>
            <p className="eyebrow">Who It’s For</p>
            <h2 className="h2">From the makeup chair <em>to a full calendar</em></h2>
            <ul className="ticks">{FOR_WHO.map((w) => <li key={w}>{w}</li>)}</ul>
            <p className="muted">Still learning? Start with our <Link to="/makeup-courses">professional makeup courses</Link>, then grow with consultation.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="How It Works" title="Four simple steps" />
          <ol className="steps">
            {STEPS.map(([t, d], i) => (
              <li key={t}><span className="step-num">{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap narrow">
          <SectionHead eyebrow="Book a Consultation" title="Tell us about your work" sub="Your details open in WhatsApp. Nothing is stored on this website." />
          <div className="form-card">
            <WhatsAppForm services={['Client leads', 'Instagram / Facebook ads', 'Business consultation', 'All of these']} submitLabel="Send on WhatsApp" />
          </div>
        </div>
      </section>

      <CtaBand title="Ready to get" italic="more clients?" sub="Message Ajita on WhatsApp and let’s plan your growth.">
        <WaButton text="Hi Ajita! I'm a makeup artist and want help getting more clients.">Chat on WhatsApp</WaButton>
      </CtaBand>
    </>
  );
}
