import React from 'react';
import {
  ArrowLeft,
  Bell,
  CreditCard,
  Crown,
  Gift,
  Heart,
  Home,
  LayoutGrid,
  ListChecks,
  Receipt,
  Share2,
  ShieldCheck,
  Store,
  User,
  Wallet,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SCREEN_DIRECTORY } from '../data/mockData';
import { ScreenId } from '../types/kevzpay';
import { KevzpayLogo } from './KevzpayLogo';

const AUTH_SCREENS: ScreenId[] = ['splash', 'onboarding', 'register', 'login', 'forgot-password'];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    currentScreen,
    navigate,
    goBack,
    user,
    notifications,
    directoryOpen,
    setDirectoryOpen,
  } = useApp();

  const unreadCount = notifications.filter((n) => !n.read).length;
  const isAuthScreen = AUTH_SCREENS.includes(currentScreen);

  const currentMeta = SCREEN_DIRECTORY.find((s) => s.id === currentScreen);

  const isTasksTab =
    currentScreen.startsWith('tasks-') ||
    currentScreen === 'task-detail' ||
    currentScreen === 'task-complete' ||
    currentScreen === 'more-services';

  const isProfileTab =
    currentScreen === 'profile' ||
    currentScreen === 'edit-profile' ||
    currentScreen === 'settings' ||
    currentScreen === 'bank-accounts' ||
    currentScreen === 'plans' ||
    currentScreen === 'pro-activation' ||
    currentScreen === 'premium-upgrade' ||
    currentScreen === 'referrals';

  const isHomeTab = !isTasksTab && !isProfileTab;

  const sidebarItems: { label: string; screen: ScreenId; icon: React.ReactNode; activeCheck: boolean }[] = [
    { label: 'Home Dashboard', screen: 'home', icon: <Home className="w-4 h-4" />, activeCheck: currentScreen === 'home' },
    { label: 'Earn with Tasks', screen: 'tasks-social', icon: <ListChecks className="w-4 h-4" />, activeCheck: currentScreen.startsWith('tasks-') || currentScreen === 'task-detail' || currentScreen === 'task-complete' },
    { label: 'More Services', screen: 'more-services', icon: <LayoutGrid className="w-4 h-4" />, activeCheck: currentScreen === 'more-services' || currentScreen === 'airtime' || currentScreen === 'data' || currentScreen === 'bills' },
    { label: 'Wallet & Withdraw', screen: 'wallet', icon: <Wallet className="w-4 h-4" />, activeCheck: currentScreen === 'wallet' || currentScreen === 'add-money' || currentScreen === 'withdraw' || currentScreen === 'bank-accounts' },
    { label: 'Upgrade Plans', screen: 'plans', icon: <Crown className="w-4 h-4" />, activeCheck: currentScreen === 'plans' || currentScreen === 'pro-activation' || currentScreen === 'premium-upgrade' },
    { label: 'Vouchers', screen: 'vouchers', icon: <Gift className="w-4 h-4" />, activeCheck: currentScreen === 'vouchers' },
    { label: 'Approved Stores', screen: 'stores', icon: <Store className="w-4 h-4" />, activeCheck: currentScreen === 'stores' },
    { label: 'Refer & Earn', screen: 'referrals', icon: <Share2 className="w-4 h-4" />, activeCheck: currentScreen === 'referrals' },
    { label: 'Transactions', screen: 'transactions', icon: <Receipt className="w-4 h-4" />, activeCheck: currentScreen === 'transactions' },
    { label: 'Profile & Settings', screen: 'profile', icon: <User className="w-4 h-4" />, activeCheck: currentScreen === 'profile' || currentScreen === 'edit-profile' || currentScreen === 'settings' },
  ];

  const groupedDirectory = SCREEN_DIRECTORY.reduce<Record<string, typeof SCREEN_DIRECTORY>>((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {});

  const directoryDrawer = directoryOpen ? (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="All 31 Kevzpay UI Screens"
    >
      <div className="bg-white w-full max-w-4xl max-h-[88vh] rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 className="text-lg font-bold text-[#111827]">Kevzpay UI/UX Screen Package (31 Screens)</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Select any screen below to inspect or test its full interactive flow
            </p>
          </div>
          <button
            onClick={() => setDirectoryOpen(false)}
            className="min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors"
            aria-label="Close screen directory"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-6">
          {Object.entries(groupedDirectory).map(([groupName, items]) => (
            <div key={groupName}>
              <h3 className="text-xs font-semibold text-[#6D28D9] mb-3">{groupName}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {items.map((item) => {
                  const active = item.id === currentScreen;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigate(item.id)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border transition-all flex items-center gap-3 min-h-[44px] ${
                        active
                          ? 'bg-[#6D28D9] text-white border-[#6D28D9]'
                          : 'bg-white text-[#111827] border-slate-200 hover:border-[#7C3AED] hover:bg-[#F5F3FF]'
                      }`}
                    >
                      <span
                        className={`font-mono text-xs tabular-nums w-6 shrink-0 ${
                          active ? 'text-[#DDD6FE]' : 'text-slate-400'
                        }`}
                      >
                        {String(item.number).padStart(2, '0')}.
                      </span>
                      <span className="text-sm font-medium truncate">{item.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  ) : null;

  if (isAuthScreen) {
    return (
      <div className="min-h-screen bg-[#F6F5FB] flex flex-col">
        <div className="fixed top-4 right-4 z-40">
          <button
            onClick={() => setDirectoryOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-white/95 backdrop-blur border border-slate-200 shadow-sm text-xs font-semibold text-[#5B21B6] hover:bg-[#F5F3FF] transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            All 31 Screens
          </button>
        </div>
        {children}
        {directoryDrawer}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F5FB] text-[#111827] flex">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-[264px] lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-slate-200/80 z-30">
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-100">
          <button onClick={() => navigate('home')} className="text-left focus:outline-none">
            <KevzpayLogo size="md" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1" aria-label="Main navigation">
          {sidebarItems.map((item) => (
            <button
              key={item.screen}
              onClick={() => navigate(item.screen)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                item.activeCheck
                  ? 'bg-[#6D28D9] text-white'
                  : 'text-slate-600 hover:bg-[#F5F3FF] hover:text-[#5B21B6]'
              }`}
            >
              {item.icon}
              <span className="truncate">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100 space-y-2.5">
          <button
            onClick={() => setDirectoryOpen(true)}
            className="w-full py-2.5 px-3.5 rounded-xl bg-[#F5F3FF] text-[#5B21B6] hover:bg-[#EDE9FE] text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <LayoutGrid className="w-4 h-4" />
            Browse All 31 Screens
          </button>

          <button
            onClick={() => navigate('profile')}
            className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors text-left"
          >
            <img
              src={user.avatarUrl}
              alt={user.fullName}
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-full object-cover border border-slate-200 shrink-0"
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[#111827] truncate">{user.fullName}</p>
              <p className="text-xs text-slate-500 truncate">
                @{user.username} · {user.plan.charAt(0).toUpperCase() + user.plan.slice(1)} Plan
              </p>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-[264px] flex flex-col min-w-0">
        {/* Top Bar (Desktop & Mobile) */}
        <header className="sticky top-0 z-20 h-[56px] lg:h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            {currentScreen !== 'home' ? (
              <button
                onClick={goBack}
                className="min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-colors shrink-0"
                aria-label="Go back"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            ) : (
              <div className="lg:hidden">
                <KevzpayLogo size="sm" />
              </div>
            )}

            <div className="min-w-0">
              <h1 className="text-base lg:text-lg font-bold text-[#111827] truncate">
                {currentScreen === 'home' ? 'Dashboard' : currentMeta?.title || 'Kevzpay'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              onClick={() => setDirectoryOpen(true)}
              className="lg:hidden px-3 py-2 rounded-xl bg-[#F5F3FF] text-[#5B21B6] text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              31 Screens
            </button>

            <button
              onClick={() => navigate('plans')}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5F3FF] text-[#5B21B6] hover:bg-[#EDE9FE] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Crown className="w-3.5 h-3.5" />
              {user.plan === 'free' ? 'Upgrade Plan' : `${user.plan.charAt(0).toUpperCase() + user.plan.slice(1)} Plan`}
            </button>

            <button
              onClick={() => navigate('notifications')}
              className="relative min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 transition-colors shrink-0"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#6D28D9] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              onClick={() => navigate('wallet')}
              className="hidden md:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#6D28D9] text-white hover:bg-[#5B21B6] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <CreditCard className="w-3.5 h-3.5" />
              Wallet
            </button>
          </div>
        </header>

        {/* Main Scrollable Canvas */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-24 lg:pb-10">
          {children}
        </main>
      </div>

      {/* Mobile Fixed 3-Tab Bottom Navigation (Home, Tasks, Profile) */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-[60px] bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-3 items-center"
        aria-label="Mobile bottom navigation"
      >
        <button
          onClick={() => navigate('home')}
          className={`h-full flex flex-col items-center justify-center gap-1 transition-colors ${
            isHomeTab ? 'text-[#6D28D9]' : 'text-slate-500'
          }`}
        >
          <Home className={`w-5 h-5 ${isHomeTab ? 'fill-[#6D28D9]/15' : ''}`} />
          <span className="text-[11px] font-semibold">Home</span>
        </button>

        <button
          onClick={() => navigate('tasks-social')}
          className={`h-full flex flex-col items-center justify-center gap-1 transition-colors ${
            isTasksTab ? 'text-[#6D28D9]' : 'text-slate-500'
          }`}
        >
          <Heart className={`w-5 h-5 ${isTasksTab ? 'fill-[#6D28D9] text-[#6D28D9]' : ''}`} />
          <span className="text-[11px] font-semibold">Tasks</span>
        </button>

        <button
          onClick={() => navigate('profile')}
          className={`h-full flex flex-col items-center justify-center gap-1 transition-colors ${
            isProfileTab ? 'text-[#6D28D9]' : 'text-slate-500'
          }`}
        >
          <User className={`w-5 h-5 ${isProfileTab ? 'fill-[#6D28D9]/15' : ''}`} />
          <span className="text-[11px] font-semibold">Profile</span>
        </button>
      </nav>

      {/* Subtle Security Footer on Desktop */}
      <div className="hidden" aria-hidden="true">
        <ShieldCheck />
      </div>

      {directoryDrawer}
    </div>
  );
};
