import { Link } from 'react-router-dom';
import { img, srcSet, SITE, altFor } from '../data/site.js';
import { POSTS, formatDate, readMins } from '../data/blog.js';
import { CtaBand, WaButton } from '../components/ui.jsx';
import { PostCard } from './Blog.jsx';

export default function BlogPost({ post }) {
  const more = POSTS.filter((p) => p !== post).slice(0, 3);
  return (
    <>
      <article className="post">
        <header className="post-hero">
          <div className="wrap narrow">
            <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/blog">Blog</Link></nav>
            <p className="eyebrow">{post.tags.join(' · ')}</p>
            <h1 className="h2">{post.title}</h1>
            <p className="post-meta">By {SITE.owner} · {formatDate(post.date)} · {readMins(post)} min read</p>
          </div>
        </header>
        <div className="wrap narrow">
          <img className="post-cover" src={img(post.image)} srcSet={srcSet(post.image)} sizes="(max-width: 800px) 100vw, 760px" alt={altFor(post.image, post.title)} fetchpriority="high" />
          <div className="post-body">
            {post.body.map((b, i) => {
              if (b.h) return <h2 key={i}>{b.h}</h2>;
              if (b.links) return <ul key={i} className="ticks">{b.links.map(([to, label]) => <li key={to}><Link to={to}>{label} →</Link></li>)}</ul>;
              if (b.ul) return <ul key={i} className="ticks">{b.ul.map((li) => <li key={li}>{li}</li>)}</ul>;
              if (b.tip) return <aside key={i} className="post-tip"><strong>{post.tipLabel || 'What I learned'}</strong>{b.tip}</aside>;
              return <p key={i}>{b.p}</p>;
            })}
          </div>
        </div>
      </article>

      <section className="section section-cream">
        <div className="wrap">
          <h2 className="h2 center">Keep reading</h2>
          <div className="post-grid">{more.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>

      <CtaBand title="Have a story or a question?" sub="Message Ajita on WhatsApp."><WaButton text="Hi Ajita! I read your blog and have a question: ">Chat on WhatsApp</WaButton></CtaBand>
    </>
  );
}
