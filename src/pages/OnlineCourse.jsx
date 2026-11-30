import { img, srcSet, altFor, ONLINE } from '../data/site.js';
import { PageHero, SectionHead, WaButton } from '../components/ui.jsx';

export default function OnlineCourse() {
  return (
    <>
      <PageHero eyebrow="Learn from home" title="Online" italic="Makeup Courses" sub="Structured classes and professional guidance, wherever you are." image="bride-pink-1.jpg">
        <WaButton text="Hi Ajita! I'd like a preview of your online makeup courses.">Course Preview</WaButton>
      </PageHero>

      <section className="section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Popular Courses</p>
            <h2 className="h2">Learn makeup <em>online</em></h2>
            <ul className="course-pills">
              {ONLINE.popular.map((c) => (
                <li key={c}>
                  <span>{c}</span>
                  <WaButton className="btn btn-outline btn-sm" text={`Hi Ajita! I'm interested in the ${c}.`}>Enquire</WaButton>
                </li>
              ))}
            </ul>
          </div>
          <div className="split-media">
            <img src={img('makeup-artist-at-work.jpg')} srcSet={srcSet('makeup-artist-at-work.jpg')} sizes="(max-width: 900px) 100vw, 50vw" alt={altFor('makeup-artist-at-work.jpg')} loading="lazy" />
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap narrow center">
          <p>Embracing the changes the pandemic has brought, we’ve taken a step forward in helping students learn makeup artistry online. With structured classes and professional guidance, our online courses are perfect for boosting your skills.</p>
          <SectionHead title="Why Choose Our Online Makeup Courses?" />
          <ul className="why-grid why-grid-left">{ONLINE.why.map((w) => <li key={w}>{w}</li>)}</ul>
          <p className="mt">Join today and take the first step toward mastering makeup artistry from the comfort of your home.</p>
          <WaButton text="Hi Ajita! I'd like to join an online makeup course.">Get in Touch</WaButton>
        </div>
      </section>
    </>
  );
}
