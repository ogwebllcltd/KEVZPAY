export type ScreenId =
  | 'splash'
  | 'onboarding'
  | 'register'
  | 'login'
  | 'forgot-password'
  | 'home'
  | 'wallet'
  | 'add-money'
  | 'airtime'
  | 'data'
  | 'bills'
  | 'more-services'
  | 'tasks-social'
  | 'tasks-apps'
  | 'tasks-websites'
  | 'tasks-whatsapp'
  | 'task-detail'
  | 'task-complete'
  | 'plans'
  | 'pro-activation'
  | 'premium-upgrade'
  | 'vouchers'
  | 'stores'
  | 'referrals'
  | 'withdraw'
  | 'bank-accounts'
  | 'profile'
  | 'edit-profile'
  | 'notifications'
  | 'transactions'
  | 'settings';

export type PlanTier = 'free' | 'pro' | 'premium';

export type TaskCategory =
  | 'social'
  | 'apps'
  | 'websites'
  | 'whatsapp'
  | 'other';

export type TaskPlatform =
  | 'youtube'
  | 'facebook'
  | 'tiktok'
  | 'instagram'
  | 'x'
  | 'telegram'
  | 'whatsapp'
  | 'playstore'
  | 'appstore'
  | 'web'
  | 'bonus';

export type TaskCompletionStatus = 'available' | 'submitted' | 'completed';
export type TaskApprovalStatus = 'none' | 'pending' | 'approved' | 'rejected';

export interface EarningTask {
  id: string;
  title: string;
  subtitle: string;
  category: TaskCategory;
  platform: TaskPlatform;
  reward: number;
  estimatedMinutes: number;
  minPlan: PlanTier;
  instructions: string[];
  requirements: string[];
  proofPrompt: string;
  completionStatus: TaskCompletionStatus;
  approvalStatus: TaskApprovalStatus;
  submittedProof?: string;
  submittedAt?: string;
}

export interface VoucherItem {
  id: string;
  code: string;
  title: string;
  description: string;
  amount: number;
  balance: number;
  expiryDate: string;
  status: 'active' | 'redeemed' | 'expired';
  planRequired: PlanTier;
  eligibleStores: string[];
}

export interface VoucherRedemption {
  id: string;
  voucherCode: string;
  storeName: string;
  itemPurchased: string;
  amountUsed: number;
  date: string;
  reference: string;
}

export interface StoreProduct {
  id: string;
  name: string;
  price: number;
  category: string;
}

export interface ApprovedStore {
  id: string;
  name: string;
  category: string;
  tagline: string;
  accentColor: string;
  initials: string;
  acceptsWeeklyVoucher: boolean;
  products: StoreProduct[];
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolderName: string;
  verified: boolean;
  isDefault: boolean;
}

export type TransactionType =
  | 'task_earning'
  | 'referral_earning'
  | 'voucher_reward'
  | 'airtime'
  | 'data'
  | 'bill_payment'
  | 'deposit'
  | 'withdrawal'
  | 'subscription';

export type TransactionStatus = 'Completed' | 'Pending' | 'Failed';

export interface TransactionRecord {
  id: string;
  type: TransactionType;
  title: string;
  description: string;
  amount: number;
  direction: 'credit' | 'debit';
  date: string;
  reference: string;
  status: TransactionStatus;
}

export type NotificationCategory =
  | 'task'
  | 'earning'
  | 'voucher'
  | 'referral'
  | 'withdrawal'
  | 'subscription'
  | 'promo';

export interface NotificationItem {
  id: string;
  category: NotificationCategory;
  title: string;
  message: string;
  time: string;
  read: boolean;
  targetScreen?: ScreenId;
}

export interface ReferralEntry {
  id: string;
  name: string;
  username: string;
  joinedDate: string;
  status: 'Successful' | 'Pending Verification';
  rewardEarned: number;
  voucherBonus: number;
}

export interface UserProfile {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  avatarUrl: string;
  plan: PlanTier;
  referralCode: string;
  emailVerified: boolean;
  phoneVerified: boolean;
  googleConnected: boolean;
  twoFactorEnabled: boolean;
  notifyTasks: boolean;
  notifyEarnings: boolean;
  notifyPromos: boolean;
}

export interface PlanDefinition {
  id: PlanTier;
  name: string;
  audience: string;
  price: number;
  dailyTaskLimit: number;
  weekendOrWeeklyVoucher: string;
  requiresActivationCode: boolean;
  highlights: string[];
}

export interface ScreenDirectoryItem {
  number: number;
  id: ScreenId;
  title: string;
  group: 'Onboarding & Auth' | 'Core Dashboard & Payments' | 'Tasks & Earning' | 'Plans & Vouchers' | 'Wallet & Profile';
}
