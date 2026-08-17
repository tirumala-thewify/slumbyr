import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <main className="notfound">
      <p className="eyebrow">404</p>
      <h1>Looks like this page is resting.</h1>
      <Link className="button button-dark" to="/">
        Return home
      </Link>
    </main>
  );
}
