import React, { useState } from 'react';
import {
  Bell,
  Building2,
  Camera,
  CheckCircle2,
  ChevronRight,
  Crown,
  Info,
  Landmark,
  LogOut,
  Pencil,
  Receipt,
  Search,
  Settings,
  Share2,
  Shield,
  Trash2,
  UserCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatNaira, formatNairaWhole } from '../components/KevzpayLogo';
import { TransactionType } from '../types/kevzpay';

export const WithdrawScreen: React.FC = () => {
  const { walletBalance, bankAccounts, withdrawFunds, transactions, navigate } = useApp();
  const defaultBank = bankAccounts.find((b) => b.isDefault) || bankAccounts[0];
  const [selectedBankId, setSelectedBankId] = useState(defaultBank?.id || '');
  const [amount, setAmount] = useState('5000');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [result, setResult] = useState<{ ok: boolean; message: string; reference?: string } | null>(null);

  const selectedBank = bankAccounts.find((b) => b.id === selectedBankId);
  const presets = [1000, 5000, 10000, 50000];
  const recentWithdrawals = transactions.filter((t) => t.type === 'withdrawal').slice(0, 4);

  const handleOpenConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);
    const num = Number(amount);
    if (!selectedBank) {
      setResult({ ok: false, message: 'Please add and select a verified bank account.' });
      return;
    }
    if (isNaN(num) || num < 1000 || num > 1000000) {
      setResult({ ok: false, message: 'Withdrawal must be between ₦1,000 and ₦1,000,000.' });
      return;
    }
    if (num > walletBalance) {
      setResult({ ok: false, message: 'Insufficient withdrawable balance.' });
      return;
    }
    setConfirmOpen(true);
  };

  const handleConfirmWithdraw = () => {
    const res = withdrawFunds(selectedBankId, Number(amount));
    setResult(res);
    setConfirmOpen(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Purple Balance Card */}
      <div className="bg-gradient-to-r from-[#6D28D9] to-[#5B21B6] rounded-3xl p-6 text-white flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <Landmark className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-[#DDD6FE]">Withdrawable Balance</p>
            <p className="text-2xl sm:text-3xl font-bold tabular-nums mt-0.5">
              {formatNaira(walletBalance)}
            </p>
          </div>
        </div>
        <button
          onClick={() => navigate('bank-accounts')}
          className="px-4 py-2.5 rounded-xl bg-white/15 border border-white/25 text-xs font-bold hover:bg-white/25 transition-colors whitespace-nowrap"
        >
          Manage Banks
        </button>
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
          {result.reference && <p className="text-xs font-mono mt-1">Reference: {result.reference}</p>}
        </div>
      )}

      <form onSubmit={handleOpenConfirm} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-slate-700">Withdraw Method (Bank Account)</label>
            <button
              type="button"
              onClick={() => navigate('bank-accounts')}
              className="text-xs font-semibold text-[#6D28D9] hover:underline"
            >
              + Add Bank Account
            </button>
          </div>
          <select
            value={selectedBankId}
            onChange={(e) => setSelectedBankId(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#6D28D9]"
          >
            {bankAccounts.length === 0 ? (
              <option value="">No bank account added</option>
            ) : (
              bankAccounts.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.bankName} — {b.accountNumber} ({b.accountHolderName})
                </option>
              ))
            )}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Amount (₦)</label>
          <input
            type="number"
            min={1000}
            max={1000000}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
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

        <div className="p-4 rounded-xl bg-[#F6F5FB] border border-slate-200 text-xs text-slate-700 space-y-1.5">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-[#6D28D9] shrink-0" />
            <span>
              Minimum Withdrawal: <strong className="tabular-nums">₦1,000</strong>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-[#6D28D9] shrink-0" />
            <span>
              Maximum Withdrawal: <strong className="tabular-nums">₦1,000,000</strong>
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-[#6D28D9] text-white font-bold text-sm hover:bg-[#5B21B6] transition-colors"
        >
          Withdraw Now
        </button>
      </form>

      {/* Withdrawal Status Tracking */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6">
        <h3 className="text-base font-bold text-[#111827] mb-3">Withdrawal Status Tracking</h3>
        {recentWithdrawals.length === 0 ? (
          <p className="text-sm text-slate-500">No withdrawals yet.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentWithdrawals.map((w) => (
              <div key={w.id} className="py-3 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-bold text-[#111827]">{w.title}</p>
                  <p className="text-xs text-slate-500">
                    {w.description} · {w.date}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[#111827] tabular-nums">
                    {formatNairaWhole(w.amount)}
                  </p>
                  <p className="text-xs font-semibold text-emerald-600">{w.status}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Confirmation Modal */}
      {confirmOpen && selectedBank && (
        <div className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-2xl border border-slate-200 p-6 space-y-5 shadow-xl">
            <h3 className="text-lg font-bold text-[#111827]">Confirm Withdrawal</h3>
            <div className="p-4 rounded-xl bg-[#F6F5FB] space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Amount</span>
                <span className="font-bold text-[#6D28D9] tabular-nums">
                  {formatNaira(Number(amount))}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Bank</span>
                <span className="font-semibold text-[#111827]">{selectedBank.bankName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Account Number</span>
                <span className="font-mono font-semibold text-[#111827]">{selectedBank.accountNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Account Holder</span>
                <span className="font-semibold text-[#111827]">{selectedBank.accountHolderName}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmOpen(false)}
                className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmWithdraw}
                className="flex-1 py-3 rounded-xl bg-[#6D28D9] text-white font-bold text-sm hover:bg-[#5B21B6]"
              >
                Confirm Payout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const BankAccountsScreen: React.FC = () => {
  const { bankAccounts, user, addBankAccount, setDefaultBank, removeBankAccount } = useApp();
  const [bankName, setBankName] = useState('Access Bank');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountHolderName, setAccountHolderName] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const nigerianBanks = [
    'Guaranty Trust Bank (GTBank)',
    'Access Bank',
    'Zenith Bank',
    'United Bank for Africa (UBA)',
    'First Bank of Nigeria',
    'OPay Digital Services',
    'Kuda Microfinance Bank',
    'PalmPay',
  ];

  const handleVerifyAccount = () => {
    const clean = accountNumber.replace(/\D/g, '');
    if (clean.length !== 10) {
      setFeedback({ ok: false, message: 'Enter a valid 10-digit NUBAN account number to verify.' });
      return;
    }
    setAccountHolderName(user.fullName.toUpperCase());
    setFeedback({ ok: true, message: `Account verified: ${user.fullName.toUpperCase()}` });
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const res = addBankAccount(bankName, accountNumber, accountHolderName);
    setFeedback(res);
    if (res.ok) {
      setAccountNumber('');
      setAccountHolderName('');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#111827]">Saved Bank Accounts</h2>
        {bankAccounts.length === 0 ? (
          <p className="text-sm text-slate-500">No linked bank accounts. Add one below.</p>
        ) : (
          <div className="space-y-3">
            {bankAccounts.map((bank) => (
              <div
                key={bank.id}
                className="p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#F5F3FF] text-[#6D28D9] flex items-center justify-center shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#111827]">
                      {bank.bankName} {bank.isDefault && '· Primary'}
                    </p>
                    <p className="text-xs text-slate-500">
                      <span className="font-mono font-semibold text-[#111827]">{bank.accountNumber}</span> ·{' '}
                      {bank.accountHolderName} · Verified
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {!bank.isDefault && (
                    <button
                      onClick={() => setDefaultBank(bank.id)}
                      className="px-3 py-1.5 rounded-lg bg-[#F5F3FF] text-[#5B21B6] text-xs font-semibold hover:bg-[#EDE9FE]"
                    >
                      Set Primary
                    </button>
                  )}
                  <button
                    onClick={() => removeBankAccount(bank.id)}
                    className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                    aria-label="Remove bank account"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <form onSubmit={handleAdd} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h3 className="text-base font-bold text-[#111827]">Add & Verify Bank Account</h3>
        {feedback && (
          <div
            className={`p-3 rounded-xl border text-xs font-semibold ${
              feedback.ok
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {feedback.message}
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Bank Name</label>
          <select
            value={bankName}
            onChange={(e) => setBankName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#6D28D9]"
          >
            {nigerianBanks.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Account Number (10 digits)</label>
          <div className="flex gap-2">
            <input
              type="text"
              maxLength={10}
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value.replace(/\D/g, ''))}
              placeholder="0123456789"
              className="flex-1 px-4 py-3 rounded-xl border border-slate-200 font-mono text-sm focus:outline-none focus:border-[#6D28D9]"
            />
            <button
              type="button"
              onClick={handleVerifyAccount}
              className="px-4 py-3 rounded-xl bg-[#F5F3FF] text-[#5B21B6] font-bold text-xs hover:bg-[#EDE9FE] whitespace-nowrap"
            >
              Verify Name
            </button>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Account Holder&apos;s Name</label>
          <input
            type="text"
            value={accountHolderName}
            onChange={(e) => setAccountHolderName(e.target.value)}
            placeholder="Verified account holder name"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-xl bg-[#6D28D9] text-white font-bold text-sm hover:bg-[#5B21B6] transition-colors"
        >
          Link Bank Account
        </button>
      </form>
    </div>
  );
};

export const ProfileScreen: React.FC = () => {
  const { user, totalEarnings, navigate, logoutUser } = useApp();

  const menuRows = [
    {
      label: 'Edit Profile',
      desc: 'Change username, email, phone & profile picture',
      icon: <Pencil className="w-4 h-4 text-[#6D28D9]" />,
      screen: 'edit-profile' as const,
    },
    {
      label: 'Refer a Friend',
      desc: `Code: ${user.referralCode} · Invite friends and earn more`,
      icon: <Share2 className="w-4 h-4 text-[#6D28D9]" />,
      screen: 'referrals' as const,
    },
    {
      label: 'Withdraw Money',
      desc: 'Withdraw your earnings directly to your bank',
      icon: <Landmark className="w-4 h-4 text-[#6D28D9]" />,
      screen: 'withdraw' as const,
    },
    {
      label: 'Bank Accounts',
      desc: 'Manage verified Nigerian bank accounts',
      icon: <Building2 className="w-4 h-4 text-[#6D28D9]" />,
      screen: 'bank-accounts' as const,
    },
    {
      label: 'My Plan',
      desc: `${user.plan.charAt(0).toUpperCase() + user.plan.slice(1)} Plan`,
      icon: <Crown className="w-4 h-4 text-[#6D28D9]" />,
      screen: 'plans' as const,
      extraAction: 'Upgrade',
    },
    {
      label: 'Transaction History',
      desc: 'View earnings, withdrawals, bills & vouchers',
      icon: <Receipt className="w-4 h-4 text-[#6D28D9]" />,
      screen: 'transactions' as const,
    },
    {
      label: 'Account Settings',
      desc: 'Password, OTP security & notifications',
      icon: <Settings className="w-4 h-4 text-[#6D28D9]" />,
      screen: 'settings' as const,
    },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Header Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={user.avatarUrl}
              alt={user.fullName}
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-full object-cover border-2 border-[#DDD6FE]"
            />
            <button
              onClick={() => navigate('edit-profile')}
              className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[#6D28D9] text-white flex items-center justify-center border-2 border-white"
              aria-label="Change profile picture"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>
          <div>
            <h2 className="text-lg font-bold text-[#111827]">{user.fullName}</h2>
            <p className="text-xs text-slate-500">
              @{user.username} · {user.email}
            </p>
            <p className="text-xs font-semibold text-[#6D28D9] mt-1 tabular-nums">
              Total Earnings: {formatNaira(totalEarnings)}
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('edit-profile')}
          className="px-4 py-2 rounded-xl bg-[#F5F3FF] text-[#5B21B6] text-xs font-bold hover:bg-[#EDE9FE] transition-colors"
        >
          Edit Profile
        </button>
      </div>

      {/* Menu List */}
      <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
        {menuRows.map((row) => (
          <button
            key={row.label}
            onClick={() => navigate(row.screen)}
            className="w-full p-4 sm:px-6 flex items-center justify-between gap-4 hover:bg-[#F6F5FB]/60 transition-colors text-left"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] flex items-center justify-center shrink-0">
                {row.icon}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#111827]">{row.label}</p>
                <p className="text-xs text-slate-500 truncate">{row.desc}</p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {row.extraAction && user.plan !== 'premium' && (
                <span className="px-3 py-1 rounded-lg bg-[#6D28D9] text-white text-xs font-bold">
                  {row.extraAction}
                </span>
              )}
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>
          </button>
        ))}

        <button
          onClick={logoutUser}
          className="w-full p-4 sm:px-6 flex items-center gap-3.5 text-left text-red-600 hover:bg-red-50/70 transition-colors rounded-b-2xl"
        >
          <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center shrink-0">
            <LogOut className="w-4 h-4" />
          </div>
          <span className="text-sm font-bold">Log Out</span>
        </button>
      </div>
    </div>
  );
};

export const EditProfileScreen: React.FC = () => {
  const { user, updateProfile, navigate } = useApp();
  const [fullName, setFullName] = useState(user.fullName);
  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [avatarUrl, setAvatarUrl] = useState(user.avatarUrl);
  const [saved, setSaved] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      fullName: fullName.trim() || user.fullName,
      username: username.replace(/^@/, '').trim() || user.username,
      email: email.trim() || user.email,
      phone: phone.trim() || user.phone,
      avatarUrl,
    });
    setSaved(true);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 p-6 space-y-6">
      <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
        <img
          src={avatarUrl}
          alt={fullName}
          referrerPolicy="no-referrer"
          className="w-16 h-16 rounded-full object-cover border-2 border-[#DDD6FE]"
        />
        <div className="space-y-1.5">
          <p className="text-sm font-bold text-[#111827]">Profile Photo</p>
          <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F5F3FF] text-[#5B21B6] text-xs font-bold cursor-pointer hover:bg-[#EDE9FE]">
            <Camera className="w-3.5 h-3.5" />
            Upload New Picture
            <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
          </label>
        </div>
      </div>

      {saved && (
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          Profile details updated successfully.
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Gmail Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1.5">Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            className="flex-1 py-3 rounded-xl bg-[#6D28D9] text-white font-bold text-sm hover:bg-[#5B21B6]"
          >
            Save Changes
          </button>
          <button
            type="button"
            onClick={() => navigate('profile')}
            className="py-3 px-5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50"
          >
            Back
          </button>
        </div>
      </form>
    </div>
  );
};

export const NotificationsScreen: React.FC = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead, navigate } = useApp();
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-500">
          {unread > 0 ? `${unread} unread notifications` : 'All caught up'}
        </p>
        {unread > 0 && (
          <button
            onClick={markAllNotificationsRead}
            className="text-xs font-bold text-[#6D28D9] hover:underline"
          >
            Mark all as read
          </button>
        )}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
        {notifications.map((n) => (
          <button
            key={n.id}
            onClick={() => {
              markNotificationRead(n.id);
              if (n.targetScreen) navigate(n.targetScreen);
            }}
            className={`w-full p-4 sm:p-5 flex items-start justify-between gap-4 text-left transition-colors ${
              n.read ? 'bg-white hover:bg-slate-50' : 'bg-[#F5F3FF]/50 hover:bg-[#F5F3FF]'
            }`}
          >
            <div className="flex items-start gap-3.5">
              <div
                className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                  n.read ? 'bg-slate-100 text-slate-500' : 'bg-[#6D28D9] text-white'
                }`}
              >
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#111827]">{n.title}</p>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{n.message}</p>
                <p className="text-[11px] text-slate-400 mt-1.5">
                  {n.time} · {n.category.charAt(0).toUpperCase() + n.category.slice(1)}
                </p>
              </div>
            </div>
            {!n.read && (
              <span className="text-[11px] font-bold text-[#6D28D9] shrink-0">New</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export const TransactionsScreen: React.FC = () => {
  const { transactions } = useApp();
  const [filter, setFilter] = useState<'all' | TransactionType>('all');
  const [search, setSearch] = useState('');

  const filters: { id: 'all' | TransactionType; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'task_earning', label: 'Task Earnings' },
    { id: 'referral_earning', label: 'Referrals' },
    { id: 'voucher_reward', label: 'Vouchers' },
    { id: 'airtime', label: 'Airtime' },
    { id: 'data', label: 'Data' },
    { id: 'bill_payment', label: 'Bills' },
    { id: 'deposit', label: 'Deposits' },
    { id: 'withdrawal', label: 'Withdrawals' },
    { id: 'subscription', label: 'Plans' },
  ];

  const rows = transactions.filter((t) => {
    const matchesType = filter === 'all' || t.type === filter;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      t.title.toLowerCase().includes(q) ||
      t.reference.toLowerCase().includes(q) ||
      t.description.toLowerCase().includes(q);
    return matchesType && matchesQuery;
  });

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by reference number or description..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              filter === f.id
                ? 'bg-[#6D28D9] text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-[#F5F3FF]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        {rows.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No transactions matched your filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F6F5FB] text-xs font-bold text-slate-600 border-b border-slate-200">
                  <th className="py-3 px-5">Transaction</th>
                  <th className="py-3 px-4">Reference</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-5 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                {rows.map((txn) => (
                  <tr key={txn.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-5">
                      <p className="font-bold text-[#111827]">{txn.title}</p>
                      <p className="text-xs text-slate-500">{txn.description}</p>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-slate-500 whitespace-nowrap">
                      {txn.reference}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-500 whitespace-nowrap">
                      {txn.date}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`text-xs font-semibold ${
                          txn.status === 'Completed'
                            ? 'text-emerald-600'
                            : txn.status === 'Pending'
                              ? 'text-amber-600'
                              : 'text-red-600'
                        }`}
                      >
                        {txn.status}
                      </span>
                    </td>
                    <td
                      className={`py-3.5 px-5 text-right font-bold tabular-nums whitespace-nowrap ${
                        txn.direction === 'credit' ? 'text-emerald-600' : 'text-[#111827]'
                      }`}
                    >
                      {txn.direction === 'credit' ? '+' : '-'}
                      {formatNairaWhole(txn.amount)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export const SettingsScreen: React.FC = () => {
  const { user, updateProfile, logoutUser, resetDemoState } = useApp();
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passMsg, setPassMsg] = useState('');

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPass.length < 6) {
      setPassMsg('New password must be at least 6 characters.');
      return;
    }
    setPassMsg('Password changed securely.');
    setOldPass('');
    setNewPass('');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Security & Verification */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#6D28D9]" />
          <h2 className="text-base font-bold text-[#111827]">Security & Verification</h2>
        </div>

        <div className="divide-y divide-slate-100 text-sm">
          <div className="py-3 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-[#111827]">OTP Phone & Email Protection</p>
              <p className="text-xs text-slate-500">Require OTP confirmation for withdrawals and password changes</p>
            </div>
            <button
              onClick={() => updateProfile({ twoFactorEnabled: !user.twoFactorEnabled })}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                user.twoFactorEnabled
                  ? 'bg-[#6D28D9] text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {user.twoFactorEnabled ? 'Enabled' : 'Disabled'}
            </button>
          </div>

          <div className="py-3 flex items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-[#111827]">Connected Google Account</p>
              <p className="text-xs text-slate-500">{user.email}</p>
            </div>
            <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
              <UserCheck className="w-4 h-4" />
              Verified
            </span>
          </div>
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
        <h3 className="text-base font-bold text-[#111827]">Notification Preferences</h3>
        {[
          { key: 'notifyTasks' as const, label: 'New available tasks & WhatsApp campaigns' },
          { key: 'notifyEarnings' as const, label: 'Task approvals, payouts & withdrawal alerts' },
          { key: 'notifyPromos' as const, label: 'Weekly vouchers & store promotions' },
        ].map((pref) => (
          <div key={pref.key} className="py-2 flex items-center justify-between gap-4">
            <span className="text-sm text-slate-700">{pref.label}</span>
            <button
              onClick={() => updateProfile({ [pref.key]: !user[pref.key] })}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold ${
                user[pref.key] ? 'bg-[#F5F3FF] text-[#5B21B6]' : 'bg-slate-100 text-slate-500'
              }`}
            >
              {user[pref.key] ? 'On' : 'Off'}
            </button>
          </div>
        ))}
      </div>

      {/* Change Password */}
      <form onSubmit={handlePasswordChange} className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h3 className="text-base font-bold text-[#111827]">Change Password</h3>
        {passMsg && (
          <p className="text-xs font-semibold text-[#5B21B6] bg-[#F5F3FF] p-3 rounded-xl">{passMsg}</p>
        )}
        <input
          type="password"
          value={oldPass}
          onChange={(e) => setOldPass(e.target.value)}
          placeholder="Current password"
          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
        />
        <input
          type="password"
          value={newPass}
          onChange={(e) => setNewPass(e.target.value)}
          placeholder="New password (min 6 characters)"
          className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
        />
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-[#6D28D9] text-white font-bold text-sm hover:bg-[#5B21B6]"
        >
          Update Password
        </button>
      </form>

      {/* Account Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={logoutUser}
          className="flex-1 py-3 px-4 rounded-xl bg-red-50 text-red-600 border border-red-200 font-bold text-sm hover:bg-red-100 transition-colors"
        >
          Log Out Securely
        </button>
        <button
          onClick={resetDemoState}
          className="py-3 px-4 rounded-xl border border-slate-200 bg-white text-slate-600 font-semibold text-sm hover:bg-slate-50 transition-colors"
        >
          Reset Demo Data
        </button>
      </div>
    </div>
  );
};
