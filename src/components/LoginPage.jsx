import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import '../styles/login.css';

const DEMO_TRAVELER = {
  fullName: 'Aarav Gill',
  email: 'traveler@aurevia.in'
};

export const LoginPage = ({
  currentUser,
  favoritesCount = 0,
  onSignIn,
  onRegister,
  onSignOut
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/';

  const [mode, setMode] = useState('signin'); // 'signin' | 'signup' | 'reset'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState(null); // { type: 'error' | 'success', message: string }
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const formRef = useRef(null);
  const announceTimerRef = useRef(null);
  const dirtyMapRef = useRef(new WeakMap());

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current);
    };
  }, []);

  // Initialize aria-invalid="false" on mount/mode switch so assistive tech doesn't
  // announce untouched required fields as invalid on initial load.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    form.querySelectorAll('input:not([type="checkbox"])').forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
      el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
      const errorId = el.dataset.error;
      if (errorId) {
        const ids = (el.getAttribute('aria-describedby') || '')
          .split(/\s+/)
          .filter((id) => id && id !== errorId);
        if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
        else el.removeAttribute('aria-describedby');
      }
    });
  }, [mode]);

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announceFieldError = (el) => {
    const errorEl = el.dataset.error ? document.getElementById(el.dataset.error) : null;
    if (!errorEl) return;
    const labelText = el.labels?.[0]?.textContent?.trim() || '';
    const messageText = errorEl.textContent.replace(/\s+/g, ' ').trim();
    clearTimeout(announceTimerRef.current);
    setLiveAnnouncement('');
    announceTimerRef.current = setTimeout(() => {
      setLiveAnnouncement(labelText ? `${labelText}: ${messageText}` : messageText);
    }, 450);
  };

  const syncFieldAria = (el, announce = false) => {
    if (!el || !el.matches?.('input:not([type="checkbox"])')) return;

    const supportsUserInvalid = typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)');
    let isInvalid = false;

    if (supportsUserInvalid) {
      isInvalid = el.matches(':user-invalid');
    } else {
      const state = dirtyMapRef.current.get(el);
      if (state?.hasBlurred && state?.hasInteracted) {
        isInvalid = !el.validity.valid;
        el.classList.toggle('user-invalid-fallback', isInvalid);
        el.classList.toggle('user-valid-fallback', !isInvalid);
      }
    }

    if (isInvalid) {
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      if (announce) announceFieldError(el);
    } else {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
    }
  };

  const handleFieldBlur = (e) => {
    const el = e.target;
    if (!el.matches?.('input:not([type="checkbox"])')) return;
    const state = dirtyMapRef.current.get(el) || { hasInteracted: false, hasBlurred: false };
    state.hasBlurred = true;
    dirtyMapRef.current.set(el, state);
    syncFieldAria(el, true);
  };

  const handleFieldInput = (e) => {
    const el = e.target;
    if (!el.matches?.('input:not([type="checkbox"])')) return;
    const state = dirtyMapRef.current.get(el) || { hasInteracted: false, hasBlurred: false };
    state.hasInteracted = true;
    dirtyMapRef.current.set(el, state);
    if (el.getAttribute('aria-invalid') === 'true' || state.hasBlurred) {
      syncFieldAria(el, false);
    }
    if (feedback) setFeedback(null);
  };

  const handleInvalidCapture = (e) => {
    const el = e.target;
    if (!el.matches?.('input:not([type="checkbox"])')) return;
    dirtyMapRef.current.set(el, { hasInteracted: true, hasBlurred: true });
    if (typeof CSS === 'undefined' || !CSS.supports('selector(:user-invalid)')) {
      el.classList.add('user-invalid-fallback');
      el.classList.remove('user-valid-fallback');
    }
    el.setAttribute('aria-invalid', 'true');
    linkError(el, true);
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setPassword('');
    setShowPassword(false);
    setFeedback(null);
    setLiveAnnouncement('');
  };

  
