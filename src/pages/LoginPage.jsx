import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { ref, set } from 'firebase/database';
import { auth, db } from '../firebase.js';
import './LoginPage.css';

export default function LoginPage() {
  const navigate = useNavigate();
  const [login, setLogin] = useState({ email: '', password: '' });
  const [signup, setSignup] = useState({ name: '', email: '', password: '', zipcode: '' });
  const [error, setError] = useState('');

  async function handleLogin(event) {
    event.preventDefault();
    setError('');
    try {
      await signInWithEmailAndPassword(auth, login.email, login.password);
      navigate('/profile');
    } catch (err) {
      setError('Wrong email or password.');
    }
  }

  async function handleSignup(event) {
    event.preventDefault();
    setError('');
    try {
      const credential = await createUserWithEmailAndPassword(
        auth,
        signup.email,
        signup.password
      );
      await updateProfile(credential.user, { displayName: signup.name });
      await set(ref(db, `users/${credential.user.uid}/profile`), {
        name: signup.name,
        avatarUrl: '',
        zipcode: signup.zipcode.trim(),
        sports: [],
        socialTags: [],
        skillLevels: [],
      });
      navigate('/profile');
    } catch (err) {
      setError('Could not create the account. The email may already be in use.');
    }
  }

  return (
    <main>
      <section className="homepage-intro">
        <h1>Welcome!</h1>
        <p>Log in to join games, or create an account to get started.</p>
      </section>

      {error && <p role="alert" className="auth-error">{error}</p>}

      <div className="auth-content">
        <section className="form-container auth-card">
          <h2>Log In</h2>
          <form onSubmit={handleLogin}>
            <label htmlFor="login-email">Email</label>
            <input
              type="email"
              id="login-email"
              name="email"
              placeholder="e.g. johndoe@uw.edu"
              value={login.email}
              onChange={(e) => setLogin({ ...login, email: e.target.value })}
              required
            />

            <label htmlFor="login-password">Password</label>
            <input
              type="password"
              id="login-password"
              name="password"
              placeholder="Enter your password"
              value={login.password}
              onChange={(e) => setLogin({ ...login, password: e.target.value })}
              required
            />

            <button type="submit">Log In</button>
          </form>
        </section>

        <section className="form-container auth-card">
          <h2>Sign Up</h2>
          <form onSubmit={handleSignup}>
            <label htmlFor="signup-name">Full Name</label>
            <input
              type="text"
              id="signup-name"
              name="name"
              placeholder="e.g. John Doe"
              value={signup.name}
              onChange={(e) => setSignup({ ...signup, name: e.target.value })}
              required
            />

            <label htmlFor="signup-email">Email</label>
            <input
              type="email"
              id="signup-email"
              name="email"
              placeholder="e.g. johndoe@uw.edu"
              value={signup.email}
              onChange={(e) => setSignup({ ...signup, email: e.target.value })}
              required
            />

            <label htmlFor="signup-password">Password</label>
            <input
              type="password"
              id="signup-password"
              name="password"
              placeholder="At least 8 characters"
              minLength={8}
              value={signup.password}
              onChange={(e) => setSignup({ ...signup, password: e.target.value })}
              required
            />

            <label htmlFor="signup-zip">ZIP Code</label>
            <input
              type="text"
              id="signup-zip"
              name="zipcode"
              placeholder="e.g. 98195"
              inputMode="numeric"
              maxLength={5}
              value={signup.zipcode}
              onChange={(e) => setSignup({ ...signup, zipcode: e.target.value })}
            />

            <button type="submit">Create Account</button>
          </form>
        </section>
      </div>
    </main>
  );
}