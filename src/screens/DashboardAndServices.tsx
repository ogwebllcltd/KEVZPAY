import React, { useState } from 'react';
import {
  ArrowDownLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronRight,
  Crown,
  Droplets,
  Eye,
  EyeOff,
  Gift,
  GraduationCap,
  Landmark,
  LayoutGrid,
  Plus,
  Receipt,
  Share2,
  Shield,
  Smartphone,
  Tv,
  Users,
  Wallet,
  Wifi,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatNaira, formatNairaWhole } from '../components/KevzpayLogo';
import { PLAN_DEFINITIONS, REWARDS_HERO_URL } from '../data/mockData';
import { ScreenId } from '../types/kevzpay';

export const HomeDashboardScreen: React.FC = () => {
  const {
    user,
    walletBalance,
    totalEarnings,
    totalCompletedTasks,
    pendingRewards,
    tasksCompletedToday,
    transactions,
    vouchers,
    navigate,
  } = useApp();

  const [hideBalance, setHideBalance] = useState(false);
  const currentPlan = PLAN_DEFINITIONS.find((p) => p.id === user.plan)!;
  const activeVouchersCount = vouchers.filter((v) => v.status === 'active').length;

  const quickServices: {
    label: string;
    icon: React.ReactNode;
    tint: string;
    action: () => void;
  }[] = [
    {
      label: 'Airtime',
      icon: <Smartphone className="w-5 h-5 text-blue-600" />,
      tint: 'bg-blue-50',
      action: () => navigate('airtime'),
    },
    {
      label: 'Mobile Data',
      icon: <Wifi className="w-5 h-5 text-emerald-600" />,
      tint: 'bg-emerald-50',
      action: () => navigate('data'),
    },
    {
      label: 'Electricity',
      icon: <Zap className="w-5 h-5 text-amber-500" />,
      tint: 'bg-amber-50',
      action: () => navigate('bills', { billCategory: 'Electricity' }),
    },
    {
      label: 'TV Sub',
      icon: <Tv className="w-5 h-5 text-sky-600" />,
      tint: 'bg-sky-50',
      action: () => navigate('bills', { billCategory: 'TV Subscriptions' }),
    },
    {
      label: 'Internet',
      icon: <Wifi className="w-5 h-5 text-violet-600" />,
      tint: 'bg-violet-50',
      action: () => navigate('bills', { billCategory: 'Internet' }),
    },
    {
      label: 'Education',
      icon: <GraduationCap className="w-5 h-5 text-emerald-700" />,
      tint: 'bg-emerald-50',
      action: () => navigate('bills', { billCategory: 'Education' }),
    },
    {
      label: 'Gift Cards',
      icon: <Gift className="w-5 h-5 text-pink-600" />,
      tint: 'bg-pink-50',
      action: () => navigate('bills', { billCategory: 'Gift Cards' }),
    },
    {
      label: 'Bill Payments',
      icon: <Receipt className="w-5 h-5 text-red-600" />,
      tint: 'bg-red-50',
      action: () => navigate('bills', { billCategory: 'Water Bill' }),
    },
    {
      label: 'More Services',
      icon: <LayoutGrid className="w-5 h-5 text-[#6D28D9]" />,
      tint: 'bg-[#F5F3FF]',
      action: () => navigate('more-services'),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Greeting + Wallet Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 bg-gradient-to-br from-[#6D28D9] via-[#5B21B6] to-[#4C1D95] rounded-3xl p-6 sm:p-7 text-white flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={user.avatarUrl}
                alt={user.fullName}
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-full object-cover border-2 border-white/30 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-base sm:text-lg font-bold truncate">
                  Hello, {user.fullName.split(' ')[0]}
                </p>
                <p className="text-xs text-[#DDD6FE] truncate">
                  @{user.username} · Welcome to Kevzpay
                </p>
              </div>
            </div>

            <button
              onClick={() => setHideBalance(!hideBalance)}
              className="min-h-[40px] min-w-[40px] rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors shrink-0"
              aria-label={hideBalance ? 'Show wallet balance' : 'Hide wallet balance'}
            >
              {hideBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
          </div>

          <div className="my-6">
            <p className="text-xs font-medium text-[#DDD6FE]">Available Wallet Balance</p>
            <div className="text-3xl sm:text-4xl font-bold tracking-tight tabular-nums mt-1">
              {hideBalance ? '₦ ••••••' : formatNaira(walletBalance)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigate('add-money')}
              className="py-3 px-4 rounded-xl bg-white text-[#5B21B6] font-bold text-sm hover:bg-[#F5F3FF] transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Plus className="w-4 h-4" />
              Add Money
            </button>
            <button
              onClick={() => navigate('withdraw')}
              className="py-3 px-4 rounded-xl bg-white/15 border border-white/25 text-white font-bold text-sm hover:bg-white/25 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Landmark className="w-4 h-4" />
              Withdraw
            </button>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 flex flex-col justify-between">
            <p className="text-xs font-medium text-slate-500">Total Earnings</p>
            <p className="text-xl sm:text-2xl font-bold text-[#111827] tabular-nums mt-2">
              {formatNaira(totalEarnings)}
            </p>
            <button
              onClick={() => navigate('transactions')}
              className="text-xs font-semibold text-[#6D28D9] hover:underline mt-3 text-left"
            >
              View earnings ledger
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 flex flex-col justify-between">
            <p className="text-xs font-medium text-slate-500">Completed Tasks</p>
            <p className="text-xl sm:text-2xl font-bold text-[#111827] tabular-nums mt-2">
              {totalCompletedTasks}
            </p>
            <p className="text-xs text-slate-500 tabular-nums mt-3">
              {tasksCompletedToday} / {currentPlan.dailyTaskLimit} today
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 flex flex-col justify-between">
            <p className="text-xs font-medium text-slate-500">Pending Rewards</p>
            <p className="text-xl sm:text-2xl font-bold text-amber-600 tabular-nums mt-2">
              {formatNaira(pendingRewards)}
            </p>
            <button
              onClick={() => navigate('tasks-websites')}
              className="text-xs font-semibold text-[#6D28D9] hover:underline mt-3 text-left"
            >
              Awaiting approval
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 flex flex-col justify-between">
            <p className="text-xs font-medium text-slate-500">Active Vouchers</p>
            <p className="text-xl sm:text-2xl font-bold text-[#6D28D9] tabular-nums mt-2">
              {activeVouchersCount}
            </p>
            <button
              onClick={() => navigate('vouchers')}
              className="text-xs font-semibold text-[#6D28D9] hover:underline mt-3 text-left"
            >
              Open voucher wallet
            </button>
          </div>
        </div>
      </div>

      {/* Quick-Access Service Cards */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-[#111827]">Quick Services</h2>
          <button
            onClick={() => navigate('more-services')}
            className="text-xs font-semibold text-[#6D28D9] hover:underline flex items-center gap-1"
          >
            See all services
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-3">
          {quickServices.map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className="p-3 rounded-2xl border border-slate-100 hover:border-[#DDD6FE] hover:bg-[#F5F3FF]/60 transition-all flex flex-col items-center text-center gap-2 min-h-[84px]"
            >
              <div className={`w-10 h-10 rounded-xl ${item.tint} flex items-center justify-center shrink-0`}>
                {item.icon}
              </div>
              <span className="text-xs font-semibold text-slate-700 leading-tight">{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Upgrade Plan & Promotions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-gradient-to-r from-[#6D28D9] to-[#7C3AED] rounded-2xl p-6 text-white flex items-center justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#DDD6FE]">
              Current: {currentPlan.name} · {currentPlan.dailyTaskLimit} tasks/day
            </p>
            <h2 className="text-lg sm:text-xl font-bold text-balance">
              Upgrade Your Plan & Earn Bigger Weekly Vouchers
            </h2>
            <p className="text-xs sm:text-sm text-[#EDE9FE]">
              Unlock up to 50 daily tasks and a ₦15,000 weekly store voucher on Premium.
            </p>
            <button
              onClick={() => navigate('plans')}
              className="mt-2 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#5B21B6] font-bold text-xs hover:bg-[#F5F3FF] transition-colors"
            >
              <Crown className="w-4 h-4" />
              Upgrade Your Plan
            </button>
          </div>
          <div className="hidden sm:block w-28 h-28 rounded-2xl overflow-hidden border border-white/20 shrink-0">
            <img
              src={REWARDS_HERO_URL}
              alt="Upgrade rewards"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/90 p-6 flex flex-col justify-between space-y-4">
          <div>
            <h2 className="text-base font-bold text-[#111827]">Available Promotions</h2>
            <p className="text-xs text-slate-500 mt-0.5">Active reward boosts on your account</p>
          </div>

          <div className="divide-y divide-slate-100">
            <button
              onClick={() => navigate('tasks-whatsapp')}
              className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 rounded-lg px-2 transition-colors"
            >
              <div>
                <p className="text-sm font-semibold text-[#111827]">WhatsApp Status 24h Bonus</p>
                <p className="text-xs text-slate-500">Open to all plans · +₦400 to +₦600 per post</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#6D28D9] shrink-0" />
            </button>
            <button
              onClick={() => navigate('referrals')}
              className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 rounded-lg px-2 transition-colors"
            >
              <div>
                <p className="text-sm font-semibold text-[#111827]">Invite Friends & Earn Extra Vouchers</p>
                <p className="text-xs text-slate-500">₦500 cash + ₦500 voucher bonus per verified friend</p>
              </div>
              <ArrowRight className="w-4 h-4 text-[#6D28D9] shrink-0" />
            </button>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <section className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-[#111827]">Recent Transactions</h2>
          <button
            onClick={() => navigate('transactions')}
            className="text-xs font-semibold text-[#6D28D9] hover:underline flex items-center gap-1"
          >
            View all
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {transactions.slice(0, 5).map((txn) => (
            <div key={txn.id} className="py-3.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    txn.direction === 'credit'
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'bg-violet-50 text-[#6D28D9]'
                  }`}
                >
                  {txn.direction === 'credit' ? (
                    <ArrowDownLeft className="w-4 h-4" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#111827] truncate">{txn.title}</p>
                  <p className="text-xs text-slate-500 truncate">
                    {txn.date} · {txn.reference}
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0">
                <p
                  className={`text-sm font-bold tabular-nums ${
                    txn.direction === 'credit' ? 'text-emerald-600' : 'text-[#111827]'
                  }`}
                >
                  {txn.direction === 'credit' ? '+' : '-'}
                  {formatNairaWhole(txn.amount)}
                </p>
                <p className="text-xs text-slate-500">{txn.status}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export const WalletDashboardScreen: React.FC = () => {
  const {
    walletBalance,
    totalEarnings,
    pendingWithdrawals,
    bankAccounts,
    transactions,
    navigate,
  } = useApp();

  const defaultBank = bankAccounts.find((b) => b.isDefault) || bankAccounts[0];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-gradient-to-br from-[#6D28D9] to-[#4C1D95] rounded-3xl p-6 sm:p-7 text-white flex flex-col justify-between space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-[#DDD6FE] font-medium">Available Wallet Balance</p>
              <p className="text-3xl sm:text-4xl font-bold tabular-nums mt-1">
                {formatNaira(walletBalance)}
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center">
              <Wallet className="w-6 h-6" />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
            <button
              onClick={() => navigate('add-money')}
              className="py-3 px-4 rounded-xl bg-white text-[#5B21B6] font-bold text-sm hover:bg-[#F5F3FF] transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Money
            </button>
            <button
              onClick={() => navigate('withdraw')}
              className="py-3 px-4 rounded-xl bg-white/15 border border-white/25 text-white font-bold text-sm hover:bg-white/25 transition-colors flex items-center justify-center gap-2"
            >
              <Landmark className="w-4 h-4" />
              Withdraw
            </button>
            <button
              onClick={() => navigate('bank-accounts')}
              className="col-span-2 sm:col-span-1 py-3 px-4 rounded-xl bg-white/10 border border-white/20 text-white font-semibold text-sm hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
            >
              <Building2 className="w-4 h-4" />
              Banks
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div>
              <p className="text-xs text-slate-500">Lifetime Earnings</p>
              <p className="text-2xl font-bold text-[#111827] tabular-nums mt-0.5">
                {formatNaira(totalEarnings)}
              </p>
            </div>
            <div className="border-t border-slate-100 pt-3">
              <p className="text-xs text-slate-500">Pending Withdrawals</p>
              <p className="text-xl font-bold text-[#111827] tabular-nums mt-0.5">
                {formatNaira(pendingWithdrawals)}
              </p>
            </div>
            <div className="border-t border-slate-100 pt-3">
              <p className="text-xs text-slate-500">Primary Payout Account</p>
              {defaultBank ? (
                <p className="text-sm font-semibold text-[#111827] mt-0.5">
                  {defaultBank.bankName} · <span className="font-mono">{defaultBank.accountNumber}</span>
                </p>
              ) : (
                <p className="text-sm text-amber-600 font-medium mt-0.5">No bank linked yet</p>
              )}
            </div>
          </div>

          <button
            onClick={() => navigate('bank-accounts')}
            className="text-xs font-semibold text-[#6D28D9] hover:underline text-left"
          >
            Manage bank accounts →
          </button>
        </div>
      </div>

      <section className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-[#111827]">Wallet Activity</h2>
          <button
            onClick={() => navigate('transactions')}
            className="text-xs font-semibold text-[#6D28D9] hover:underline"
          >
            Full Transaction History
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {transactions.slice(0, 6).map((txn) => (
            <div key={txn.id} className="py-3 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#111827] truncate">{txn.title}</p>
                <p className="text-xs text-slate-500 truncate">
                  {txn.description} · {txn.date}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p
                  className={`text-sm font-bold tabular-nums ${
                    txn.direction === 'credit' ? 'text-emerald-600' : 'text-[#111827]'
                  }`}
                >
                  {txn.direction === 'credit' ? '+' : '-'}
                  {formatNairaWhole(txn.amount)}
                </p>
                <p className="text-xs text-slate-400 font-mono">{txn.reference}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export const AddMoneyScreen: React.FC = () => {
  const { walletBalance, addMoney, navigate } = useApp();
  const [amount, setAmount] = useState('5000');
  const [method, setMethod] = useState('Bank Transfer');
  const [result, setResult] = useState<{ ok: boolean; message: string; reference?: string } | null>(null);

  const presets = [1000, 5000, 10000, 25000, 50000];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = addMoney(Number(amount), method);
    setResult(res);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-lg font-bold text-[#111827]">Fund Your Kevzpay Wallet</h2>
            <p className="text-xs text-slate-500">Instant deposit for airtime, data, bills, or plan upgrades</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-500">Current Balance</p>
            <p className="text-base font-bold text-[#6D28D9] tabular-nums">{formatNaira(walletBalance)}</p>
          </div>
        </div>

        {result && (
          <div
            className={`p-4 rounded-xl border text-sm flex items-start gap-3 ${
              result.ok
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">{result.message}</p>
              {result.reference && (
                <p className="text-xs font-mono mt-1">Reference: {result.reference}</p>
              )}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">Funding Method</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {['Bank Transfer', 'Debit Card', 'USSD Code'].map((m) => (
                <button
                  type="button"
                  key={m}
                  onClick={() => setMethod(m)}
                  className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-colors ${
                    method === m
                      ? 'bg-[#F5F3FF] border-[#6D28D9] text-[#5B21B6]'
                      : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {method === 'Bank Transfer' && (
            <div className="p-4 rounded-xl bg-[#F6F5FB] border border-slate-200 text-xs space-y-1">
              <p className="font-semibold text-[#111827]">Dedicated Virtual Account</p>
              <p className="text-slate-600">
                Wema Bank · Account No: <span className="font-mono font-bold text-[#111827]">7820419283</span> · Kevzpay / Gabriel Enoch
              </p>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Amount (₦)</label>
            <input
              type="number"
              min={100}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 font-mono text-lg font-bold focus:outline-none focus:border-[#6D28D9]"
            />
            <div className="flex flex-wrap gap-2 mt-3">
              {presets.map((val) => (
                <button
                  type="button"
                  key={val}
                  onClick={() => setAmount(String(val))}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                    Number(amount) === val
                      ? 'bg-[#6D28D9] text-white'
                      : 'bg-[#F5F3FF] text-[#5B21B6] hover:bg-[#EDE9FE]'
                  }`}
                >
                  {formatNairaWhole(val)}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="flex-1 py-3.5 px-5 rounded-xl bg-[#6D28D9] text-white font-bold text-sm hover:bg-[#5B21B6] transition-colors"
            >
              Add {formatNairaWhole(Number(amount) || 0)} Now
            </button>
            <button
              type="button"
              onClick={() => navigate('wallet')}
              className="py-3.5 px-5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50"
            >
              Back to Wallet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export const AirtimeScreen: React.FC = () => {
  const { user, walletBalance, purchaseAirtime } = useApp();
  const [network, setNetwork] = useState('MTN');
  const [phone, setPhone] = useState('08034192840');
  const [amount, setAmount] = useState('500');
  const [result, setResult] = useState<{ ok: boolean; message: string; reference?: string } | null>(null);

  const networks = [
    { name: 'MTN', color: 'bg-amber-400 text-slate-900' },
    { name: 'Airtel', color: 'bg-red-600 text-white' },
    { name: 'Glo', color: 'bg-emerald-600 text-white' },
    { name: '9mobile', color: 'bg-lime-700 text-white' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(purchaseAirtime(network, phone, Number(amount)));
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-[#111827]">Buy Airtime</h2>
          <p className="text-xs text-slate-500">Instant top-up with 2% automatic cashback</p>
        </div>
        <p className="text-sm font-bold text-[#6D28D9] tabular-nums">
          Balance: {formatNaira(walletBalance)}
        </p>
      </div>

      {result && (
        <div
          className={`p-4 rounded-xl border text-sm ${
            result.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          <p className="font-semibold">{result.message}</p>
          {result.reference && <p className="text-xs font-mono mt-1">Ref: {result.reference}</p>}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-2">Select Network</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {networks.map((net) => (
              <button
                type="button"
                key={net.name}
                onClick={() => setNetwork(net.name)}
                className={`p-3 rounded-xl border flex items-center gap-2.5 transition-all ${
                  network === net.name
                    ? 'border-[#6D28D9] bg-[#F5F3FF]'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className={`w-7 h-7 rounded-lg text-[10px] font-bold flex items-center justify-center ${net.color}`}>
                  {net.name.slice(0, 3).toUpperCase()}
                </span>
                <span className="text-sm font-semibold text-[#111827]">{net.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-slate-700">Phone Number</label>
            <button
              type="button"
              onClick={() => setPhone(user.phone.replace('+234 ', '0').replace(/\s+/g, ''))}
              className="text-xs font-semibold text-[#6D28D9] hover:underline"
            >
              Use my number
            </button>
          </div>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0803 419 2840"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 font-mono text-sm focus:outline-none focus:border-[#6D28D9]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Amount (₦)</label>
          <input
            type="number"
            min={50}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 font-mono text-lg font-bold focus:outline-none focus:border-[#6D28D9]"
          />
          <div className="flex flex-wrap gap-2 mt-3">
            {[100, 200, 500, 1000, 2000, 5000].map((val) => (
              <button
                type="button"
                key={val}
                onClick={() => setAmount(String(val))}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold tabular-nums ${
                  Number(amount) === val
                    ? 'bg-[#6D28D9] text-white'
                    : 'bg-[#F5F3FF] text-[#5B21B6] hover:bg-[#EDE9FE]'
                }`}
              >
                {formatNairaWhole(val)}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-[#6D28D9] text-white font-bold text-sm hover:bg-[#5B21B6] transition-colors"
        >
          Pay {formatNairaWhole(Number(amount) || 0)} for {network} Airtime
        </button>
      </form>
    </div>
  );
};

export const DataScreen: React.FC = () => {
  const { walletBalance, purchaseData } = useApp();
  const [network, setNetwork] = useState('MTN');
  const [phone, setPhone] = useState('08034192840');
  const [selectedBundleIdx, setSelectedBundleIdx] = useState(1);
  const [result, setResult] = useState<{ ok: boolean; message: string; reference?: string } | null>(null);

  const bundles = [
    { label: '1GB Daily Plan', validity: '1 Day', price: 350 },
    { label: '2.5GB 2-Day Plan', validity: '2 Days', price: 600 },
    { label: '6GB Weekly Bundle', validity: '7 Days', price: 1800 },
    { label: '10GB Monthly Data', validity: '30 Days', price: 3200 },
    { label: '20GB Monthly Data', validity: '30 Days', price: 5500 },
    { label: '40GB Mega Monthly', validity: '30 Days', price: 10000 },
  ];

  const chosen = bundles[selectedBundleIdx];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(purchaseData(network, phone, chosen.label, chosen.price));
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-[#111827]">Buy Mobile Data</h2>
          <p className="text-xs text-slate-500">Affordable SME & direct data bundles</p>
        </div>
        <p className="text-sm font-bold text-[#6D28D9] tabular-nums">
          Balance: {formatNaira(walletBalance)}
        </p>
      </div>

      {result && (
        <div
          className={`p-4 rounded-xl border text-sm ${
            result.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          <p className="font-semibold">{result.message}</p>
          {result.reference && <p className="text-xs font-mono mt-1">Ref: {result.reference}</p>}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-2">Network</label>
          <div className="grid grid-cols-4 gap-2">
            {['MTN', 'Airtel', 'Glo', '9mobile'].map((net) => (
              <button
                type="button"
                key={net}
                onClick={() => setNetwork(net)}
                className={`py-2.5 rounded-xl border text-sm font-semibold ${
                  network === net
                    ? 'border-[#6D28D9] bg-[#F5F3FF] text-[#5B21B6]'
                    : 'border-slate-200 text-slate-600'
                }`}
              >
                {net}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 font-mono text-sm focus:outline-none focus:border-[#6D28D9]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-2">Select Data Plan</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {bundles.map((b, idx) => (
              <button
                type="button"
                key={b.label}
                onClick={() => setSelectedBundleIdx(idx)}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  selectedBundleIdx === idx
                    ? 'border-[#6D28D9] bg-[#F5F3FF]'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <p className="text-sm font-bold text-[#111827]">{b.label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{b.validity}</p>
                <p className="text-sm font-bold text-[#6D28D9] tabular-nums mt-2">
                  {formatNairaWhole(b.price)}
                </p>
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-[#6D28D9] text-white font-bold text-sm hover:bg-[#5B21B6] transition-colors"
        >
          Buy {chosen.label} ({formatNairaWhole(chosen.price)})
        </button>
      </form>
    </div>
  );
};

export const BillsScreen: React.FC = () => {
  const { billCategory, setBillCategory, walletBalance, payBill } = useApp();
  const [provider, setProvider] = useState('IKEDC Prepaid');
  const [accountRef, setAccountRef] = useState('45012938410');
  const [amount, setAmount] = useState('5000');
  const [verifiedName, setVerifiedName] = useState<string | null>(null);
  const [result, setResult] = useState<{ ok: boolean; message: string; reference?: string } | null>(null);

  const categories: Record<string, { providers: string[]; refLabel: string }> = {
    Electricity: {
      providers: ['IKEDC Prepaid', 'EKEDC Prepaid', 'AEDC Abuja', 'IBEDC Ibadan'],
      refLabel: 'Meter Number',
    },
    'TV Subscriptions': {
      providers: ['DStv Compact', 'GOtv Max', 'Startimes Nova'],
      refLabel: 'Smartcard / IUC Number',
    },
    Internet: {
      providers: ['Spectranet 4G', 'Smile Unlimited', 'Starlink Router'],
      refLabel: 'Account ID',
    },
    Education: {
      providers: ['WAEC Result Checker Pin', 'JAMB e-PIN', 'NECO Token'],
      refLabel: 'Candidate Phone / Profile Code',
    },
    'Gift Cards': {
      providers: ['Amazon Gift Card', 'Apple App Store Card', 'Steam Wallet'],
      refLabel: 'Recipient Email',
    },
    'Water Bill': {
      providers: ['Lagos Water Corp', 'Abuja Water Board'],
      refLabel: 'Customer Account Number',
    },
  };

  const activeConfig = categories[billCategory] || categories.Electricity;

  const handleCategoryChange = (cat: string) => {
    setBillCategory(cat);
    setProvider(categories[cat].providers[0]);
    setVerifiedName(null);
    setResult(null);
  };

  const handleVerify = () => {
    if (!accountRef.trim()) return;
    setVerifiedName('GABRIEL ENOCH · VERIFIED CUSTOMER');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(payBill(billCategory, provider, accountRef, Number(amount)));
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <div>
          <h2 className="text-lg font-bold text-[#111827]">Pay Utility Bills & Pins</h2>
          <p className="text-xs text-slate-500">Electricity, TV, Internet, Education, Water & Gift Cards</p>
        </div>
        <p className="text-sm font-bold text-[#6D28D9] tabular-nums">
          Balance: {formatNaira(walletBalance)}
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {Object.keys(categories).map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
              billCategory === cat
                ? 'bg-[#6D28D9] text-white'
                : 'bg-[#F6F5FB] text-slate-600 hover:bg-[#EDE9FE] hover:text-[#5B21B6]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {result && (
        <div
          className={`p-4 rounded-xl border text-sm ${
            result.ok
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          <p className="font-semibold">{result.message}</p>
          {result.reference && <p className="text-xs font-mono mt-1">Ref: {result.reference}</p>}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Provider / Package</label>
          <select
            value={provider}
            onChange={(e) => setProvider(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#6D28D9]"
          >
            {activeConfig.providers.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
            {activeConfig.refLabel}
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={accountRef}
              onChange={(e) => {
                setAccountRef(e.target.value);
                setVerifiedName(null);
              }}
              className="flex-1 px-4 py-3 rounded-xl border border-slate-200 font-mono text-sm focus:outline-none focus:border-[#6D28D9]"
            />
            <button
              type="button"
              onClick={handleVerify}
              className="px-4 py-3 rounded-xl bg-[#F5F3FF] text-[#5B21B6] text-xs font-bold hover:bg-[#EDE9FE] whitespace-nowrap"
            >
              Verify ID
            </button>
          </div>
          {verifiedName && (
            <p className="text-xs font-semibold text-emerald-600 mt-1.5 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {verifiedName}
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Amount (₦)</label>
          <input
            type="number"
            min={100}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 font-mono text-lg font-bold focus:outline-none focus:border-[#6D28D9]"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-[#6D28D9] text-white font-bold text-sm hover:bg-[#5B21B6] transition-colors"
        >
          Pay {formatNairaWhole(Number(amount) || 0)} Now
        </button>
      </form>
    </div>
  );
};

export const MoreServicesScreen: React.FC = () => {
  const { navigate } = useApp();

  const paymentServices: { label: string; desc: string; icon: React.ReactNode; screen: ScreenId; cat?: string }[] = [
    { label: 'Airtime Top-Up', desc: 'MTN, Airtel, Glo, 9mobile', icon: <Smartphone className="w-5 h-5 text-blue-600" />, screen: 'airtime' },
    { label: 'Mobile Data', desc: 'Daily, weekly & monthly bundles', icon: <Wifi className="w-5 h-5 text-emerald-600" />, screen: 'data' },
    { label: 'Electricity Bills', desc: 'IKEDC, EKEDC, AEDC, IBEDC', icon: <Zap className="w-5 h-5 text-amber-500" />, screen: 'bills', cat: 'Electricity' },
    { label: 'TV (DStv / GOtv)', desc: 'Instant cable TV renewal', icon: <Tv className="w-5 h-5 text-sky-600" />, screen: 'bills', cat: 'TV Subscriptions' },
    { label: 'Internet Sub', desc: 'Spectranet, Smile, Starlink', icon: <Wifi className="w-5 h-5 text-violet-600" />, screen: 'bills', cat: 'Internet' },
    { label: 'Water Bill', desc: 'Municipal water utilities', icon: <Droplets className="w-5 h-5 text-cyan-600" />, screen: 'bills', cat: 'Water Bill' },
    { label: 'Exam Pins', desc: 'WAEC, JAMB & NECO pins', icon: <GraduationCap className="w-5 h-5 text-emerald-700" />, screen: 'bills', cat: 'Education' },
    { label: 'Gift Cards', desc: 'Amazon, Apple & gaming cards', icon: <Gift className="w-5 h-5 text-pink-600" />, screen: 'bills', cat: 'Gift Cards' },
    { label: 'Vouchers', desc: 'Redeem weekend & weekly vouchers', icon: <Gift className="w-5 h-5 text-[#6D28D9]" />, screen: 'vouchers' },
    { label: 'Approved Stores', desc: 'Shop with active vouchers', icon: <Building2 className="w-5 h-5 text-indigo-600" />, screen: 'stores' },
    { label: 'Refer & Earn', desc: 'Invite friends & earn bonuses', icon: <Users className="w-5 h-5 text-amber-600" />, screen: 'referrals' },
    { label: 'Account Security', desc: 'OTP, 2FA & support', icon: <Shield className="w-5 h-5 text-slate-600" />, screen: 'settings' },
  ];

  const earningCategories: { title: string; subtitle: string; screen: ScreenId; rewardRange: string }[] = [
    {
      title: 'Social Media Tasks',
      subtitle: 'YouTube, Facebook, TikTok, Instagram, X (Twitter), Telegram & WhatsApp channels',
      screen: 'tasks-social',
      rewardRange: '₦200 – ₦350 / task',
    },
    {
      title: 'App Promotion Tasks',
      subtitle: 'Google Play Store & Apple App Store downloads, registration & app testing',
      screen: 'tasks-apps',
      rewardRange: '₦500 – ₦1,200 / task',
    },
    {
      title: 'Website Promotion Tasks',
      subtitle: 'Partner website signups, promotional visits, newsletters & paid surveys',
      screen: 'tasks-websites',
      rewardRange: '₦250 – ₦850 / task',
    },
    {
      title: 'WhatsApp Status Tasks (All Plans)',
      subtitle: 'Post promotional content on WhatsApp Status for 24hrs & submit proof',
      screen: 'tasks-whatsapp',
      rewardRange: '₦400 – ₦600 / post',
    },
  ];

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="text-base font-bold text-[#111827] mb-1">All Digital Payment Services</h2>
        <p className="text-xs text-slate-500 mb-5">Fast top-ups, utility bill payments, vouchers, and shopping</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {paymentServices.map((s) => (
            <button
              key={s.label}
              onClick={() => navigate(s.screen, s.cat ? { billCategory: s.cat } : undefined)}
              className="p-4 rounded-2xl border border-slate-200/80 hover:border-[#7C3AED] hover:bg-[#F5F3FF]/50 transition-all text-left flex flex-col gap-2.5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#F6F5FB] flex items-center justify-center">
                {s.icon}
              </div>
              <div>
                <p className="text-sm font-bold text-[#111827]">{s.label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{s.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-[#111827]">Earning Task Categories</h2>
            <p className="text-xs text-slate-500">Complete verified tasks to grow your withdrawable wallet</p>
          </div>
          <button
            onClick={() => navigate('plans')}
            className="text-xs font-semibold text-[#6D28D9] hover:underline"
          >
            Increase daily limits
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {earningCategories.map((cat) => (
            <button
              key={cat.title}
              onClick={() => navigate(cat.screen)}
              className="p-5 rounded-2xl border border-slate-200 hover:border-[#7C3AED] hover:bg-[#F5F3FF]/40 transition-all text-left flex items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#111827]">{cat.title}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{cat.subtitle}</p>
                <p className="text-xs font-bold text-[#6D28D9] pt-1">{cat.rewardRange}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
            </button>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-600">
            Other Opportunities: Daily Check-In · Referral Rewards · Seasonal Challenges · App & Website Reviews
          </div>
          <button
            onClick={() => navigate('referrals')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6D28D9] hover:underline"
          >
            <Share2 className="w-3.5 h-3.5" />
            Open Refer & Earn
          </button>
        </div>
      </section>
    </div>
  );
};
