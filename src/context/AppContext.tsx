import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_BANK_ACCOUNTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_REFERRALS,
  INITIAL_TASKS,
  INITIAL_TRANSACTIONS,
  INITIAL_USER,
  INITIAL_VOUCHERS,
  INITIAL_VOUCHER_REDEMPTIONS,
  PLAN_DEFINITIONS,
  VALID_PRO_ACTIVATION_CODES,
} from '../data/mockData';
import {
  BankAccount,
  EarningTask,
  NotificationItem,
  PlanTier,
  ReferralEntry,
  ScreenId,
  TransactionRecord,
  TransactionType,
  UserProfile,
  VoucherItem,
  VoucherRedemption,
} from '../types/kevzpay';

interface PersistedState {
  user: UserProfile;
  walletBalance: number;
  totalEarnings: number;
  pendingRewards: number;
  pendingWithdrawals: number;
  tasksCompletedToday: number;
  totalCompletedTasks: number;
  tasks: EarningTask[];
  vouchers: VoucherItem[];
  voucherRedemptions: VoucherRedemption[];
  bankAccounts: BankAccount[];
  transactions: TransactionRecord[];
  notifications: NotificationItem[];
  referrals: ReferralEntry[];
  isAuthenticated: boolean;
}

const STORAGE_KEY = 'kevzpay_app_state_v1';

const DEFAULT_STATE: PersistedState = {
  user: INITIAL_USER,
  walletBalance: 25500,
  totalEarnings: 42750,
  pendingRewards: 1450,
  pendingWithdrawals: 0,
  tasksCompletedToday: 2,
  totalCompletedTasks: 38,
  tasks: INITIAL_TASKS,
  vouchers: INITIAL_VOUCHERS,
  voucherRedemptions: INITIAL_VOUCHER_REDEMPTIONS,
  bankAccounts: INITIAL_BANK_ACCOUNTS,
  transactions: INITIAL_TRANSACTIONS,
  notifications: INITIAL_NOTIFICATIONS,
  referrals: INITIAL_REFERRALS,
  isAuthenticated: true,
};

interface ActionResult {
  ok: boolean;
  message: string;
  reference?: string;
}

interface AppContextValue extends PersistedState {
  currentScreen: ScreenId;
  selectedTaskId: string;
  lastCompletedTaskId: string | null;
  billCategory: string;
  directoryOpen: boolean;
  setDirectoryOpen: (open: boolean) => void;
  navigate: (screen: ScreenId, options?: { taskId?: string; billCategory?: string }) => void;
  goBack: () => void;
  openTaskDetail: (taskId: string) => void;
  setBillCategory: (cat: string) => void;

  // Auth
  loginUser: (email: string) => ActionResult;
  registerUser: (payload: { fullName?: string; username: string; email: string; phone: string }) => ActionResult;
  logoutUser: () => void;
  resetDemoState: () => void;

  // Tasks
  submitTaskProof: (taskId: string, proofText: string) => ActionResult;

  // Wallet & Services
  addMoney: (amount: number, method: string) => ActionResult;
  purchaseAirtime: (network: string, phone: string, amount: number) => ActionResult;
  purchaseData: (network: string, phone: string, planLabel: string, amount: number) => ActionResult;
  payBill: (category: string, provider: string, accountRef: string, amount: number) => ActionResult;
  withdrawFunds: (bankId: string, amount: number) => ActionResult;

  // Bank Accounts
  addBankAccount: (bankName: string, accountNumber: string, accountHolderName: string) => ActionResult;
  setDefaultBank: (bankId: string) => void;
  removeBankAccount: (bankId: string) => void;

  // Plans
  upgradeToPro: (activationCode: string) => ActionResult;
  upgradeToPremium: () => ActionResult;

  // Vouchers & Stores
  redeemVoucherAtStore: (voucherId: string, storeName: string, itemName: string, price: number) => ActionResult;

  // Profile, Notifications, Settings
  updateProfile: (updates: Partial<UserProfile>) => ActionResult;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  inviteFriendBonus: (friendName: string, friendEmail: string) => ActionResult;
}

const AppContext = createContext<AppContextValue | null>(null);

