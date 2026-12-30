import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main>
      <title>Page not found — DreamScape Overseas Education</title>
      <section className="page-hero">
        <div className="wrap">
          <h1 className="h1">Page not found.</h1>
          <p className="lead">This page does not exist or has moved.</p>
          <Link className="btn btn-primary mt-24" to="/">Go to the home page</Link>
        </div>
      </section>
    </main>
  );
}
