import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { AppShell } from './components/AppShell';
import {
  ForgotPasswordScreen,
  LoginScreen,
  OnboardingScreen,
  RegisterScreen,
  SplashScreen,
} from './screens/AuthScreens';
import {
  AddMoneyScreen,
  AirtimeScreen,
  BillsScreen,
  DataScreen,
  HomeDashboardScreen,
  MoreServicesScreen,
  WalletDashboardScreen,
} from './screens/DashboardAndServices';
import {
  TaskCompleteScreen,
  TaskDetailScreen,
  TaskListScreen,
} from './screens/TaskScreens';
import {
  ApprovedStoresScreen,
  PremiumUpgradeScreen,
  ProActivationScreen,
  ReferralsScreen,
  UpgradePlansScreen,
  VoucherWalletScreen,
} from './screens/PlansAndVouchers';
import {
  BankAccountsScreen,
  EditProfileScreen,
  NotificationsScreen,
  ProfileScreen,
  SettingsScreen,
  TransactionsScreen,
  WithdrawScreen,
} from './screens/WalletAndProfile';

const ScreenRouter: React.FC = () => {
  const { currentScreen } = useApp();

  switch (currentScreen) {
    case 'splash':
      return <SplashScreen />;
    case 'onboarding':
      return <OnboardingScreen />;
    case 'register':
      return <RegisterScreen />;
    case 'login':
      return <LoginScreen />;
    case 'forgot-password':
      return <ForgotPasswordScreen />;
    case 'home':
      return <HomeDashboardScreen />;
    case 'wallet':
      return <WalletDashboardScreen />;
    case 'add-money':
      return <AddMoneyScreen />;
    case 'airtime':
      return <AirtimeScreen />;
    case 'data':
      return <DataScreen />;
    case 'bills':
      return <BillsScreen />;
    case 'more-services':
      return <MoreServicesScreen />;
    case 'tasks-social':
      return <TaskListScreen key="social" initialCategory="social" />;
    case 'tasks-apps':
      return <TaskListScreen key="apps" initialCategory="apps" />;
    case 'tasks-websites':
      return <TaskListScreen key="websites" initialCategory="websites" />;
    case 'tasks-whatsapp':
      return <TaskListScreen key="whatsapp" initialCategory="whatsapp" />;
    case 'task-detail':
      return <TaskDetailScreen />;
    case 'task-complete':
      return <TaskCompleteScreen />;
    case 'plans':
      return <UpgradePlansScreen />;
    case 'pro-activation':
      return <ProActivationScreen />;
    case 'premium-upgrade':
      return <PremiumUpgradeScreen />;
    case 'vouchers':
      return <VoucherWalletScreen />;
    case 'stores':
      return <ApprovedStoresScreen />;
    case 'referrals':
      return <ReferralsScreen />;
    case 'withdraw':
      return <WithdrawScreen />;
    case 'bank-accounts':
      return <BankAccountsScreen />;
    case 'profile':
      return <ProfileScreen />;
    case 'edit-profile':
      return <EditProfileScreen />;
    case 'notifications':
      return <NotificationsScreen />;
    case 'transactions':
      return <TransactionsScreen />;
    case 'settings':
      return <SettingsScreen />;
    default:
      return <HomeDashboardScreen />;
  }
};

export default function App() {
  return (
    <AppProvider>
      <AppShell>
        <ScreenRouter />
      </AppShell>
    </AppProvider>
  );
}
