import { Link } from 'react-router';

export default function RequireLogin({ user, title, message, children }) {
  if (user) {
    return children;
  }

  return (
    <main>
      <section className="login-prompt">
        <h1>{title}</h1>
        <p>{message}</p>
        <Link to="/login">Log In / Sign Up</Link>
      </section>
    </main>
  );
}