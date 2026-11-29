import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TOOLS } from '../data/tools.js';
import Quiz from '../components/Quiz.jsx';
import SelfieTone from '../components/SelfieTone.jsx';
import { PageHero, SectionHead } from '../components/ui.jsx';
import { ToolCards } from './BeautyTools.jsx';

export default function ToolPage({ tool }) {
  const [photo, setPhoto] = useState(null);
  // A selfie reading counts as 2 extra points for its undertone (the 4 questions give up to 8).
  const bonus = photo ? { [photo.undertone]: 2 } : undefined;
  const extra = photo ? (
    <p className="result-photo"><span className="swatch" style={{ background: photo.hex }} /> Selfie reading: {photo.depth} skin, {photo.undertone} undertone.</p>
  ) : null;

  return (
    <>
      <PageHero eyebrow={`Free Tool · ${tool.area}`} title={tool.name} sub={tool.short} image={tool.heroImage} />
      <nav className="wrap crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/beauty-tools">Beauty Tools</Link> / <span>{tool.name}</span></nav>

      <section className="section section-tight-top">
        <div className="wrap narrow">
          <p className="tool-intro">{tool.intro}</p>
          {tool.photo && <SelfieTone onResult={setPhoto} />}
          <Quiz key={tool.slug} tool={tool} bonus={bonus} extra={extra} />
        </div>
      </section>

      <section className="section section-cream">
        <div className="wrap">
          <SectionHead eyebrow="Keep exploring" title="More free beauty tools" />
          <ToolCards tools={TOOLS.filter((t) => t !== tool)} />
        </div>
      </section>
    </>
  );
}
