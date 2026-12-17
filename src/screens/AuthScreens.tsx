import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Smartphone,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { REWARDS_HERO_URL } from '../data/mockData';
import { KevzpayLogo } from '../components/KevzpayLogo';

const GoogleMark: React.FC = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
    <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z" />
    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z" />
    <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z" />
    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z" />
  </svg>
);

export const SplashScreen: React.FC = () => {
  const { navigate } = useApp();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#6D28D9] via-[#5B21B6] to-[#3B0764] text-white flex flex-col items-center justify-center px-6 py-12">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="text-center lg:text-left space-y-6">
          <div className="inline-flex">
            <KevzpayLogo size="lg" light />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance">
            Earn rewards daily. Pay bills & shop with vouchers.
          </h1>
          <p className="text-[#DDD6FE] text-base sm:text-lg leading-relaxed max-w-xl mx-auto lg:mx-0">
            Earn · Complete Tasks · Get Rewards · Top Up · Pay Bills · Shop with Vouchers
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
            <button
              onClick={() => navigate('onboarding')}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white text-[#5B21B6] font-bold text-sm hover:bg-[#F5F3FF] transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => navigate('home')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl border border-white/25 bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors whitespace-nowrap"
            >
              Enter Dashboard
            </button>
          </div>
        </div>

        <div className="rounded-3xl overflow-hidden border border-white/15 bg-[#4C1D95]/60 shadow-2xl">
          <img
            src={REWARDS_HERO_URL}
            alt="Kevzpay digital rewards and voucher shopping illustration"
            referrerPolicy="no-referrer"
            className="w-full h-72 sm:h-80 object-cover"
          />
        </div>
      </div>
    </div>
  );
};