const makeRef = (prefix: string) =>
  `KPZ-${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;

const nowFormatted = () => {
  const now = new Date();
  return now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
    ' · ' +
    now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_STATE, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage parse error
    }
    return DEFAULT_STATE;
  });

  const [history, setHistory] = useState<ScreenId[]>([state.isAuthenticated ? 'home' : 'login']);
  const [selectedTaskId, setSelectedTaskId] = useState<string>(INITIAL_TASKS[0].id);
  const [lastCompletedTaskId, setLastCompletedTaskId] = useState<string | null>(null);
  const [billCategory, setBillCategory] = useState<string>('Electricity');
  const [directoryOpen, setDirectoryOpen] = useState<boolean>(false);

  const currentScreen = history[history.length - 1] || 'home';

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota error
    }
  }, [state]);

  const navigate = (
    screen: ScreenId,
    options?: { taskId?: string; billCategory?: string }
  ) => {
    if (options?.taskId) setSelectedTaskId(options.taskId);
    if (options?.billCategory) setBillCategory(options.billCategory);
    setDirectoryOpen(false);
    setHistory((prev) => {
      if (prev[prev.length - 1] === screen) return prev;
      return [...prev.slice(-24), screen];
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    setHistory((prev) => {
      if (prev.length <= 1) return [state.isAuthenticated ? 'home' : 'login'];
      return prev.slice(0, -1);
    });
  };

  const openTaskDetail = (taskId: string) => {
    navigate('task-detail', { taskId });
  };

  const appendTransaction = (
    prev: PersistedState,
    entry: {
      type: TransactionType;
      title: string;
      description: string;
      amount: number;
      direction: 'credit' | 'debit';
      status?: 'Completed' | 'Pending' | 'Failed';
    },
    refPrefix: string
  ): { transactions: TransactionRecord[]; reference: string } => {
    const reference = makeRef(refPrefix);
    const txn: TransactionRecord = {
      id: `txn-${Date.now()}`,
      type: entry.type,
      title: entry.title,
      description: entry.description,
      amount: entry.amount,
      direction: entry.direction,
      date: nowFormatted(),
      reference,
      status: entry.status ?? 'Completed',
    };
    return { transactions: [txn, ...prev.transactions], reference };
  };

  const loginUser = (email: string): ActionResult => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      user: {
        ...prev.user,
        email: email.trim() || prev.user.email,
      },
    }));
    navigate('home');
    return { ok: true, message: 'Signed in successfully.' };
  };

  const registerUser = (payload: {
    fullName?: string;
    username: string;
    email: string;
    phone: string;
  }): ActionResult => {
    const cleanUser = payload.username.replace(/^@/, '').trim() || 'kevzuser';
    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      user: {
        ...prev.user,
        fullName: payload.fullName?.trim() || cleanUser,
        username: cleanUser,
        email: payload.email.trim(),
        phone: payload.phone.trim(),
        emailVerified: true,
        phoneVerified: true,
      },
    }));
    navigate('home');
    return { ok: true, message: 'Account created and verified!' };
  };

  const logoutUser = () => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
    setHistory(['login']);
  };

  const resetDemoState = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_STATE);
    setHistory(['home']);
  };

  const submitTaskProof = (taskId: string, proofText: string): ActionResult => {
    const task = state.tasks.find((t) => t.id === taskId);
    if (!task) return { ok: false, message: 'Task not found.' };
    if (!proofText.trim()) return { ok: false, message: 'Please enter completion proof before submitting.' };

    const planDef = PLAN_DEFINITIONS.find((p) => p.id === state.user.plan)!;
    if (state.tasksCompletedToday >= planDef.dailyTaskLimit) {
      return {
        ok: false,
        message: `You have reached your ${planDef.name} limit of ${planDef.dailyTaskLimit} tasks today. Upgrade your plan to unlock up to 50 daily tasks.`,
      };
    }

    const planRank: Record<PlanTier, number> = { free: 0, pro: 1, premium: 2 };
    if (planRank[state.user.plan] < planRank[task.minPlan]) {
      return {
        ok: false,
        message: `This task requires the ${task.minPlan.toUpperCase()} Plan. Upgrade to unlock it.`,
      };
    }

    const instantApprove = task.category === 'other' || task.platform === 'youtube' || task.platform === 'whatsapp';

    setState((prev) => {
      const updatedTasks = prev.tasks.map((item) =>
        item.id === taskId
          ? {
              ...item,
              completionStatus: instantApprove ? ('completed' as const) : ('submitted' as const),
              approvalStatus: instantApprove ? ('approved' as const) : ('pending' as const),
              submittedProof: proofText.trim(),
              submittedAt: nowFormatted(),
            }
          : item
      );

      const { transactions } = instantApprove
        ? appendTransaction(
            prev,
            {
              type: 'task_earning',
              title: task.title,
              description: 'Task completed & verified',
              amount: task.reward,
              direction: 'credit',
            },
            'TSK'
          )
        : { transactions: prev.transactions };

      const newNotif: NotificationItem = {
        id: `notif-${Date.now()}`,
        category: instantApprove ? 'earning' : 'task',
        title: instantApprove
          ? `Task Approved: +₦${task.reward.toLocaleString('en-NG')} Credited`
          : `Proof Submitted: ${task.title}`,
        message: instantApprove
          ? `Your submission for "${task.title}" was verified and credited to your wallet.`
          : `Your proof is under review. ₦${task.reward.toLocaleString('en-NG')} is queued in Pending Rewards.`,
        time: 'Just now',
        read: false,
        targetScreen: instantApprove ? 'transactions' : 'tasks-social',
      };

      return {
        ...prev,
        tasks: updatedTasks,
        walletBalance: instantApprove ? prev.walletBalance + task.reward : prev.walletBalance,
        totalEarnings: instantApprove ? prev.totalEarnings + task.reward : prev.totalEarnings,
        pendingRewards: instantApprove ? prev.pendingRewards : prev.pendingRewards + task.reward,
        tasksCompletedToday: prev.tasksCompletedToday + 1,
        totalCompletedTasks: prev.totalCompletedTasks + 1,
        transactions,
        notifications: [newNotif, ...prev.notifications],
      };
    });

    setLastCompletedTaskId(taskId);
    navigate('task-complete');
    return {
      ok: true,
      message: instantApprove ? 'Task approved and reward credited!' : 'Proof submitted for verification!',
    };
  };

  const addMoney = (amount: number, method: string): ActionResult => {
    if (isNaN(amount) || amount < 100) {
      return { ok: false, message: 'Minimum deposit amount is ₦100.' };
    }
    let refCode = '';
    setState((prev) => {
      const { transactions, reference } = appendTransaction(
        prev,
        {
          type: 'deposit',
          title: `Wallet Deposit (${method})`,
          description: 'Instant wallet top-up',
          amount,
          direction: 'credit',
        },
        'DEP'
      );
      refCode = reference;
      return {
        ...prev,
        walletBalance: prev.walletBalance + amount,
        transactions,
      };
    });
    return {
      ok: true,
      message: `₦${amount.toLocaleString('en-NG')} added to your Kevzpay wallet.`,
      reference: refCode,
    };
  };

  const purchaseAirtime = (network: string, phone: string, amount: number): ActionResult => {
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      return { ok: false, message: 'Please enter a valid 11-digit phone number.' };
    }
    if (isNaN(amount) || amount < 50) {
      return { ok: false, message: 'Minimum airtime purchase is ₦50.' };
    }
    if (amount > state.walletBalance) {
      return { ok: false, message: 'Insufficient wallet balance. Please add money first.' };
    }
    let refCode = '';
    setState((prev) => {
      const cashback = Math.round(amount * 0.02);
      const { transactions, reference } = appendTransaction(
        prev,
        {
          type: 'airtime',
          title: `${network} Airtime Top-Up`,
          description: `Sent to ${phone}${cashback > 0 ? ` · +₦${cashback} cashback` : ''}`,
          amount,
          direction: 'debit',
        },
        'AIR'
      );
      refCode = reference;
      return {
        ...prev,
        walletBalance: prev.walletBalance - amount + cashback,
        transactions,
      };
    });
    return {
      ok: true,
      message: `${network} ₦${amount.toLocaleString('en-NG')} airtime sent to ${phone}.`,
      reference: refCode,
    };
  };

  const purchaseData = (
    network: string,
    phone: string,
    planLabel: string,
    amount: number
  ): ActionResult => {
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) {
      return { ok: false, message: 'Please enter a valid recipient phone number.' };
    }
    if (amount > state.walletBalance) {
      return { ok: false, message: 'Insufficient wallet balance.' };
    }
    let refCode = '';
    setState((prev) => {
      const { transactions, reference } = appendTransaction(
        prev,
        {
          type: 'data',
          title: `${network} ${planLabel}`,
          description: `Data bundle delivered to ${phone}`,
          amount,
          direction: 'debit',
        },
        'DAT'
      );
      refCode = reference;
      return {
        ...prev,
        walletBalance: prev.walletBalance - amount,
        transactions,
      };
    });
    return {
      ok: true,
      message: `${network} ${planLabel} activated for ${phone}.`,
      reference: refCode,
    };
  };

  const payBill = (
    category: string,
    provider: string,
    accountRef: string,
    amount: number
  ): ActionResult => {
    if (!accountRef.trim()) {
      return { ok: false, message: 'Please enter a meter, smartcard, or customer ID.' };
    }
    if (isNaN(amount) || amount < 100) {
      return { ok: false, message: 'Minimum bill payment is ₦100.' };
    }
    if (amount > state.walletBalance) {
      return { ok: false, message: 'Insufficient wallet balance.' };
    }
    let refCode = '';
    setState((prev) => {
      const { transactions, reference } = appendTransaction(
        prev,
        {
          type: 'bill_payment',
          title: `${provider} (${category})`,
          description: `Account/Meter: ${accountRef}`,
          amount,
          direction: 'debit',
        },
        'BIL'
      );
      refCode = reference;
      return {
        ...prev,
        walletBalance: prev.walletBalance - amount,
        transactions,
      };
    });
    return {
      ok: true,
      message: `${provider} payment of ₦${amount.toLocaleString('en-NG')} completed.`,
      reference: refCode,
    };
  };

  const withdrawFunds = (bankId: string, amount: number): ActionResult => {
    const bank = state.bankAccounts.find((b) => b.id === bankId);
    if (!bank) return { ok: false, message: 'Please select a verified bank account.' };
    if (isNaN(amount) || amount < 1000) {
      return { ok: false, message: 'Minimum withdrawal amount is ₦1,000.' };
    }
    if (amount > 1000000) {
      return { ok: false, message: 'Maximum single withdrawal is ₦1,000,000.' };
    }
    if (amount > state.walletBalance) {
      return { ok: false, message: 'Amount exceeds your withdrawable wallet balance.' };
    }

    let refCode = '';
    setState((prev) => {
      const { transactions, reference } = appendTransaction(
        prev,
        {
          type: 'withdrawal',
          title: `Bank Withdrawal to ${bank.bankName.split(' ')[0]}`,
          description: `${bank.accountNumber} · ${bank.accountHolderName}`,
          amount,
          direction: 'debit',
          status: 'Completed',
        },
        'WDR'
      );
      refCode = reference;

      const notif: NotificationItem = {
        id: `notif-${Date.now()}`,
        category: 'withdrawal',
        title: `Withdrawal Processed: ₦${amount.toLocaleString('en-NG')}`,
        message: `Sent to ${bank.bankName} (${bank.accountNumber}). Ref: ${reference}.`,
        time: 'Just now',
        read: false,
        targetScreen: 'transactions',
      };

      return {
        ...prev,
        walletBalance: prev.walletBalance - amount,
        transactions,
        notifications: [notif, ...prev.notifications],
      };
    });

    return {
      ok: true,
      message: `₦${amount.toLocaleString('en-NG')} sent to ${bank.bankName} (${bank.accountNumber}).`,
      reference: refCode,
    };
  };

  const addBankAccount = (
    bankName: string,
    accountNumber: string,
    accountHolderName: string
  ): ActionResult => {
    const cleanNum = accountNumber.replace(/\D/g, '');
    if (cleanNum.length !== 10) {
      return { ok: false, message: 'Account number must be exactly 10 digits.' };
    }
    if (!accountHolderName.trim()) {
      return { ok: false, message: 'Please verify or enter account holder name.' };
    }

    const newBank: BankAccount = {
      id: `bank-${Date.now()}`,
      bankName,
      accountNumber: cleanNum,
      accountHolderName: accountHolderName.trim().toUpperCase(),
      verified: true,
      isDefault: state.bankAccounts.length === 0,
    };

    setState((prev) => ({
      ...prev,
      bankAccounts: [newBank, ...prev.bankAccounts],
    }));
    return { ok: true, message: 'Bank account verified and linked.' };
  };

  const setDefaultBank = (bankId: string) => {
    setState((prev) => ({
      ...prev,
      bankAccounts: prev.bankAccounts.map((b) => ({
        ...b,
        isDefault: b.id === bankId,
      })),
    }));
  };

  const removeBankAccount = (bankId: string) => {
    setState((prev) => {
      const remaining = prev.bankAccounts.filter((b) => b.id !== bankId);
      if (remaining.length > 0 && !remaining.some((b) => b.isDefault)) {
        remaining[0].isDefault = true;
      }
      return { ...prev, bankAccounts: remaining };
    });
  };

  const upgradeToPro = (activationCode: string): ActionResult => {
    const clean = activationCode.trim().toUpperCase();
    if (!VALID_PRO_ACTIVATION_CODES.includes(clean)) {
      return {
        ok: false,
        message: 'Invalid activation code. Use a valid code (e.g. KEVZ-PRO-2026) before completing payment.',
      };
    }
    if (state.user.plan === 'pro' || state.user.plan === 'premium') {
      return { ok: false, message: `You are already on the ${state.user.plan.toUpperCase()} Plan.` };
    }
    if (state.walletBalance < 5000) {
      return { ok: false, message: 'Insufficient wallet balance (₦5,000 required). Please add money first.' };
    }

    setState((prev) => {
      const { transactions } = appendTransaction(
        prev,
        {
          type: 'subscription',
          title: 'Pro Plan Upgrade',
          description: `Activation code ${clean} verified · 10 daily tasks unlocked`,
          amount: 5000,
          direction: 'debit',
        },
        'SUB'
      );
      const notif: NotificationItem = {
        id: `notif-${Date.now()}`,
        category: 'subscription',
        title: 'Upgraded to Pro Plan!',
        message: 'You now have access to 10 daily tasks and higher-paying Pro opportunities.',
        time: 'Just now',
        read: false,
        targetScreen: 'plans',
      };
      return {
        ...prev,
        walletBalance: prev.walletBalance - 5000,
        user: { ...prev.user, plan: 'pro' },
        transactions,
        notifications: [notif, ...prev.notifications],
      };
    });

    return { ok: true, message: 'Congratulations! Your account has been upgraded to the Pro Plan.' };
  };

  const upgradeToPremium = (): ActionResult => {
    if (state.user.plan === 'premium') {
      return { ok: false, message: 'You are already on the Premium Plan.' };
    }
    if (state.walletBalance < 50000) {
      return {
        ok: false,
        message: 'Insufficient wallet balance (₦50,000 required). Add funds from your Wallet first.',
      };
    }

    setState((prev) => {
      const { transactions } = appendTransaction(
        prev,
        {
          type: 'subscription',
          title: 'Premium Plan Upgrade',
          description: '50 daily tasks + ₦15,000 weekly store voucher unlocked',
          amount: 50000,
          direction: 'debit',
        },
        'SUB'
      );

      const weeklyVoucher: VoucherItem = {
        id: `vch-prem-${Date.now()}`,
        code: `KEVZ-PREM-${Math.floor(1000 + Math.random() * 9000)}`,
        title: 'Weekly Premium Store Voucher',
        description: '₦15,000 weekly voucher redeemable at all approved participating stores.',
        amount: 15000,
        balance: 15000,
        expiryDate: 'Dec 24, 2026',
        status: 'active',
        planRequired: 'premium',
        eligibleStores: ['Shoprite', 'Spar Nigeria', 'Jumia', 'Slot Systems', 'HealthPlus', 'Chicken Republic'],
      };

      const cleanedVouchers = prev.vouchers.filter((v) => v.id !== 'vch-prem-sample');

      const notif: NotificationItem = {
        id: `notif-${Date.now()}`,
        category: 'subscription',
        title: 'Welcome to Premium + ₦15,000 Voucher Unlocked!',
        message: 'Your 50 daily task limit and ₦15,000 weekly shopping voucher are now active.',
        time: 'Just now',
        read: false,
        targetScreen: 'vouchers',
      };

      return {
        ...prev,
        walletBalance: prev.walletBalance - 50000,
        user: { ...prev.user, plan: 'premium' },
        vouchers: [weeklyVoucher, ...cleanedVouchers],
        transactions,
        notifications: [notif, ...prev.notifications],
      };
    });

    return {
      ok: true,
      message: 'Upgraded to Premium Plan! Your ₦15,000 weekly voucher is now active.',
    };
  };

  const redeemVoucherAtStore = (
    voucherId: string,
    storeName: string,
    itemName: string,
    price: number
  ): ActionResult => {
    const voucher = state.vouchers.find((v) => v.id === voucherId);
    if (!voucher || voucher.status !== 'active') {
      return { ok: false, message: 'Selected voucher is not active.' };
    }
    if (voucher.balance < price) {
      return {
        ok: false,
        message: `Voucher balance (₦${voucher.balance.toLocaleString('en-NG')}) is lower than item price.`,
      };
    }

    const reference = makeRef('VCH');
    setState((prev) => {
      const updatedVouchers = prev.vouchers.map((v) => {
        if (v.id !== voucherId) return v;
        const nextBalance = v.balance - price;
        return {
          ...v,
          balance: nextBalance,
          status: nextBalance === 0 ? ('redeemed' as const) : ('active' as const),
        };
      });

      const redemption: VoucherRedemption = {
        id: `vred-${Date.now()}`,
        voucherCode: voucher.code,
        storeName,
        itemPurchased: itemName,
        amountUsed: price,
        date: nowFormatted(),
        reference,
      };

      const notif: NotificationItem = {
        id: `notif-${Date.now()}`,
        category: 'voucher',
        title: `Voucher Redeemed at ${storeName}`,
        message: `Used ₦${price.toLocaleString('en-NG')} for ${itemName}. Ref: ${reference}.`,
        time: 'Just now',
        read: false,
        targetScreen: 'vouchers',
      };

      return {
        ...prev,
        vouchers: updatedVouchers,
        voucherRedemptions: [redemption, ...prev.voucherRedemptions],
        notifications: [notif, ...prev.notifications],
      };
    });

    return {
      ok: true,
      message: `Redeemed ${itemName} at ${storeName} using voucher ${voucher.code}.`,
      reference,
    };
  };

  const updateProfile = (updates: Partial<UserProfile>): ActionResult => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, ...updates },
    }));
    return { ok: true, message: 'Profile settings saved.' };
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  };

  const inviteFriendBonus = (friendName: string, friendEmail: string): ActionResult => {
    if (!friendName.trim() || !friendEmail.trim()) {
      return { ok: false, message: 'Please enter your friend’s name and email.' };
    }
    const newRef: ReferralEntry = {
      id: `ref-${Date.now()}`,
      name: friendName.trim(),
      username: `@${friendName.trim().toLowerCase().replace(/\s+/g, '')}`,
      joinedDate: 'Invited today',
      status: 'Pending Verification',
      rewardEarned: 0,
      voucherBonus: 0,
    };
    setState((prev) => ({
      ...prev,
      referrals: [newRef, ...prev.referrals],
    }));
    return { ok: true, message: `Invitation sent to ${friendName}!` };
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        currentScreen,
        selectedTaskId,
        lastCompletedTaskId,
        billCategory,
        directoryOpen,
        setDirectoryOpen,
        navigate,
        goBack,
        openTaskDetail,
        setBillCategory,
        loginUser,
        registerUser,
        logoutUser,
        resetDemoState,
        submitTaskProof,
        addMoney,
        purchaseAirtime,
        purchaseData,
        payBill,
        withdrawFunds,
        addBankAccount,
        setDefaultBank,
        removeBankAccount,
        upgradeToPro,
        upgradeToPremium,
        redeemVoucherAtStore,
        updateProfile,
        markNotificationRead,
        markAllNotificationsRead,
        inviteFriendBonus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
