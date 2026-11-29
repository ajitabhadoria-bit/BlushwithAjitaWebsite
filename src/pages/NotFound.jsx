import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="wrap center">
        <p className="eyebrow">404</p>
        <h1 className="h2">This page has wandered off to the hills</h1>
        <Link className="btn btn-gold" to="/">Back home</Link>
      </div>
    </section>
  );
}
