import { COURSES, SUCCESS_STORIES, STUDENT_GALLERY } from '../data/site.js';
import { PageHero, SectionHead, WaButton, Quotes, Gallery, CtaBand, inr, Price } from '../components/ui.jsx';

export default function MakeupCourses() {
  return (
    <>
      <PageHero eyebrow="Courses" title="Professional" italic="Makeup Courses" sub="Transform your passion into a thriving career with our industry-leading training programs" image="bride-red-velvet-2.jpg">
        <WaButton text="Hi Ajita! I'd like to book a free consultation about your courses.">Book a Free Consultation</WaButton>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Our Signature Courses" title="The perfect program for your goals" sub="Whether you’re starting your journey or upgrading your skills, we have the perfect program to match your goals." />
          <div className="course-list">
            {COURSES.map((c) => (
              <article className="course-card" key={c.id}>
                <header>
                  <div>
                    <h3>{c.name}</h3>
                    <p className="muted">{c.blurb}</p>
                  </div>
                  <div className="course-price">
                    <strong><Price n={c.price} /></strong>
                    <span>★ {c.rating} rating</span>
                  </div>
                </header>
                <ul className="course-tags"><li>{c.duration}</li><li>{c.level}</li><li>Certification</li><li>{c.mode}</li></ul>
                <div className="course-cols">
                  <div><h4>What You’ll Learn:</h4><ul className="ticks">{c.learn.map((i) => <li key={i}>{i}</li>)}</ul></div>
                  <div><h4>Course Includes:</h4><ul className="ticks">{c.includes.map((i) => <li key={i}>{i}</li>)}</ul></div>
                </div>
                <div className="btn-row">
                  <WaButton text={`Hi Ajita! I want to enroll in the ${c.name} (${inr(c.price)}).`}>💬 Enroll Now – WhatsApp</WaButton>
                  <WaButton className="btn btn-outline" text={`Hi Ajita! I'd like a free demo for the ${c.name}.`}>🎯 Free Demo</WaButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <SectionHead title="Why Learn With Us?" />
          <div className="cards-3 text-cards">
            {[
              ['Industry-Standard Training', 'Learn techniques used by professional MUAs with high-end products and tools'],
              ['Hands-On Practice', 'Work on live models and build your portfolio with professional photoshoots'],
              ['Business Growth', 'Learn how to market your services and build a successful makeup business'],
            ].map(([t, d]) => <div className="text-card" key={t}><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap"><SectionHead title="Success Stories" /><Quotes items={SUCCESS_STORIES} /></div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <SectionHead title="Student Work Gallery" sub="Discover the amazing transformations created by our talented students during their training" />
          <Gallery images={STUDENT_GALLERY} label="Course Work" />
        </div>
      </section>

      <CtaBand title="Ready to Start Your" italic="Makeup Journey?" sub="Limited seats available for our next batch. Book your spot today!">
        <WaButton text="Hi Ajita! I'd like to book a free demo class.">Book a Free Demo Class</WaButton>
        <WaButton className="btn btn-ghost" text="Hi Ajita! Please share your course details.">Get Course Details</WaButton>
      </CtaBand>
    </>
  );
}
