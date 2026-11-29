import { Link } from 'react-router-dom';
import { TOOLS, toolPath } from '../data/tools.js';
import { PageHero, SectionHead, WaButton } from '../components/ui.jsx';

export function ToolCards({ tools = TOOLS }) {
  return (
    <div className="tool-grid">
      {tools.map((t) => (
        <Link key={t.slug} to={toolPath(t.slug)} className="tool-card">
          <span className="tool-icon" aria-hidden="true">{t.icon}</span>
          <span className="tool-area">{t.area}</span>
          <h3>{t.name}</h3>
          <p>{t.short}</p>
          <span className="tool-go">{t.photo ? 'Try with a selfie →' : 'Start →'}</span>
        </Link>
      ))}
    </div>
  );
}

export default function BeautyTools() {
  return (
    <>
      <PageHero eyebrow="Free Beauty Tools" title="Know your beauty," italic="in a minute" sub="Quick, free quizzes for your skin, undertone, face, lips and hair, with personal tips from a bridal makeup artist." image="bride-rani-closeup.jpg" />
      <section className="section">
        <div className="wrap">
          <SectionHead eyebrow="Pick a tool" title="What would you like to discover?" sub="Each takes about a minute. No sign-up, no email: just answers." />
          <ToolCards />
        </div>
      </section>
      <section className="section section-cream">
        <div className="wrap narrow center">
          <h2 className="h2">Want a personal opinion?</h2>
          <p className="muted">Send your result and a selfie on WhatsApp and Ajita will suggest the right look, shades and prep for your wedding or event.</p>
          <WaButton text="Hi Ajita! I tried your free beauty tools and would love personal advice.">Ask Ajita on WhatsApp</WaButton>
        </div>
      </section>
    </>
  );
}
