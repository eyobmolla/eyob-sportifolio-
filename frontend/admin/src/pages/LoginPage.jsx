import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Loader2, Lock, ShieldCheck } from 'lucide-react';
import StatusBanner from '../components/StatusBanner.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { extractErrorMessage } from '../services/api.js';

export default function LoginPage() {
  const { isAuthenticated, login, verifyTwoFactor } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [tempToken, setTempToken] = useState(null);
  const [totpCode, setTotpCode] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorStatus, setErrorStatus] = useState(null);

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!email.trim() || !password) {
      setErrorStatus({ type: 'error', message: 'Please enter both email and password.' });
      return;
    }

    setSubmitting(true);
    setErrorStatus(null);
    try {
      const result = await login(email.trim(), password);
      if (result?.requiresTwoFactor) {
        setTempToken(result.tempToken);
        setTotpCode('');
      } else {
        navigate(from, { replace: true });
      }
    } catch (error) {
      setErrorStatus({
        type: 'error',
        message: extractErrorMessage(error, 'Invalid credentials.'),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerify2FA = async (event) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(totpCode.trim())) {
      setErrorStatus({ type: 'error', message: 'Enter the 6-digit authentication code.' });
      return;
    }

    setSubmitting(true);
    setErrorStatus(null);
    try {
      await verifyTwoFactor(tempToken, totpCode.trim());
      navigate(from, { replace: true });
    } catch (error) {
      setErrorStatus({
        type: 'error',
        message: extractErrorMessage(error, 'Invalid authentication code.'),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#030307] px-5 py-12">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.03] p-8 shadow-[0_24px_80px_-20px_rgba(139,92,246,0.25)] backdrop-blur-xl">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/10 text-cyan-300">
            {tempToken ? <ShieldCheck className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
          </div>
          <div>
            <h1 className="text-xl font-semibold text-white">
              {tempToken ? 'Two-Factor Verification' : 'Admin Sign In'}
            </h1>
            <p className="font-mono text-xs text-zinc-400">Eyob Portfolio CMS</p>
          </div>
        </div>

        {tempToken ? (
          <form onSubmit={handleVerify2FA} className="space-y-4">
            <p className="text-xs leading-relaxed text-zinc-300">
              Enter the 6-digit code from your authenticator app for{' '}
              <span className="font-mono text-cyan-300">{email}</span>.
            </p>
            <input
              type="text"
              inputMode="numeric"
              maxLength={6}
              required
              autoFocus
              value={totpCode}
              onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ''))}
              placeholder="000000"
              className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-3 text-center font-mono text-xl tracking-[0.4em] text-white placeholder-zinc-600 focus:border-cyan-400/60 focus:outline-none"
            />
            <StatusBanner status={errorStatus} />
            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-gradient-to-r from-violet-600/85 to-cyan-500/85 px-5 py-3 font-mono text-xs font-semibold tracking-wider text-white uppercase transition-all hover:from-violet-500 hover:to-cyan-400 disabled:opacity-60"
            >
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <span>Verify & Sign In</span>}
            </button>
            <button
              type="button"
              onClick={() => {
                setTempToken(null);
                setErrorStatus(null);
              }}
              className="w-full text-center font-mono text-xs text-zinc-400 hover:text-white"
            >
              &larr; Back to Sign In
            </button>
          </form>
        ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase"
            >
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
              autoComplete="email"
              className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              autoComplete="current-password"
              className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-3 text-sm text-white placeholder-zinc-500 focus:border-cyan-400/60 focus:outline-none"
            />
          </div>

          <StatusBanner status={errorStatus} />

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-gradient-to-r from-violet-600/85 to-cyan-500/85 px-5 py-3 font-mono text-xs font-semibold tracking-wider text-white uppercase transition-all hover:from-violet-500 hover:to-cyan-400 disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Signing In...</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </button>
        </form>
        )}
      </div>
    </div>
  );
}