export const OnboardingScreen: React.FC = () => {
  const { navigate } = useApp();
  const [step, setStep] = useState(0);

  const slides = [
    {
      title: 'Complete Simple Tasks & Earn Daily Cash Rewards',
      body: 'Earn instant rewards by subscribing on YouTube, posting on WhatsApp Status, downloading partner apps, and visiting promotional sites.',
      highlight: 'Up to 50 daily tasks on Premium · Instant wallet credit',
    },
    {
      title: 'Buy Airtime, Mobile Data & Pay Utility Bills in Seconds',
      body: 'Top up MTN, Airtel, Glo, or 9mobile, settle IKEDC/EKEDC electricity tokens, renew DStv/GOtv, and purchase WAEC or JAMB pins.',
      highlight: '2% cashback on airtime · Zero hidden fees',
    },
    {
      title: 'Unlock Weekend & Weekly Store Shopping Vouchers',
      body: 'Free users get a ₦2,000 weekend voucher and referral bonuses, while Premium members enjoy a ₦15,000 weekly voucher for approved stores.',
      highlight: 'Redeem at Shoprite, Spar, Jumia, Slot & more',
    },
  ];

  const current = slides[step];

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-4xl bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-2 items-stretch">
        <div className="bg-gradient-to-br from-[#6D28D9] to-[#4C1D95] p-8 flex flex-col justify-between text-white">
          <div className="flex items-center justify-between">
            <KevzpayLogo size="md" light />
            <button
              onClick={() => navigate('login')}
              className="text-xs font-semibold text-[#DDD6FE] hover:text-white transition-colors"
            >
              Skip to Login
            </button>
          </div>
          <div className="my-6 rounded-2xl overflow-hidden border border-white/15">
            <img
              src={REWARDS_HERO_URL}
              alt="Kevzpay rewards illustration"
              referrerPolicy="no-referrer"
              className="w-full h-56 object-cover"
            />
          </div>
          <p className="text-xs text-[#DDD6FE]">{current.highlight}</p>
        </div>

        <div className="p-8 sm:p-10 flex flex-col justify-between space-y-8">
          <div className="space-y-4">
            <p className="text-xs font-semibold text-[#6D28D9]">
              Step {step + 1} of {slides.length}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#111827] text-balance leading-snug">
              {current.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{current.body}</p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-2">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setStep(idx)}
                  aria-label={`Onboarding slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === step ? 'w-8 bg-[#6D28D9]' : 'w-2 bg-slate-200 hover:bg-slate-300'
                  }`}
                />
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              {step < slides.length - 1 ? (
                <button
                  onClick={() => setStep(step + 1)}
                  className="flex-1 py-3 px-5 rounded-xl bg-[#6D28D9] text-white font-semibold text-sm hover:bg-[#5B21B6] transition-colors flex items-center justify-center gap-2"
                >
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => navigate('register')}
                  className="flex-1 py-3 px-5 rounded-xl bg-[#6D28D9] text-white font-semibold text-sm hover:bg-[#5B21B6] transition-colors flex items-center justify-center gap-2"
                >
                  Create Your Account
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => navigate('login')}
                className="py-3 px-5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
              >
                Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const RegisterScreen: React.FC = () => {
  const { navigate, registerUser } = useApp();
  const [step, setStep] = useState<'form' | 'otp-phone' | 'otp-email'>('form');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+234');
  const [phone, setPhone] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [phoneOtp, setPhoneOtp] = useState('482910');
  const [emailOtp, setEmailOtp] = useState('915304');
  const [error, setError] = useState('');

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.includes('@')) {
      setError('Please enter a valid Gmail address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 9) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (username.trim().length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setStep('otp-phone');
  };

  const handleVerifyPhone = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneOtp.trim().length < 4) {
      setError('Enter the 6-digit SMS OTP code.');
      return;
    }
    setError('');
    setStep('otp-email');
  };

  const handleVerifyEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailOtp.trim().length < 4) {
      setError('Enter the 6-digit Email verification code.');
      return;
    }
    registerUser({
      fullName: username,
      username,
      email,
      phone: `${countryCode} ${phone}`,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col items-center text-center space-y-2">
          <KevzpayLogo size="md" />
          <h1 className="text-2xl font-bold text-[#111827] pt-2">
            {step === 'form'
              ? 'Create Your Account'
              : step === 'otp-phone'
                ? 'Verify Phone Number'
                : 'Verify Gmail Address'}
          </h1>
          <p className="text-sm text-slate-500">
            {step === 'form'
              ? 'Join Kevzpay to earn rewards, complete tasks, and enjoy our services.'
              : step === 'otp-phone'
                ? `Enter the 6-digit OTP sent via SMS to ${countryCode} ${phone || 'your phone'}.`
                : `Enter the verification code sent to ${email || 'your Gmail address'}.`}
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        {step === 'form' && (
          <form onSubmit={handleSubmitForm} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Gmail Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your Gmail (e.g. name@gmail.com)"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Phone Number</label>
              <div className="flex gap-2">
                <select
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                  className="px-3 py-3 rounded-xl border border-slate-200 text-sm font-medium bg-slate-50 focus:outline-none focus:border-[#6D28D9]"
                >
                  <option value="+234">+234</option>
                  <option value="+233">+233</option>
                  <option value="+254">+254</option>
                  <option value="+44">+44</option>
                </select>
                <div className="relative flex-1">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="803 419 2840"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Username</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Choose a unique username"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create password"
                  className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  aria-label="Toggle password visibility"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Confirm Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm password"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#6D28D9] text-white font-semibold text-sm hover:bg-[#5B21B6] transition-colors"
            >
              Create Account
            </button>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-200" />
              <span className="shrink mx-3 text-xs text-slate-400">or</span>
              <div className="flex-grow border-t border-slate-200" />
            </div>

            <button
              type="button"
              onClick={() => navigate('home')}
              className="w-full py-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2.5"
            >
              <GoogleMark />
              Continue with Google
            </button>
          </form>
        )}

        {step === 'otp-phone' && (
          <form onSubmit={handleVerifyPhone} className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#F5F3FF] border border-[#DDD6FE] flex items-start gap-3">
              <Smartphone className="w-5 h-5 text-[#6D28D9] shrink-0 mt-0.5" />
              <div className="text-xs text-[#4C1D95]">
                Demo SMS OTP pre-filled for instant testing. Tap Verify Phone to continue to email verification.
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">6-Digit SMS OTP</label>
              <input
                type="text"
                value={phoneOtp}
                onChange={(e) => setPhoneOtp(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-center font-mono text-lg tracking-widest focus:outline-none focus:border-[#6D28D9]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#6D28D9] text-white font-semibold text-sm hover:bg-[#5B21B6] transition-colors"
            >
              Verify Phone Number
            </button>
            <button
              type="button"
              onClick={() => setStep('form')}
              className="w-full py-2.5 text-xs font-semibold text-slate-500 hover:text-slate-700"
            >
              Edit registration details
            </button>
          </form>
        )}

        {step === 'otp-email' && (
          <form onSubmit={handleVerifyEmail} className="space-y-4">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-xs text-emerald-800">
                Phone verified! Confirm your Gmail verification code to enter your Kevzpay dashboard.
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Verification Code</label>
              <input
                type="text"
                value={emailOtp}
                onChange={(e) => setEmailOtp(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-center font-mono text-lg tracking-widest focus:outline-none focus:border-[#6D28D9]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#6D28D9] text-white font-semibold text-sm hover:bg-[#5B21B6] transition-colors"
            >
              Complete Verification & Continue
            </button>
          </form>
        )}

        <p className="text-center text-xs text-slate-500">
          Already have an account?{' '}
          <button
            onClick={() => navigate('login')}
            className="font-semibold text-[#6D28D9] hover:underline"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
};

export const LoginScreen: React.FC = () => {
  const { navigate, loginUser } = useApp();
  const [email, setEmail] = useState('gabriel.enoch@gmail.com');
  const [password, setPassword] = useState('••••••••••');
  const [showPass, setShowPass] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginUser(email);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col items-center text-center space-y-2">
          <KevzpayLogo size="md" />
          <h1 className="text-2xl font-bold text-[#111827] pt-2">Welcome Back</h1>
          <p className="text-sm text-slate-500">Login to your Kevzpay account.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Gmail Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your Gmail"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your Password"
                className="w-full pl-10 pr-10 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                aria-label="Toggle password visibility"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <div className="flex justify-end mt-1.5">
              <button
                type="button"
                onClick={() => navigate('forgot-password')}
                className="text-xs font-semibold text-[#6D28D9] hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#6D28D9] text-white font-semibold text-sm hover:bg-[#5B21B6] transition-colors"
          >
            Login
          </button>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-slate-200" />
            <span className="shrink mx-3 text-xs text-slate-400">or</span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          <button
            type="button"
            onClick={() => loginUser('gabriel.enoch@gmail.com')}
            className="w-full py-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors flex items-center justify-center gap-2.5"
          >
            <GoogleMark />
            Continue with Google
          </button>
        </form>

        <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
          <button onClick={() => navigate('splash')} className="hover:text-[#6D28D9] font-medium">
            View Splash Screen
          </button>
          <span>
            Don&apos;t have an account?{' '}
            <button
              onClick={() => navigate('register')}
              className="font-semibold text-[#6D28D9] hover:underline"
            >
              Sign Up
            </button>
          </span>
        </div>
      </div>
    </div>
  );
};

export const ForgotPasswordScreen: React.FC = () => {
  const { navigate } = useApp();
  const [step, setStep] = useState<'request' | 'otp' | 'done'>('request');
  const [email, setEmail] = useState('gabriel.enoch@gmail.com');
  const [otp, setOtp] = useState('629104');
  const [newPass, setNewPass] = useState('');

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-6">
        <div className="flex flex-col items-center text-center space-y-2">
          <KevzpayLogo size="md" />
          <h1 className="text-2xl font-bold text-[#111827] pt-2">
            {step === 'request'
              ? 'Forgot Password'
              : step === 'otp'
                ? 'Reset Password'
                : 'Password Updated'}
          </h1>
          <p className="text-sm text-slate-500">
            {step === 'request'
              ? 'Enter your registered Gmail address to receive a password reset OTP.'
              : step === 'otp'
                ? `Enter the verification code sent to ${email} and choose a new password.`
                : 'Your Kevzpay password has been securely updated.'}
          </p>
        </div>

        {step === 'request' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep('otp');
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Registered Gmail Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#6D28D9] text-white font-semibold text-sm hover:bg-[#5B21B6] transition-colors"
            >
              Send Reset OTP
            </button>
          </form>
        )}

        {step === 'otp' && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setStep('done');
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">6-Digit OTP Code</label>
              <input
                type="text"
                required
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 font-mono text-center tracking-widest text-sm focus:outline-none focus:border-[#6D28D9]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">New Password</label>
              <input
                type="password"
                required
                minLength={6}
                value={newPass}
                onChange={(e) => setNewPass(e.target.value)}
                placeholder="Minimum 6 characters"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#6D28D9] text-white font-semibold text-sm hover:bg-[#5B21B6] transition-colors"
            >
              Reset Password
            </button>
          </form>
        )}

        {step === 'done' && (
          <div className="space-y-4 text-center">
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <button
              onClick={() => navigate('login')}
              className="w-full py-3 rounded-xl bg-[#6D28D9] text-white font-semibold text-sm hover:bg-[#5B21B6] transition-colors"
            >
              Back to Login
            </button>
          </div>
        )}

        <p className="text-center text-xs text-slate-500">
          Remembered your password?{' '}
          <button onClick={() => navigate('login')} className="font-semibold text-[#6D28D9] hover:underline">
            Return to Login
          </button>
        </p>
      </div>
    </div>
  );
};
