import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { SITE, waLink } from '../data/site.js';
import { routeMeta } from '../data/seo.js';
import { WhatsAppIcon, PhoneIcon, InstagramIcon, FacebookIcon, GoogleIcon } from './ui.jsx';

const NAV = [
  ['/', 'Home'],
  ['/about', 'About'],
  ['/makeup-academy', 'Makeup Academy'],
  ['/makeup-courses', 'Courses'],
  ['/makeup-packages', 'Packages'],
  ['/makeup-artist-consultation', 'For Artists'],
  ['/beauty-tools', 'Free Tools'],
  ['/blog', 'Blog'],
  ['/contact', 'Contact'],
];

const QUICK_LINKS = [['/', 'Home'], ['/about', 'About Us'], ['/makeup-academy', 'Makeup Academy'], ['/makeup-courses', 'Courses'], ['/makeup-artist-consultation', 'For Makeup Artists'], ['/beauty-tools', 'Free Beauty Tools'], ['/blog', 'Blog'], ['/contact', 'Contact']];
const SERVICES = [['/makeup-packages', 'Bridal Makeup'], ['/bridal-makeup-artist-rishikesh', 'Bridal Makeup in Rishikesh'], ['/bridal-makeup-artist-dehradun', 'Bridal Makeup in Dehradun'], ['/bridal-makeup-artist-haridwar', 'Bridal Makeup in Haridwar'], ['/bridal-makeup-artist-mussoorie', 'Bridal Makeup in Mussoorie'], ['/makeup-courses', 'Professional Courses'], ['/makeup-academy', 'Makeup Academy'], ['/online-makeup-course', 'Online Training'], ['/makeup-packages', 'Party Makeup'], ['/makeup-packages#shoots', 'Shoot & Celebrity Makeup'], ['/makeup-artist-consultation', 'Leads & Ads for Artists']];

function useSeoOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    const r = routeMeta(pathname);
    document.title = r.title;
    const set = (sel, attr, val) => { const el = document.head.querySelector(sel); if (el) el.setAttribute(attr, val); };
    set('meta[name="description"]', 'content', r.description);
    set('link[rel="canonical"]', 'href', SITE.url + r.path);
    set('meta[property="og:title"]', 'content', r.title);
    set('meta[property="og:description"]', 'content', r.description);
  }, [pathname, hash]);
}

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useSeoOnNavigate();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  // Mobile menu: lock page scroll while open, close on Escape.
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'menu-is-open' : ''}`}>
        <div className="wrap header-inner">
          <Link to="/" className="brand" aria-label="BlushWithAjita home">
            <span className="brand-mark">Blush</span><em>with</em><span className="brand-mark">Ajita</span>
          </Link>
          <nav className="nav" aria-label="Main">
            {NAV.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
            <a className="btn btn-gold nav-cta" href={waLink()} target="_blank" rel="noopener">Get in Touch</a>
          </nav>
          <button className={`burger ${open ? 'is-open' : ''}`} onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu">
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile menu lives outside the header so the header's blur can't clip it */}
      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav className="mobile-menu-links" aria-label="Mobile">
          {[...NAV, ['/online-makeup-course', 'Online Courses']].map(([to, label], i) => (
            <NavLink key={to} to={to} end={to === '/'} tabIndex={open ? 0 : -1} style={{ '--i': i }}>
              <span className="mm-num">{String(i + 1).padStart(2, '0')}</span>{label}
            </NavLink>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <a className="btn btn-gold" href={waLink()} target="_blank" rel="noopener" tabIndex={open ? 0 : -1}><WhatsAppIcon /> WhatsApp</a>
          <a className="btn btn-ghost" href={`tel:${SITE.phone}`} tabIndex={open ? 0 : -1}><PhoneIcon /> Call</a>
          <p className="mm-areas">We work in {SITE.areasText}</p>
        </div>
      </div>

      <main><Outlet /></main>

      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <div className="brand brand-lg"><span className="brand-mark">Blush</span><em>with</em><span className="brand-mark">Ajita</span></div>
            <p className="muted">Transforming beauty dreams into reality with professional makeup artistry and world-class training programs.</p>
            <a className="btn btn-gold" href={`tel:${SITE.phone}`}><PhoneIcon /> Call us now!</a>
            <ul className="social-row" aria-label="BlushWithAjita on social media">
              <li><a href={SITE.instagram} target="_blank" rel="noopener me" aria-label="Instagram"><InstagramIcon /></a></li>
              <li><a href={SITE.facebook} target="_blank" rel="noopener me" aria-label="Facebook"><FacebookIcon /></a></li>
              <li><a href={SITE.gbpUrl} target="_blank" rel="noopener" aria-label="Google Business Profile"><GoogleIcon /></a></li>
            </ul>
            <a className="foot-reviews" href={SITE.reviewUrl} target="_blank" rel="noopener">★★★★★ Read our Google reviews</a>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul className="foot-list">{QUICK_LINKS.map(([to, l]) => <li key={l}><Link to={to}>{l}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Our Services</h4>
            <ul className="foot-list">{SERVICES.map(([to, l]) => <li key={l}><Link to={to}>{l}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Get In Touch</h4>
            <ul className="foot-list">
              <li><a href={waLink()} target="_blank" rel="noopener">WhatsApp (Quick Response): {SITE.phoneDisplay}</a><br /><small className="muted">{SITE.whatsappHours}</small></li>
              <li><a href={`tel:${SITE.phone}`}>Phone: {SITE.phone}</a><br /><small className="muted">{SITE.callHours}</small></li>
              <li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li>We work in: {SITE.areasText}</li>
            </ul>
          </div>
        </div>
        <div className="wrap foot-bottom">© {new Date().getFullYear()} BlushWithAjita. All rights reserved. | Designed with passion for beauty · Made with ♥ for aspiring makeup artists</div>
      </footer>

      <a className="wa-float" href={waLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <WhatsAppIcon size={28} />
      </a>
    </>
  );
}
