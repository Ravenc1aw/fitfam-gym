import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="not-found">
      <div>
        <h1>404</h1>
        <p>That page isn&apos;t part of the fam.</p>
        <Link to="/" className="btn btn-solid">
          Back to home
        </Link>
      </div>
    </section>
  );
}