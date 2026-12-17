import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Crown,
  Gift,
  Info,
  KeyRound,
  Share2,
  ShoppingBag,
  Sparkles,
  Store,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  APPROVED_STORES,
  PLAN_DEFINITIONS,
  VALID_PRO_ACTIVATION_CODES,
} from '../data/mockData';
import { formatNaira, formatNairaWhole } from '../components/KevzpayLogo';

export const UpgradePlansScreen: React.FC = () => {
  const { user, navigate } = useApp();

  const comparisonRows = [
    { feature: 'Daily Tasks Limit', free: '5', pro: '10', premium: '50' },
    { feature: 'Weekend / Weekly Voucher', free: '₦2,000 Weekend', pro: '₦2,000 Weekend', premium: '₦15,000 Weekly' },
    { feature: 'Invite to Get More Vouchers', free: 'Yes', pro: 'Yes', premium: 'Yes' },
    { feature: 'Post on WhatsApp Status (24 Hours)', free: 'Yes', pro: 'Yes', premium: 'Yes' },
    { feature: 'Shop at Approved Participating Stores', free: 'Eligible items', pro: 'Eligible items', premium: 'Full Weekly Voucher' },
    { feature: 'Activation Code Required', free: 'No', pro: 'Yes (Before Payment)', premium: 'No' },
    { feature: 'Upgrade Anytime', free: '—', pro: 'To Premium', premium: 'Unlocked' },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#6D28D9] via-[#5B21B6] to-[#4C1D95] rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-balance">
            Upgrade Your Plan and Earn More!
          </h2>
          <p className="text-sm text-[#DDD6FE]">
            Free users can upgrade to Pro or Premium, and Pro users can upgrade to Premium whenever they choose.
          </p>
        </div>
        <div className="px-4 py-3 rounded-2xl bg-white/15 border border-white/20 text-xs shrink-0">
          <p className="text-[#DDD6FE]">Active Plan</p>
          <p className="text-base font-bold capitalize mt-0.5">{user.plan} Plan</p>
        </div>
      </div>

      {/* Activation Code Notice */}
      <div className="p-4 rounded-2xl bg-[#F5F3FF] border border-[#DDD6FE] flex items-start gap-3">
        <Info className="w-5 h-5 text-[#6D28D9] shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-[#4C1D95]">
          <span className="font-bold">Before upgrading to Pro (₦5,000):</span> A valid activation code is required and verified prior to payment. You can enter and verify your code on the Pro Activation Code screen.
        </div>
      </div>

      {/* 3 Tier Plan Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
        {PLAN_DEFINITIONS.map((plan) => {
          const isCurrent = user.plan === plan.id;
          const canUpgrade =
            (plan.id === 'pro' && user.plan === 'free') ||
            (plan.id === 'premium' && user.plan !== 'premium');

          return (
            <div
              key={plan.id}
              className={`bg-white rounded-3xl border p-6 flex flex-col justify-between space-y-6 ${
                plan.id === 'premium'
                  ? 'border-[#6D28D9] shadow-sm'
                  : 'border-slate-200'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-[#111827]">{plan.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{plan.audience}</p>
                  </div>
                  {isCurrent && (
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                      Current
                    </span>
                  )}
                </div>

                <div>
                  <p className="text-3xl font-bold text-[#6D28D9] tabular-nums">
                    {formatNairaWhole(plan.price)}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Up to {plan.dailyTaskLimit} tasks daily · {plan.weekendOrWeeklyVoucher}
                  </p>
                </div>

                <ul className="space-y-2.5 border-t border-slate-100 pt-4">
                  {plan.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {isCurrent ? (
                  <button
                    disabled
                    className="w-full py-3 rounded-xl bg-slate-100 text-slate-500 font-semibold text-sm cursor-default"
                  >
                    Active Plan
                  </button>
                ) : canUpgrade ? (
                  <button
                    onClick={() =>
                      navigate(plan.id === 'pro' ? 'pro-activation' : 'premium-upgrade')
                    }
                    className="w-full py-3 rounded-xl bg-[#6D28D9] text-white font-bold text-sm hover:bg-[#5B21B6] transition-colors"
                  >
                    {plan.id === 'pro' ? 'Verify Code & Upgrade to Pro' : 'Upgrade to Premium'}
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full py-3 rounded-xl bg-slate-100 text-slate-400 font-semibold text-sm cursor-default"
                  >
                    Included in Higher Tier
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Plan Details Comparison Table */}
      <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="text-base font-bold text-[#111827]">Plan Details Comparison</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F6F5FB] text-xs font-bold text-slate-700 border-b border-slate-200">
                <th className="py-3.5 px-5">Features</th>
                <th className="py-3.5 px-4 text-center">Free (₦0)</th>
                <th className="py-3.5 px-4 text-center text-[#5B21B6]">Pro (₦5,000)</th>
                <th className="py-3.5 px-4 text-center text-[#5B21B6]">Premium (₦50,000)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              {comparisonRows.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-5 font-medium text-[#111827]">{row.feature}</td>
                  <td className="py-3.5 px-4 text-center text-slate-600 tabular-nums">{row.free}</td>
                  <td className="py-3.5 px-4 text-center font-semibold text-[#111827] tabular-nums">{row.pro}</td>
                  <td className="py-3.5 px-4 text-center font-bold text-[#6D28D9] tabular-nums">{row.premium}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export const ProActivationScreen: React.FC = () => {
  const { user, walletBalance, upgradeToPro, navigate } = useApp();
  const [code, setCode] = useState('');
  const [verified, setVerified] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const handleVerifyCode = () => {
    const clean = code.trim().toUpperCase();
    if (VALID_PRO_ACTIVATION_CODES.includes(clean)) {
      setVerified(true);
      setFeedback({
        ok: true,
        message: `Activation code ${clean} is valid! You can now complete your ₦5,000 Pro Plan payment.`,
      });
    } else {
      setVerified(false);
      setFeedback({
        ok: false,
        message: `Invalid activation code. Try one of the sample codes: ${VALID_PRO_ACTIVATION_CODES[0]}`,
      });
    }
  };

  const handleUpgrade = (e: React.FormEvent) => {
    e.preventDefault();
    const res = upgradeToPro(code);
    setFeedback(res);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-[#111827]">Pro Plan Activation</h2>
            <p className="text-xs sm:text-sm text-slate-500">
              Upgrade price: ₦5,000 · Maximum of 10 tasks daily · Pro earning opportunities
            </p>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-[#F5F3FF] text-[#6D28D9] flex items-center justify-center shrink-0">
            <KeyRound className="w-5 h-5" />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#F6F5FB] border border-slate-200 text-xs text-slate-700 space-y-1.5">
          <p className="font-bold text-[#111827]">Activation Code Requirement (Verify Before Payment)</p>
          <p>
            To prevent unauthorized upgrades, Pro Plan activation requires a valid Kevzpay activation code before deducting ₦5,000 from your wallet.
          </p>
          <p className="font-mono text-[#5B21B6] pt-1">
            Valid test codes: {VALID_PRO_ACTIVATION_CODES.join(' · ')}
          </p>
        </div>

        {feedback && (
          <div
            className={`p-4 rounded-xl border text-sm ${
              feedback.ok
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {feedback.message}
          </div>
        )}

        <form onSubmit={handleUpgrade} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Enter Pro Activation Code
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setVerified(false);
                }}
                placeholder="e.g. KEVZ-PRO-2026"
                className="flex-1 px-4 py-3 rounded-xl border border-slate-200 font-mono uppercase text-sm focus:outline-none focus:border-[#6D28D9]"
              />
              <button
                type="button"
                onClick={handleVerifyCode}
                className="px-4 py-3 rounded-xl bg-[#F5F3FF] text-[#5B21B6] font-bold text-xs hover:bg-[#EDE9FE] whitespace-nowrap"
              >
                Verify Code
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 flex items-center justify-between text-sm">
            <div>
              <p className="text-xs text-slate-500">Wallet Balance</p>
              <p className="font-bold text-[#111827] tabular-nums">{formatNaira(walletBalance)}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-500">Upgrade Fee</p>
              <p className="font-bold text-[#6D28D9] tabular-nums">₦5,000.00</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              disabled={user.plan !== 'free' || !verified}
              className={`flex-1 py-3.5 px-5 rounded-xl font-bold text-sm transition-colors ${
                user.plan !== 'free' || !verified
                  ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                  : 'bg-[#6D28D9] text-white hover:bg-[#5B21B6]'
              }`}
            >
              {user.plan !== 'free'
                ? `Already on ${user.plan.toUpperCase()} Plan`
                : 'Complete ₦5,000 Pro Upgrade'}
            </button>
            <button
              type="button"
              onClick={() => navigate('plans')}
              className="py-3.5 px-5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50"
            >
              View All Plans
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const PremiumUpgradeScreen: React.FC = () => {
  const { user, walletBalance, upgradeToPremium, navigate } = useApp();
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const handleUpgrade = () => {
    setFeedback(upgradeToPremium());
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="bg-gradient-to-br from-[#6D28D9] to-[#4C1D95] rounded-3xl p-6 sm:p-8 text-white space-y-4">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#DDD6FE]">
            <Crown className="w-4 h-4 text-amber-300" />
            Premium Subscription
          </span>
          <span className="text-2xl font-bold tabular-nums">₦50,000</span>
        </div>
        <h2 className="text-2xl font-bold">Unlock 50 Daily Tasks & ₦15,000 Weekly Store Vouchers</h2>
        <p className="text-sm text-[#EDE9FE]">
          Free and Pro users can upgrade to Premium anytime. No activation code required.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
        <h3 className="text-base font-bold text-[#111827]">Everything Included in Premium</h3>
        <ul className="space-y-2.5 text-sm text-slate-700">
          {PLAN_DEFINITIONS[2].highlights.map((h) => (
            <li key={h} className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {feedback && (
          <div
            className={`p-4 rounded-xl border text-sm ${
              feedback.ok
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            <p className="font-semibold">{feedback.message}</p>
            {!feedback.ok && walletBalance < 50000 && (
              <button
                onClick={() => navigate('add-money')}
                className="mt-2 text-xs font-bold text-[#6D28D9] underline"
              >
                Add Money to Wallet →
              </button>
            )}
          </div>
        )}

        <div className="p-4 rounded-xl bg-[#F6F5FB] border border-slate-200 flex items-center justify-between text-sm">
          <div>
            <p className="text-xs text-slate-500">Available Wallet Balance</p>
            <p className="font-bold text-[#111827] tabular-nums">{formatNaira(walletBalance)}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Premium Plan Price</p>
            <p className="font-bold text-[#6D28D9] tabular-nums">₦50,000.00</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={handleUpgrade}
            disabled={user.plan === 'premium'}
            className={`flex-1 py-3.5 px-5 rounded-xl font-bold text-sm transition-colors ${
              user.plan === 'premium'
                ? 'bg-emerald-100 text-emerald-800 cursor-default'
                : 'bg-[#6D28D9] text-white hover:bg-[#5B21B6]'
            }`}
          >
            {user.plan === 'premium' ? 'Premium Plan Active' : 'Pay ₦50,000 & Activate Premium'}
          </button>
          <button
            onClick={() => navigate('add-money')}
            className="py-3.5 px-5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50"
          >
            Top Up Wallet
          </button>
        </div>
      </div>
    </div>
  );
};

export const VoucherWalletScreen: React.FC = () => {
  const { vouchers, voucherRedemptions, user, navigate } = useApp();

  const totalAvailableVoucher = vouchers
    .filter((v) => v.status === 'active')
    .reduce((sum, v) => sum + v.balance, 0);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-[#6D28D9] to-[#5B21B6] rounded-3xl p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs text-[#DDD6FE]">Total Active Voucher Balance</p>
          <p className="text-3xl font-bold tabular-nums mt-1">{formatNaira(totalAvailableVoucher)}</p>
          <p className="text-xs text-[#EDE9FE] mt-1">
            {user.plan === 'premium'
              ? 'Includes your ₦15,000 weekly Premium store voucher'
              : 'Free Plan includes ₦2,000 weekend vouchers + referral voucher bonuses'}
          </p>
        </div>
        <button
          onClick={() => navigate('stores')}
          className="px-5 py-3 rounded-xl bg-white text-[#5B21B6] font-bold text-sm hover:bg-[#F5F3FF] transition-colors flex items-center gap-2 whitespace-nowrap self-start sm:self-center"
        >
          <Store className="w-4 h-4" />
          Shop Approved Stores
        </button>
      </div>

      <section className="space-y-3">
        <h2 className="text-base font-bold text-[#111827]">Your Vouchers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vouchers.map((v) => (
            <div
              key={v.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#6D28D9]">{v.code}</span>
                  <span
                    className={`text-xs font-bold ${
                      v.status === 'active'
                        ? 'text-emerald-600'
                        : v.status === 'redeemed'
                          ? 'text-slate-500'
                          : 'text-amber-600'
                    }`}
                  >
                    {v.status === 'active'
                      ? 'Active'
                      : v.status === 'redeemed'
                        ? 'Redeemed'
                        : 'Premium Locked'}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#111827]">{v.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{v.description}</p>
              </div>

              <div className="border-t border-slate-100 pt-3 space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Remaining Balance</span>
                  <span className="font-bold text-[#111827] tabular-nums">
                    {formatNairaWhole(v.balance)} / {formatNairaWhole(v.amount)}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-slate-500">Expires</span>
                  <span className="font-medium text-slate-700">{v.expiryDate}</span>
                </div>

                {v.status === 'active' ? (
                  <button
                    onClick={() => navigate('stores')}
                    className="w-full py-2.5 rounded-xl bg-[#6D28D9] text-white font-semibold text-xs hover:bg-[#5B21B6] transition-colors"
                  >
                    Redeem at Participating Stores
                  </button>
                ) : v.planRequired === 'premium' && user.plan !== 'premium' ? (
                  <button
                    onClick={() => navigate('premium-upgrade')}
                    className="w-full py-2.5 rounded-xl bg-[#F5F3FF] text-[#5B21B6] font-semibold text-xs hover:bg-[#EDE9FE] transition-colors"
                  >
                    Unlock with Premium Plan
                  </button>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-[#111827] mb-4">Voucher Redemption History</h3>
        {voucherRedemptions.length === 0 ? (
          <p className="text-sm text-slate-500">No vouchers redeemed yet.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {voucherRedemptions.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#111827]">
                    {item.itemPurchased} · {item.storeName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {item.date} · Code: <span className="font-mono">{item.voucherCode}</span> · Ref:{' '}
                    <span className="font-mono">{item.reference}</span>
                  </p>
                </div>
                <p className="text-sm font-bold text-[#6D28D9] tabular-nums shrink-0">
                  -{formatNairaWhole(item.amountUsed)}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export const ApprovedStoresScreen: React.FC = () => {
  const { vouchers, redeemVoucherAtStore, navigate } = useApp();
  const activeVouchers = vouchers.filter((v) => v.status === 'active' && v.balance > 0);
  const [selectedVoucherId, setSelectedVoucherId] = useState(activeVouchers[0]?.id || '');
  const [selectedStoreId, setSelectedStoreId] = useState(APPROVED_STORES[0].id);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string; reference?: string } | null>(null);

  const selectedStore = APPROVED_STORES.find((s) => s.id === selectedStoreId) || APPROVED_STORES[0];

  const handleBuyWithVoucher = (itemName: string, price: number) => {
    if (!selectedVoucherId) {
      setFeedback({ ok: false, message: 'No active voucher available. Earn or upgrade to unlock vouchers.' });
      return;
    }
    const res = redeemVoucherAtStore(selectedVoucherId, selectedStore.name, itemName, price);
    setFeedback(res);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-[#111827]">Approved Participating Stores</h2>
          <p className="text-xs text-slate-500">
            Shop groceries, gadgets, pharmacy items & meals using your active Kevzpay vouchers
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedVoucherId}
            onChange={(e) => setSelectedVoucherId(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold bg-[#F6F5FB] focus:outline-none focus:border-[#6D28D9]"
          >
            {activeVouchers.length === 0 ? (
              <option value="">No active vouchers</option>
            ) : (
              activeVouchers.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.code} ({formatNairaWhole(v.balance)})
                </option>
              ))
            )}
          </select>
          <button
            onClick={() => navigate('vouchers')}
            className="px-3.5 py-2.5 rounded-xl bg-[#F5F3FF] text-[#5B21B6] text-xs font-bold whitespace-nowrap"
          >
            My Vouchers
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-xl border text-sm ${
            feedback.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          <p className="font-semibold">{feedback.message}</p>
          {feedback.reference && <p className="text-xs font-mono mt-1">Voucher Receipt: {feedback.reference}</p>}
        </div>
      )}

      {/* Store Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {APPROVED_STORES.map((store) => (
          <button
            key={store.id}
            onClick={() => setSelectedStoreId(store.id)}
            className={`p-4 rounded-2xl border text-left transition-all ${
              selectedStoreId === store.id
                ? 'border-[#6D28D9] bg-[#F5F3FF]'
                : 'border-slate-200 bg-white hover:border-[#DDD6FE]'
            }`}
          >
            <div
              className="w-10 h-10 rounded-xl text-white font-bold text-xs flex items-center justify-center mb-2.5"
              style={{ backgroundColor: store.accentColor }}
            >
              {store.initials}
            </div>
            <p className="text-sm font-bold text-[#111827] truncate">{store.name}</p>
            <p className="text-[11px] text-slate-500 truncate">{store.category}</p>
          </button>
        ))}
      </div>

      {/* Selected Store Catalog */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-lg font-bold text-[#111827]">{selectedStore.name}</h3>
            <p className="text-xs text-slate-500">{selectedStore.tagline}</p>
          </div>
          <span className="text-xs font-semibold text-emerald-700">Accepts Weekly & Weekend Vouchers</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {selectedStore.products.map((prod) => (
            <div
              key={prod.id}
              className="p-4 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-4"
            >
              <div>
                <p className="text-xs text-slate-500">{prod.category}</p>
                <p className="text-sm font-bold text-[#111827] mt-1">{prod.name}</p>
                <p className="text-lg font-bold text-[#6D28D9] tabular-nums mt-2">
                  {formatNairaWhole(prod.price)}
                </p>
              </div>
              <button
                onClick={() => handleBuyWithVoucher(prod.name, prod.price)}
                className="w-full py-2.5 rounded-xl bg-[#6D28D9] text-white font-semibold text-xs hover:bg-[#5B21B6] transition-colors flex items-center justify-center gap-1.5"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Pay with Voucher
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export const ReferralsScreen: React.FC = () => {
  const { user, referrals, inviteFriendBonus } = useApp();
  const [copied, setCopied] = useState(false);
  const [friendName, setFriendName] = useState('');
  const [friendEmail, setFriendEmail] = useState('');
  const [inviteFeedback, setInviteFeedback] = useState('');

  const referralLink = `https://kevzpay.app/join/${user.referralCode}`;
  const successfulCount = referrals.filter((r) => r.status === 'Successful').length;
  const totalRewards = referrals.reduce((sum, r) => sum + r.rewardEarned, 0);
  const totalVoucherBonuses = referrals.reduce((sum, r) => sum + r.voucherBonus, 0);

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    const res = inviteFriendBonus(friendName, friendEmail);
    setInviteFeedback(res.message);
    if (res.ok) {
      setFriendName('');
      setFriendEmail('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-[#6D28D9] to-[#5B21B6] rounded-3xl p-6 sm:p-8 text-white space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#DDD6FE]">
          <Sparkles className="w-4 h-4 text-amber-300" />
          Refer & Earn Cash + Extra Shopping Vouchers
        </div>
        <h2 className="text-2xl font-bold">Invite Friends and Earn ₦500 + ₦500 Voucher Per Referral</h2>
        <p className="text-sm text-[#EDE9FE] max-w-2xl">
          Share your unique Kevzpay link or code. When your friend registers and completes their first task, you earn instant cash and extra store voucher rewards.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <div className="flex-1 bg-white/15 border border-white/25 rounded-xl px-4 py-3 flex items-center justify-between gap-2">
            <span className="font-mono text-xs sm:text-sm truncate">{referralLink}</span>
            <button
              onClick={() => handleCopy(referralLink)}
              className="px-3 py-1.5 rounded-lg bg-white text-[#5B21B6] text-xs font-bold shrink-0 flex items-center gap-1"
            >
              <Copy className="w-3.5 h-3.5" />
              {copied ? 'Copied' : 'Copy Link'}
            </button>
          </div>
          <button
            onClick={() => handleCopy(user.referralCode)}
            className="px-5 py-3 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <Share2 className="w-4 h-4" />
            Code: {user.referralCode}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Total Invited Users</p>
          <p className="text-2xl font-bold text-[#111827] tabular-nums mt-1">{referrals.length}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Successful Referrals</p>
          <p className="text-2xl font-bold text-emerald-600 tabular-nums mt-1">{successfulCount}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Cash Rewards Earned</p>
          <p className="text-2xl font-bold text-[#6D28D9] tabular-nums mt-1">
            {formatNairaWhole(totalRewards)}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-5">
          <p className="text-xs text-slate-500">Voucher Rewards</p>
          <p className="text-2xl font-bold text-amber-600 tabular-nums mt-1">
            {formatNairaWhole(totalVoucherBonuses)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <form
          onSubmit={handleInvite}
          className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-4"
        >
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-[#6D28D9]" />
            <h3 className="text-base font-bold text-[#111827]">Send Direct Invite</h3>
          </div>
          {inviteFeedback && (
            <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 p-3 rounded-xl">
              {inviteFeedback}
            </p>
          )}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Friend&apos;s Name</label>
            <input
              type="text"
              value={friendName}
              onChange={(e) => setFriendName(e.target.value)}
              placeholder="e.g. Samuel Ade"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Friend&apos;s Gmail</label>
            <input
              type="email"
              value={friendEmail}
              onChange={(e) => setFriendEmail(e.target.value)}
              placeholder="friend@gmail.com"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#6D28D9] text-white font-bold text-sm hover:bg-[#5B21B6] transition-colors"
          >
            Send Referral Invite
          </button>
        </form>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-base font-bold text-[#111827]">Referral History</h3>
            <Gift className="w-4 h-4 text-[#6D28D9]" />
          </div>
          <div className="divide-y divide-slate-100">
            {referrals.map((ref) => (
              <div key={ref.id} className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#111827]">{ref.name}</p>
                  <p className="text-xs text-slate-500">
                    {ref.username} · {ref.joinedDate}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-bold text-[#111827] tabular-nums">
                    {ref.rewardEarned > 0
                      ? `+${formatNairaWhole(ref.rewardEarned)} + ₦${ref.voucherBonus} voucher`
                      : 'Pending'}
                  </p>
                  <p
                    className={`text-xs font-semibold ${
                      ref.status === 'Successful' ? 'text-emerald-600' : 'text-amber-600'
                    }`}
                  >
                    {ref.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
