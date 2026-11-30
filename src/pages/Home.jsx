import { Link } from 'react-router-dom';
import { img, srcSet, SITE, PORTFOLIO, CLIENT_STORIES, waLink } from '../data/site.js';
import { POSTS } from '../data/blog.js';
import { WaButton, SectionHead, Quotes, Gallery, WhatsAppForm, WhatsAppIcon, PhoneIcon } from '../components/ui.jsx';
import { PostCard } from './Blog.jsx';
import Quiz from '../components/Quiz.jsx';
import { ToolCards } from './BeautyTools.jsx';
import { TOOLS, toolBySlug } from '../data/tools.js';

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <div className="wrap home-hero-grid">
          <div className="home-hero-text">
            <p className="eyebrow">Delhi · NCR · Dehradun · Rishikesh</p>
            <h1 className="display">Bridal Makeup Artist<br /><em>in the Mountains</em></h1>
            <p className="lead">Hi, I’m Ajita. I create soft, long-lasting bridal looks for weddings by the Ganga and in the hills, and I train new artists to become pros and start a magical career.</p>
            <div className="hero-actions">
              <WaButton text="Hi Ajita! I'd like to book bridal makeup. My wedding date is: ">Book Bridal Makeup</WaButton>
              <Link className="btn btn-ghost" to="/makeup-courses">Explore Courses</Link>
            </div>
            <ul className="hero-stats">
              <li><strong>50+</strong><span>Students Trained</span></li>
              <li><strong>Industry</strong><span>Certified</span></li>
              <li><strong>100%</strong><span>Job Assistance</span></li>
            </ul>
          </div>
          <div className="home-hero-photo">
            <img src={img('about.jpg')} srcSet={srcSet('about.jpg')} sizes="(max-width: 900px) 100vw, 50vw" alt="Ajita Bhadoria, bridal makeup artist, doing a bride’s makeup" fetchpriority="high" />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div className="split-media">
            <img src={img('makeup-artist-at-work.jpg')} srcSet={srcSet('makeup-artist-at-work.jpg')} sizes="(max-width: 900px) 100vw, 50vw" alt="Ajita Bhadoria at work, founder of BlushWithAjita" loading="lazy" />
            <div className="since-badge"><strong>4+</strong><span>Years Experience</span></div>
          </div>
          <div>
            <p className="eyebrow">About BlushWithAjita</p>
            <h2 className="h2">Where beauty meets <em>artistry</em></h2>
            <p>Welcome to BlushWithAjita, where beauty meets artistry, passion meets profession, and every face tells a unique story.</p>
            <p>Founded by <strong>Ajita Bhadoria</strong>, a certified professional makeup artist with years of experience in the beauty industry, BlushWithAjita is more than just a brand. It’s a space where confidence is created, skills are shared, and every individual feels celebrated.</p>
            <p>What started as a passion for colors, brushes, and bridal glam has now grown into a trusted name for luxury makeup services and a certified makeup academy for aspiring artists.</p>
            <p className="muted small">Creating beauty with passion since {SITE.since}.</p>
            <div className="btn-row">
              <Link className="btn btn-gold" to="/makeup-packages">View Packages</Link>
              <Link className="btn btn-outline" to="/makeup-academy">Makeup Academy</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="wrap journey">
          <div>
            <p className="eyebrow">Follow Our Journey</p>
            <h2 className="h2">Latest transformations &amp; <em>behind-the-scenes</em> moments</h2>
            <a className="btn btn-gold" href={SITE.instagram} target="_blank" rel="noopener">@blushwithajita</a>
          </div>
          <video src="/video/ajita-bridal-film-vertical.mp4" poster="/video/ajita-bridal-film-vertical.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="Behind the scenes: bridal makeup in progress" />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Client Stories" title="Why clients choose BlushWithAjita" sub="Discover the transformative experiences of our valued clients." />
          <Quotes items={CLIENT_STORIES} />
        </div>
      </section>

      <section className="section section-cream" id="beauty-quiz">
        <div className="wrap">
          <SectionHead eyebrow="Free Beauty Tools · Take the quiz" title="What’s your skin type?" sub="Five quick questions, an instant result with makeup prep tips. No sign-up needed." />
          <div className="home-quiz">
            <Quiz tool={toolBySlug('skin-type-quiz')} compact />
          </div>
          <h3 className="sub-head center">Discover more about your undertone, face, lips, hair &amp; bridal look</h3>
          <ToolCards tools={TOOLS.filter((t) => t.slug !== 'skin-type-quiz')} />
          <div className="center mt"><Link className="btn btn-outline" to="/beauty-tools">All free beauty tools</Link></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Let’s Chat on WhatsApp!" title="Have questions about our courses or services?" sub="Want to book a consultation? Our team is ready to help you on WhatsApp! Get instant responses and personalized guidance." />
          <div className="cards-3 text-cards center">
            {[['💬', 'Instant Replies', 'Get quick answers to all your questions'], ['📸', 'Share Photos', 'Send us your inspiration photos easily'], ['📅', 'Easy Booking', 'Schedule appointments with just a message']].map(([i, t, d]) => (
              <div className="text-card" key={t}><div className="feature-icon">{i}</div><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
          <div className="center mt"><WaButton>Start WhatsApp Chat Now</WaButton></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap artist-band">
          <div>
            <p className="eyebrow">For Budding Makeup Artists</p>
            <h2 className="h2">Get client leads, ads &amp; <em>business guidance</em></h2>
            <p className="muted">We share genuine bridal leads, run Instagram &amp; Facebook ads for artists and offer one-on-one consultation to help you grow.</p>
          </div>
          <Link className="btn btn-gold" to="/makeup-artist-consultation">Explore Consultation</Link>
        </div>
        <div className="wrap artist-band artist-band-dark">
          <div>
            <p className="eyebrow">Shoots &amp; Celebrity Makeup</p>
            <h2 className="h2">Music videos, ad shoots &amp; <em>celebrity makeup</em></h2>
            <p className="muted">Available for music video, fashion, ad and content shoots, and celebrity and event makeup, on set and camera-ready.</p>
          </div>
          <Link className="btn btn-gold" to="/makeup-packages#shoots">Shoot Makeup</Link>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Portfolio Gallery" title="Our makeup transformations" sub="Explore our stunning collection of makeup transformations showcasing diverse styles, from elegant bridal looks to contemporary glam." />
          <Gallery images={PORTFOLIO} />
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <div className="row-head">
            <div><p className="eyebrow">From the Blog</p><h2 className="h2">Stories from the makeup chair</h2></div>
            <Link className="btn btn-link" to="/blog">All stories →</Link>
          </div>
          <div className="post-grid">{POSTS.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">Get In Touch</p>
            <h2 className="h2">Ready to transform your look?</h2>
            <p className="muted">Ready to transform your look or start your makeup artist journey? Let’s discuss how we can help you achieve your beauty goals.</p>
            <ul className="contact-list">
              <li><a href={waLink()} target="_blank" rel="noopener"><span><WhatsAppIcon size={22} /></span><div><strong>WhatsApp Us</strong>{SITE.phoneDisplay} · Quick responses guaranteed</div></a></li>
              <li><a href={`tel:${SITE.phone}`}><span><PhoneIcon size={20} /></span><div><strong>Call Us</strong>{SITE.phone} · {SITE.callHours}</div></a></li>
              <li><div className="contact-static"><span>⌖</span><div><strong>We Work In</strong>{SITE.areasText}</div></div></li>
            </ul>
          </div>
          <div className="form-card">
            <h3>Book Your Consultation</h3>
            <WhatsAppForm services={['Bridal Makeup', 'Makeup Course', 'Party Makeup', 'Other']} />
          </div>
        </div>
      </section>
    </>
  );
}
