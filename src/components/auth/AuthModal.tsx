import React, { useState } from 'react';
import {
  Sprout,
  LogIn,
  UserPlus,
  CheckCircle2,
  AlertCircle,
  Phone,
  Mail,
  Lock,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AuthModal: React.FC = () => {
  const { signIn, signUp, requestPasswordReset, updatePassword, isPasswordRecovery } = useApp();
  const [activeTab, setActiveTab] = useState<'login' | 'register' | 'reset'>('login');

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loginMessage, setLoginMessage] = useState('');

  // Register form state
  const [regFirstName, setRegFirstName] = useState('');
  const [regLastName, setRegLastName] = useState('');
  const [regMobile, setRegMobile] = useState('+27 ');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regError, setRegError] = useState('');

  // Reset password state
  const [resetEmail, setResetEmail] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [resetError, setResetError] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newPasswordError, setNewPasswordError] = useState('');

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      await signIn(loginEmail.trim(), loginPassword);
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : 'Sign in failed. Please try again.');
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    setLoginMessage('');
    if (!regFirstName.trim() || !regLastName.trim() || !regEmail.trim()) {
      setRegError('Please fill in your first name, last name, and email address.');
      return;
    }
    try {
      const needsEmailConfirmation = await signUp(
        regEmail.trim(),
        regPassword,
        regMobile.trim(),
        regFirstName.trim(),
        regLastName.trim()
      );
      setLoginEmail(regEmail.trim());
      setLoginPassword('');
      setLoginError('');
      setLoginMessage(
        needsEmailConfirmation
          ? 'Account created. Check your email and confirm your address before signing in.'
          : 'Account created successfully. Please sign in to continue.'
      );
      setActiveTab('login');
    } catch (error) {
      setRegError(error instanceof Error ? error.message : 'Registration failed. Please try again.');
    }
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetError('');
    try {
      await requestPasswordReset(resetEmail.trim());
      setResetSent(true);
    } catch (error) {
      setResetError(error instanceof Error ? error.message : 'Could not send the reset email.');
    }
  };

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewPasswordError('');
    if (newPassword.length < 8) {
      setNewPasswordError('Use at least 8 characters for your new password.');
      return;
    }
    try {
      await updatePassword(newPassword);
    } catch (error) {
      setNewPasswordError(error instanceof Error ? error.message : 'Could not update your password.');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 bg-gradient-to-b from-green-50 via-white to-green-50">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-green-200 overflow-hidden">
        {/* Header Banner */}
        <div className="bg-green-800 text-white p-6 text-center">
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-white/20">
            <Sprout className="w-8 h-8 text-emerald-300" />
          </div>
          <h1 className="text-xl font-bold">Thulwane Organic Farming</h1>
          <p className="text-xs text-green-200 mt-1">
            Farmer Registration
          </p>
        </div>

        {/* Tab Selection */}
        {!isPasswordRecovery && (
        <div className="flex border-b border-green-100 bg-green-50/50">
          <button
            onClick={() => {
              setActiveTab('login');
              setLoginError('');
            }}
            className={`flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors ${
              activeTab === 'login'
                ? 'bg-white text-green-800 border-b-2 border-green-700'
                : 'text-gray-600 hover:text-green-800'
            }`}
          >
            <LogIn className="w-4 h-4" />
            Farmer Login
          </button>

          <button
            onClick={() => {
              setActiveTab('register');
              setRegError('');
            }}
            className={`flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors ${
              activeTab === 'register'
                ? 'bg-white text-green-800 border-b-2 border-green-700'
                : 'text-gray-600 hover:text-green-800'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            New Farmer
          </button>
        </div>
        )}

        {/* Body Content */}
        <div className="p-6">
          {isPasswordRecovery ? (
            <form onSubmit={handlePasswordUpdate} className="space-y-4">
              <h2 className="font-bold text-gray-900">Choose a new password</h2>
              {newPasswordError && (
                <p role="alert" className="text-xs text-red-700">{newPasswordError}</p>
              )}
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="At least 8 characters"
                minLength={8}
                autoComplete="new-password"
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm outline-none focus:ring-2 focus:ring-green-600"
              />
              <button type="submit" className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3 rounded-xl">
                Update Password
              </button>
            </form>
          ) : activeTab === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              {loginError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}
              {loginMessage && (
                <div role="status" className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl">
                  {loginMessage}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="name@example.co.za"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 focus:border-green-600 text-sm outline-none transition"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    autoComplete="current-password"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 focus:border-green-600 text-sm outline-none transition"
                    required
                  />
                </div>
                <div className="flex justify-end mt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('reset');
                      setResetSent(false);
                    }}
                    className="text-xs text-green-700 hover:text-green-800 font-semibold transition"
                  >
                    Forgot Password?
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-base"
              >
                <span>Login to My Farmer Account</span>
                <ArrowRight className="w-5 h-5" />
              </button>

            </form>
          )}

          {activeTab === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              {regError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{regError}</span>
                </div>
              )}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    First Name *
                  </label>
                  <input
                    type="text"
                    value={regFirstName}
                    onChange={(e) => setRegFirstName(e.target.value)}
                    placeholder="e.g. Sipho"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    value={regLastName}
                    onChange={(e) => setRegLastName(e.target.value)}
                    placeholder="e.g. Mokoena"
                    className="w-full px-3 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Mobile Phone Number *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={regMobile}
                    onChange={(e) => setRegMobile(e.target.value)}
                    placeholder="+27 82 555 0100"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="yourname@gmail.com"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Create Password *
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                  <input
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="At least 8 characters"
                    minLength={8}
                    autoComplete="new-password"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-base mt-2"
              >
                <span>Register & Start Profile</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <p className="text-[11px] text-gray-500 text-center">
                Your registration and uploaded photos are stored in the programme's Supabase project and can be viewed by its administrators. The programme owner must publish a full privacy notice and contact details before public launch.
              </p>
            </form>
          )}

          {activeTab === 'reset' && (
            <div className="space-y-4">
              {!resetSent ? (
                <form onSubmit={handleResetSubmit} className="space-y-4">
                  <p className="text-xs text-gray-600">
                    Enter your email address and we will send a secure password reset link.
                  </p>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      Email or Phone Number
                    </label>
                    <input
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      type="email"
                      placeholder="name@example.co.za"
                      className="w-full px-3 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-green-600 text-sm outline-none"
                      required
                    />
                  </div>
                  {resetError && <p role="alert" className="text-xs text-red-700">{resetError}</p>}
                  <button
                    type="submit"
                    className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-3 px-6 rounded-xl shadow transition"
                  >
                    Send Reset Link / SMS
                  </button>
                </form>
              ) : (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h4 className="font-bold text-gray-900">Reset Instructions Sent!</h4>
                  <p className="text-xs text-gray-600">
                    If an account exists for <strong>{resetEmail}</strong>, Supabase will email a password reset link.
                  </p>
                  <button
                    onClick={() => setActiveTab('login')}
                    className="bg-green-700 text-white text-xs font-semibold px-4 py-2 rounded-lg"
                  >
                    Return to Login
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};