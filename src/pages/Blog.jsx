import { Link } from 'react-router-dom';
import { img, srcSet } from '../data/site.js';
import { POSTS, blogPath, readMins } from '../data/blog.js';
import { PageHero } from '../components/ui.jsx';

export function PostCard({ post }) {
  return (
    <Link to={blogPath(post.slug)} className="post-card">
      <img src={img(post.image)} srcSet={srcSet(post.image)} sizes="(max-width: 760px) 100vw, 33vw" alt={post.title} loading="lazy" />
      <div>
        <p className="post-meta">{post.tags[0]} · {readMins(post)} min read</p>
        <h3>{post.title}</h3>
        <p className="muted">{post.description}</p>
      </div>
    </Link>
  );
}

export default function Blog() {
  return (
    <>
      <PageHero eyebrow="Blog" title="Bridal Makeup" italic="Stories & Guides" sub="Pre-wedding shoot locations, destination wedding planning and real stories from the makeup chair." image="bride-red-1.jpg" />
      <section className="section">
        <div className="wrap post-grid">
          {POSTS.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </section>
    </>
  );
}
