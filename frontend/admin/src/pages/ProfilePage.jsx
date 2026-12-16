import { useState } from 'react';
import {
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Save,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import StatusBanner from '../components/StatusBanner.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import api, { extractErrorMessage } from '../services/api.js';

function PasswordInput({
  value,
  onChange,
  placeholder = '••••••••',
  required = true,
  minLength,
  focusBorderClass = 'focus:border-cyan-400/60',
  ariaLabel,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        type={visible ? 'text' : 'password'}
        required={required}
        minLength={minLength}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className={`w-full rounded-xl border border-white/10 bg-[#05050c] py-2.5 pl-4 pr-11 text-sm text-white placeholder-zinc-500 ${focusBorderClass} focus:outline-none`}
      />
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        aria-label={visible ? 'Hide password' : 'Show password'}
        className="absolute inset-y-0 right-0 flex items-center px-3 text-zinc-400 transition-colors hover:text-white"
      >
        {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}

export default function ProfilePage() {
  const { admin, setAdmin } = useAuth();
  const [status, setStatus] = useState(null);

  // Profile details
  const [name, setName] = useState(admin?.name || '');
  const [email, setEmail] = useState(admin?.email || '');
  const [savingProfile, setSavingProfile] = useState(false);

  // Password change
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [savingPassword, setSavingPassword] = useState(false);

  // 2FA setup / disable
  const [setupData, setSetupData] = useState(null);
  const [totpCode, setTotpCode] = useState('');
  const [disablePassword, setDisablePassword] = useState('');
  const [loading2FA, setLoading2FA] = useState(false);
  const [copiedSecret, setCopiedSecret] = useState(false);

  const handleSaveProfile = async (event) => {
    event.preventDefault();
    if (!name.trim() || !email.trim()) {
      setStatus({ type: 'error', message: 'Name and email are required.' });
      return;
    }
    setSavingProfile(true);
    setStatus(null);
    try {
      const res = await api.patch('/auth/profile', {
        name: name.trim(),
        email: email.trim(),
      });
      if (res.data?.admin) setAdmin(res.data.admin);
      setStatus({ type: 'success', message: res.data?.message || 'Profile updated.' });
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async (event) => {
    event.preventDefault();
    if (!currentPassword || newPassword.length < 8) {
      setStatus({
        type: 'error',
        message: 'Current password and a new password (min 8 characters) are required.',
      });
      return;
    }
    if (newPassword !== confirmPassword) {
      setStatus({ type: 'error', message: 'New passwords do not match.' });
      return;
    }

    setSavingPassword(true);
    setStatus(null);
    try {
      const res = await api.patch('/auth/password', {
        currentPassword,
        newPassword,
      });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setStatus({ type: 'success', message: res.data?.message || 'Password updated successfully.' });
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    } finally {
      setSavingPassword(false);
    }
  };

  const handleStart2FASetup = async () => {
    setLoading2FA(true);
    setStatus(null);
    try {
      const res = await api.post('/auth/2fa/setup');
      setSetupData(res.data);
      setTotpCode('');
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    } finally {
      setLoading2FA(false);
    }
  };

  const handleEnable2FA = async (event) => {
    event.preventDefault();
    if (!/^\d{6}$/.test(totpCode.trim())) {
      setStatus({ type: 'error', message: 'Enter the 6-digit code from your authenticator app.' });
      return;
    }
    setLoading2FA(true);
    setStatus(null);
    try {
      const res = await api.post('/auth/2fa/enable', { code: totpCode.trim() });
      if (res.data?.admin) setAdmin(res.data.admin);
      setSetupData(null);
      setTotpCode('');
      setStatus({ type: 'success', message: res.data?.message || 'Two-factor authentication enabled.' });
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    } finally {
      setLoading2FA(false);
    }
  };

  const handleDisable2FA = async (event) => {
    event.preventDefault();
    if (!disablePassword) {
      setStatus({ type: 'error', message: 'Enter your current password to disable 2FA.' });
      return;
    }
    setLoading2FA(true);
    setStatus(null);
    try {
      const res = await api.post('/auth/2fa/disable', { password: disablePassword });
      if (res.data?.admin) setAdmin(res.data.admin);
      setDisablePassword('');
      setStatus({ type: 'success', message: res.data?.message || 'Two-factor authentication disabled.' });
    } catch (error) {
      setStatus({ type: 'error', message: extractErrorMessage(error) });
    } finally {
      setLoading2FA(false);
    }
  };

  const is2FAEnabled = Boolean(admin?.twoFactorEnabled);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-white">Profile & Security</h1>
        <p className="mt-1 text-sm text-zinc-400">
          Manage your admin account details, password, and two-factor authentication (2FA).
        </p>
      </div>

      <StatusBanner status={status} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Profile Details */}
        <form
          onSubmit={handleSaveProfile}
          className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
        >
          <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
            <UserCheck className="h-4 w-4 text-cyan-300" />
            <h2 className="font-mono text-xs tracking-wider text-cyan-300 uppercase">
              Admin Profile
            </h2>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">
              Display Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#05050c] px-4 py-2.5 text-sm text-white focus:border-cyan-400/60 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={savingProfile}
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-5 py-2.5 font-mono text-xs font-semibold text-cyan-200 uppercase hover:bg-cyan-500/25 disabled:opacity-60"
          >
            {savingProfile ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            <span>{savingProfile ? 'Saving...' : 'Save Profile'}</span>
          </button>
        </form>

        {/* Change Password */}
        <form
          onSubmit={handleChangePassword}
          className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6"
        >
          <div className="flex items-center gap-2.5 border-b border-white/10 pb-3">
            <KeyRound className="h-4 w-4 text-violet-300" />
            <h2 className="font-mono text-xs tracking-wider text-violet-300 uppercase">
              Change Password
            </h2>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">
              Current Password
            </label>
            <PasswordInput
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              ariaLabel="Current Password"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">
              New Password (min 8 chars)
            </label>
            <PasswordInput
              minLength={8}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              ariaLabel="New Password"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-xs text-zinc-300 uppercase">
              Confirm New Password
            </label>
            <PasswordInput
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              ariaLabel="Confirm New Password"
            />
          </div>

          <button
            type="submit"
            disabled={savingPassword}
            className="inline-flex items-center gap-2 rounded-xl border border-violet-400/40 bg-violet-500/15 px-5 py-2.5 font-mono text-xs font-semibold text-violet-200 uppercase hover:bg-violet-500/25 disabled:opacity-60"
          >
            {savingPassword ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
            <span>{savingPassword ? 'Updating...' : 'Update Password'}</span>
          </button>
        </form>
      </div>

      {/* Two-Factor Authentication (2FA) */}
      <div className="space-y-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            {is2FAEnabled ? (
              <ShieldCheck className="h-5 w-5 text-emerald-300" />
            ) : (
              <ShieldAlert className="h-5 w-5 text-amber-300" />
            )}
            <div>
              <h2 className="font-mono text-xs tracking-wider text-white uppercase">
                Two-Factor Authentication (TOTP)
              </h2>
              <p className="mt-0.5 text-xs text-zinc-400">
                Protect your admin login with a 6-digit code from Google Authenticator or Authy.
              </p>
            </div>
          </div>

          <span
            className={`rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase ${
              is2FAEnabled
                ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                : 'border-amber-400/35 bg-amber-500/15 text-amber-200'
            }`}
          >
            {is2FAEnabled ? '2FA Enabled' : '2FA Disabled'}
          </span>
        </div>

        {is2FAEnabled ? (
          <form onSubmit={handleDisable2FA} className="space-y-4 max-w-md">
            <p className="text-sm text-zinc-300">
              Two-factor authentication is currently active on your account. Enter your current
              password below if you want to disable it.
            </p>
            <PasswordInput
              value={disablePassword}
              onChange={(e) => setDisablePassword(e.target.value)}
              placeholder="Current password to confirm"
              focusBorderClass="focus:border-rose-400/60"
              ariaLabel="Current password to disable 2FA"
            />
            <button
              type="submit"
              disabled={loading2FA}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-400/40 bg-rose-500/15 px-5 py-2.5 font-mono text-xs font-semibold text-rose-200 uppercase hover:bg-rose-500/25 disabled:opacity-60"
            >
              {loading2FA && <Loader2 className="h-4 w-4 animate-spin" />}
              <span>Disable 2FA</span>
            </button>
          </form>
        ) : setupData ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-3 rounded-xl border border-white/10 bg-[#05050c] p-5">
              <p className="font-mono text-xs text-cyan-300 uppercase">
                1. Scan QR or Enter Secret Key
              </p>
              <div className="inline-block rounded-xl bg-white p-2.5">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=168x168&data=${encodeURIComponent(
                    setupData.otpauthUrl
                  )}`}
                  alt="2FA QR Code"
                  className="h-40 w-40"
                />
              </div>
              <div>
                <p className="mb-1 font-mono text-[11px] text-zinc-400">Manual Setup Key:</p>
                <div className="flex items-center gap-2">
                  <code className="flex-1 break-all rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-xs text-cyan-200">
                    {setupData.secret}
                  </code>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(setupData.secret);
                      setCopiedSecret(true);
                      window.setTimeout(() => setCopiedSecret(false), 2000);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2 font-mono text-xs text-zinc-200 hover:border-cyan-400/50"
                  >
                    {copiedSecret ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedSecret ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleEnable2FA}
              className="flex flex-col justify-between space-y-4 rounded-xl border border-white/10 bg-[#05050c] p-5"
            >
              <div className="space-y-3">
                <p className="font-mono text-xs text-violet-300 uppercase">
                  2. Verify 6-Digit Code
                </p>
                <p className="text-xs leading-relaxed text-zinc-400">
                  Enter the 6-digit code generated by your authenticator app to activate 2FA.
                </p>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  required
                  value={totpCode}
                  onChange={(e) => setTotpCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="000000"
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-center font-mono text-lg tracking-[0.35em] text-white placeholder-zinc-600 focus:border-cyan-400/60 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={loading2FA}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/20 px-4 py-2.5 font-mono text-xs font-semibold text-emerald-200 uppercase hover:bg-emerald-500/30 disabled:opacity-60"
                >
                  {loading2FA && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>Verify & Enable 2FA</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSetupData(null)}
                  className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs text-zinc-300 hover:text-white"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleStart2FASetup}
            disabled={loading2FA}
            className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/45 bg-cyan-500/15 px-5 py-2.5 font-mono text-xs font-semibold text-cyan-200 uppercase hover:bg-cyan-500/25 disabled:opacity-60"
          >
            {loading2FA ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
            <span>Enable 2FA Authentication</span>
          </button>
        )}
      </div>
    </div>
  );
}