const handleSignInSubmit = async (e) => {
  e.preventDefault();

  const result = await onSignIn({
    email,
    password,
    rememberMe
  });

  if (!result.ok) {
    setFeedback({
      type: 'error',
      message: result.message
    });
    return;
  }

  navigate(redirectTo, { replace: true });
};


  
const handleSignUpSubmit = async (e) => {
  e.preventDefault();

  const result = await onRegister({
    fullName,
    email,
    password,
    rememberMe
  });

  if (!result.ok) {
    setFeedback({
      type: 'error',
      message: result.message
    });
    return;
  }

  navigate(redirectTo, { replace: true });
};


  const handleResetSubmit = (e) => {
    e.preventDefault();
    setFeedback({
      type: 'success',
      message: `Demo reset preview: if ${email.trim()} were registered on a live backend, a password reset link would be sent there.`
    });
  };

  const handleDemoLogin = () => {
    onSignIn({
      email: DEMO_TRAVELER.email,
      password: null,
      rememberMe: true,
      isDemoQuickLogin: true
    });
    navigate(redirectTo, { replace: true });
  };

  const getInitials = (name) => {
    if (!name) return 'A';
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() || '')
      .join('');
  };

  return (
    <section className="login-page" aria-labelledby="login-page-heading">
      <div className="login-shell">
        <aside className="login-showcase" aria-label="Aurevia traveler benefits">
          <div>
            <span className="login-showcase-eyebrow">
              <i className="fa-solid fa-compass" aria-hidden="true"></i>
              AUREVIA TRAVELER ACCESS
            </span>
            <h1 id="login-page-heading">
              Return to your <span>Punjab journey.</span>
            </h1>
            <p className="login-showcase-lead">
              Sign in to keep your saved heritage landmarks, regional itinerary plans, and
              travel notes organized across Majha, Malwa, and Doaba.
            </p>
          </div>

          <ul className="login-perks">
            <li>
              <span className="login-perk-icon" aria-hidden="true">
                <i className="fa-solid fa-heart"></i>
              </span>
              <div>
                <strong>Saved Bucket List</strong>
                <span>Keep your favorite forts, shrines, and food trails ready in one place.</span>
              </div>
            </li>
            <li>
              <span className="login-perk-icon" aria-hidden="true">
                <i className="fa-solid fa-route"></i>
              </span>
              <div>
                <strong>Multi-City Planning</strong>
                <span>Jump seamlessly between Amritsar, Patiala, Anandpur Sahib, and Bathinda.</span>
              </div>
            </li>
            <li>
              <span className="login-perk-icon" aria-hidden="true">
                <i className="fa-solid fa-map-location-dot"></i>
              </span>
              <div>
                <strong>12 Curated Punjab Cities</strong>
                <span>Interactive cartography, seasonal guides, and local travel insights.</span>
              </div>
            </li>
          </ul>

          <div className="login-showcase-footer">
            <span>Aurevia · Punjab</span>
            <span>30° N · India</span>
          </div>
        </aside>

        <div className="login-panel">
          <div className="visually-hidden" aria-live="polite">
            {liveAnnouncement}
          </div>

          {currentUser ? (
            <div className="login-session-card">
              <div className="login-avatar-badge" aria-hidden="true">
                {getInitials(currentUser.fullName)}
              </div>
              <h2>Welcome back, {currentUser.fullName}</h2>
              <p className="login-session-email">{currentUser.email}</p>

              <div className="login-session-stats">
                <div className="login-stat-box">
                  <strong>{favoritesCount}</strong>
                  <span>Saved Places</span>
                </div>
                <div className="login-stat-box">
                  <strong>12 Cities</strong>
                  <span>Punjab Guide Access</span>
                </div>
              </div>

              <div className="login-session-actions">
                <Link to="/favorites" className="btn-primary login-submit-btn">
                  <i className="fa-solid fa-heart" aria-hidden="true"></i> View Saved Places
                </Link>
                <Link to="/planner" className="btn-secondary-outline">
                  <i className="fa-solid fa-calculator" aria-hidden="true"></i> Open Trip Planner
                </Link>
                <button
                  type="button"
                  className="login-demo-btn"
                  onClick={onSignOut}
                >
                  <i className="fa-solid fa-right-from-bracket" aria-hidden="true"></i> Sign Out
                </button>
              </div>
            </div>
          ) : (
            <>
              {mode !== 'reset' && (
                <div className="login-mode-tabs" role="tablist" aria-label="Account access mode">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'signin'}
                    className={`login-tab-btn ${mode === 'signin' ? 'active' : ''}`}
                    onClick={() => switchMode('signin')}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'signup'}
                    className={`login-tab-btn ${mode === 'signup' ? 'active' : ''}`}
                    onClick={() => switchMode('signup')}
                  >
                    Create Account
                  </button>
                </div>
              )}

              <div className="login-panel-header">
                <h2>
                  {mode === 'signin' && 'Sign in to Aurevia'}
                  {mode === 'signup' && 'Create your traveler account'}
                  {mode === 'reset' && 'Reset your password'}
                </h2>
                <p>
                  {mode === 'signin' && 'Enter your email and password to access your saved Punjab guide.'}
                  {mode === 'signup' && 'Join Aurevia in seconds using just your name, email, and a strong password.'}
                  {mode === 'reset' && 'Enter the email address associated with your local Aurevia account.'}
                </p>
              </div>

              {feedback && (
                <div
                  className={`login-alert ${feedback.type}`}
                  role={feedback.type === 'error' ? 'alert' : 'status'}
                >
                  <i
                    className={`fa-solid ${
                      feedback.type === 'error' ? 'fa-circle-exclamation' : 'fa-circle-check'
                    }`}
                    aria-hidden="true"
                  ></i>
                  <span>{feedback.message}</span>
                </div>
              )}

              {mode === 'signin' && (
                <form
                  key="signin-form"
                  ref={formRef}
                  className="login-form"
                  onSubmit={handleSignInSubmit}
                  onBlurCapture={handleFieldBlur}
                  onInput={handleFieldInput}
                  onInvalidCapture={handleInvalidCapture}
                >
                  <div className="login-field">
                    <label htmlFor="login-email">Email Address</label>
                    <span id="login-email-hint" className="login-hint">
                      Format: you@example.com
                    </span>
                    <div className="login-input-wrap">
                      <i className="fa-solid fa-envelope login-input-icon" aria-hidden="true"></i>
                      <input
                        id="login-email"
                        name="email"
                        type="email"
                        className="login-input"
                        placeholder="traveler@aurevia.in"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="username"
                        spellCheck={false}
                        autoCapitalize="none"
                        autoCorrect="off"
                        enterKeyHint="next"
                        required
                        aria-describedby="login-email-hint"
                        data-error="login-email-error"
                      />
                    </div>
                    <div id="login-email-error" className="login-error-msg">
                      <span role="img" aria-label="Error">❌</span>
                      <span>Enter an email address in the format you@example.com.</span>
                    </div>
                  </div>

                  <div className="login-field">
                    <label htmlFor="login-password">Password</label>
                    <span id="login-password-hint" className="login-hint">
                      Minimum 8 characters. Demo account: traveler@aurevia.in / Punjab@2026
                    </span>
                    <div className="login-input-wrap">
                      <i className="fa-solid fa-lock login-input-icon" aria-hidden="true"></i>
                      <input
                        id="login-password"
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        className="login-input has-toggle"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="current-password"
                        minLength={8}
                        enterKeyHint="done"
                        required
                        aria-describedby="login-password-hint"
                        data-error="login-password-error"
                      />
                      <button
                        type="button"
                        className="login-password-toggle"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-pressed={showPassword}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        <i
                          className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}
                          aria-hidden="true"
                        ></i>
                        <span>{showPassword ? 'Hide' : 'Show'}</span>
                      </button>
                    </div>
                    <div id="login-password-error" className="login-error-msg">
                      <span role="img" aria-label="Error">❌</span>
                      <span>Enter a password with at least 8 characters.</span>
                    </div>
                  </div>

                  <div className="login-row-meta">
                    <label className="login-checkbox" htmlFor="login-remember">
                      <input
                        id="login-remember"
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                      />
                      <span>Keep me signed in on this device</span>
                    </label>

                    <button
                      type="button"
                      className="login-text-btn"
                      onClick={() => switchMode('reset')}
                    >
                      Forgot password?
                    </button>
                  </div>

                  <button type="submit" className="btn-primary login-submit-btn">
                    <i className="fa-solid fa-right-to-bracket" aria-hidden="true"></i> Sign In
                  </button>
                </form>
              )}

              {mode === 'signup' && (
                <form
                  key="signup-form"
                  ref={formRef}
                  className="login-form"
                  onSubmit={handleSignUpSubmit}
                  onBlurCapture={handleFieldBlur}
                  onInput={handleFieldInput}
                  onInvalidCapture={handleInvalidCapture}
                >
                  <div className="login-field">
                    <label htmlFor="signup-name">Full Name</label>
                    <span id="signup-name-hint" className="login-hint">
                      Enter the name you would like displayed on your Aurevia profile.
                    </span>
                    <div className="login-input-wrap">
                      <i className="fa-solid fa-user login-input-icon" aria-hidden="true"></i>
                      <input
                        id="signup-name"
                        name="fullName"
                        type="text"
                        className="login-input"
                        placeholder="e.g. Simran Kaur"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        autoComplete="name"
                        minLength={2}
                        enterKeyHint="next"
                        required
                        aria-describedby="signup-name-hint"
                        data-error="signup-name-error"
                      />
                    </div>
                    <div id="signup-name-error" className="login-error-msg">
                      <span role="img" aria-label="Error">❌</span>
                      <span>Please enter your full name (at least 2 characters).</span>
                    </div>
                  </div>

                  <div className="login-field">
                    <label htmlFor="signup-email">Email Address</label>
                    <span id="signup-email-hint" className="login-hint">
                      Format: you@example.com
                    </span>
                    <div className="login-input-wrap">
                      <i className="fa-solid fa-envelope login-input-icon" aria-hidden="true"></i>
                      <input
                        id="signup-email"
                        name="email"
                        type="email"
                        className="login-input"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="username"
                        spellCheck={false}
                        autoCapitalize="none"
                        autoCorrect="off"
                        enterKeyHint="next"
                        required
                        aria-describedby="signup-email-hint"
                        data-error="signup-email-error"
                      />
                    </div>
                    <div id="signup-email-error" className="login-error-msg">
                      <span role="img" aria-label="Error">❌</span>
                      <span>Enter an email address in the format you@example.com.</span>
                    </div>
                  </div>

                  <div className="login-field">
                    <label htmlFor="signup-password">New Password</label>
                    <ul id="signup-password-rules" className="login-rules-list">
                      <li>At least 8 characters</li>
                      <li>One uppercase letter</li>
                      <li>One lowercase letter</li>
                      <li>One number</li>
                      <li>One special character</li>
                    </ul>
                    <div className="login-input-wrap">
                      <i className="fa-solid fa-lock login-input-icon" aria-hidden="true"></i>
                      <input
                        id="signup-password"
                        name="new-password"
                        type={showPassword ? 'text' : 'password'}
                        className="login-input has-toggle"
                        placeholder="Create a strong password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        autoComplete="new-password"
                        minLength={8}
                        pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{8,}"
                        enterKeyHint="done"
                        required
                        aria-describedby="signup-password-rules"
                        data-error="signup-password-error"
                      />
                      <button
                        type="button"
                        className="login-password-toggle"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-pressed={showPassword}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        <i
                          className={`fa-solid ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}
                          aria-hidden="true"
                        ></i>
                        <span>{showPassword ? 'Hide' : 'Show'}</span>
                      </button>
                    </div>
                    <div id="signup-password-error" className="login-error-msg">
                      <span role="img" aria-label="Error">❌</span>
                      <span>Password does not meet all the requirements listed above.</span>
                    </div>
                  </div>

                  <button type="submit" className="btn-primary login-submit-btn">
                    <i className="fa-solid fa-user-plus" aria-hidden="true"></i> Create Account
                  </button>
                </form>
              )}

              {mode === 'reset' && (
                <form
                  key="reset-form"
                  ref={formRef}
                  className="login-form"
                  onSubmit={handleResetSubmit}
                  onBlurCapture={handleFieldBlur}
                  onInput={handleFieldInput}
                  onInvalidCapture={handleInvalidCapture}
                >
                  <div className="login-field">
                    <label htmlFor="reset-email">Account Email Address</label>
                    <span id="reset-email-hint" className="login-hint">
                      Format: you@example.com
                    </span>
                    <div className="login-input-wrap">
                      <i className="fa-solid fa-envelope login-input-icon" aria-hidden="true"></i>
                      <input
                        id="reset-email"
                        name="email"
                        type="email"
                        className="login-input"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        autoComplete="email"
                        spellCheck={false}
                        autoCapitalize="none"
                        autoCorrect="off"
                        enterKeyHint="done"
                        required
                        aria-describedby="reset-email-hint"
                        data-error="reset-email-error"
                      />
                    </div>
                    <div id="reset-email-error" className="login-error-msg">
                      <span role="img" aria-label="Error">❌</span>
                      <span>Enter an email address in the format you@example.com.</span>
                    </div>
                  </div>

                  <button type="submit" className="btn-primary login-submit-btn">
                    <i className="fa-solid fa-paper-plane" aria-hidden="true"></i> Send Reset Link
                  </button>

                  <button
                    type="button"
                    className="login-text-btn"
                    onClick={() => switchMode('signin')}
                  >
                    <i className="fa-solid fa-arrow-left" aria-hidden="true"></i> Back to Sign In
                  </button>
                </form>
              )}

              {mode !== 'reset' && (
                <>
                  <div className="login-divider">
                    <span>Quick Preview</span>
                  </div>

                  <button
                    type="button"
                    className="login-demo-btn"
                    onClick={handleDemoLogin}
                  >
                    <i className="fa-solid fa-compass" aria-hidden="true"></i>
                    Continue as Demo Traveler
                  </button>
                </>
              )}

              <div className="login-demo-note">
                <i className="fa-solid fa-circle-info" aria-hidden="true"></i>
                <span>
                  <strong>Frontend Demo Auth:</strong> Accounts and sessions are stored locally in
                  your browser (<code>localStorage</code>) with no backend authentication server.
                </span>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
