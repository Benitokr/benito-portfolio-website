import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="section narrow not-found">
      <span className="eyebrow">404</span>
      <h1 className="page-title">This route escaped the graph.</h1>
      <p className="lead">The page does not exist, but the navigation above will take you anywhere in the portfolio.</p>
      <Link className="button primary" to="/">Return Home</Link>
    </main>
  );
}
