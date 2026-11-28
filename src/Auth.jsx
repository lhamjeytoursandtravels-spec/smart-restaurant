
import React, { useState } from 'react';
import { supabase } from './lib/supabase';
import './auth.css';

export default function Auth({ onClose }) {
  const [mode, setMode] = useState('login');
  const [restaurant, setRestaurant] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');
    setLoading(true);

    try {
      if (mode === 'signup') {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { restaurant_name: restaurant },
            emailRedirectTo: window.location.origin
          }
        });
        if (error) throw error;
        setMessage('Registration successful! Check your email to confirm your account.');
      } else if (mode === 'login') {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password
        });
        if (error) throw error;
        setMessage('Login successful! Your account is authenticated.');
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin
        });
        if (error) throw error;
        setMessage('Password reset instructions have been sent to your email.');
      }
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-overlay">
      <div className="auth-card">
        <button className="auth-close" onClick={onClose}>×</button>

        <div className="auth-brand">
          SMART<span>RESTAURANT</span>
        </div>

        <p className="auth-subtitle">
          RESTAURANT OPERATIONS, REIMAGINED
        </p>

        <h1>
          {mode === 'login' ? 'Welcome back' :
           mode === 'signup' ? 'Create your account' :
           'Reset password'}
        </h1>

        <p className="auth-description">
          {mode === 'login' ? 'Sign in to your restaurant account.' :
           mode === 'signup' ? 'Register your restaurant to get started.' :
           'Enter your email to receive a password reset link.'}
        </p>

        <form onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <label>
              Restaurant name
              <input
                required
                value={restaurant}
                onChange={e => setRestaurant(e.target.value)}
                placeholder="Your restaurant name"
              />
            </label>
          )}

          <label>
            Email address
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>

          {mode !== 'forgot' && (
            <label>
              Password
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
              />
            </label>
          )}

          <button className="auth-submit" disabled={loading}>
            {loading ? 'Please wait...' :
             mode === 'login' ? 'Sign in' :
             mode === 'signup' ? 'Create account' :
             'Send reset link'}
          </button>
        </form>

        {message && <p className="auth-message" role="status">{message}</p>}

        {mode === 'login' && (
          <>
            <button className="auth-text-button" onClick={() => setMode('forgot')}>
              Forgot password?
            </button>
            <p className="auth-switch">
              New restaurant?{' '}
              <button onClick={() => { setMode('signup'); setMessage(''); }}>
                Create an account
              </button>
            </p>
          </>
        )}

        {mode === 'signup' && (
          <p className="auth-switch">
            Already registered?{' '}
            <button onClick={() => { setMode('login'); setMessage(''); }}>
              Sign in
            </button>
          </p>
        )}

        {mode === 'forgot' && (
          <p className="auth-switch">
            Remembered your password?{' '}
            <button onClick={() => { setMode('login'); setMessage(''); }}>
              Back to login
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
