import React from 'react';
import { TaskPlatform } from '../types/kevzpay';

export const KevzpayLogo: React.FC<{ size?: 'sm' | 'md' | 'lg'; light?: boolean }> = ({
  size = 'md',
  light = false,
}) => {
  const iconDim = size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-16 h-16' : 'w-9 h-9';
  const textClass =
    size === 'sm'
      ? 'text-lg font-bold tracking-tight'
      : size === 'lg'
        ? 'text-3xl font-bold tracking-tight'
        : 'text-xl font-bold tracking-tight';

  return (
    <div className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDim} shrink-0 drop-shadow-sm`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="kevzpayGrad" x1="6" y1="4" x2="58" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="55%" stopColor="#6D28D9" />
            <stop offset="100%" stopColor="#4C1D95" />
          </linearGradient>
          <linearGradient id="kevzpayRibbon" x1="20" y1="14" x2="48" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#EDE9FE" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#kevzpayGrad)" />
        <rect
          x="3"
          y="3"
          width="58"
          height="58"
          rx="15"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.5"
        />
        <path
          d="M20 16C20 14.8954 20.8954 14 22 14H26.5C27.6046 14 28.5 14.8954 28.5 16V29.2L41.2 15.1C41.9 14.3 42.9 14 43.9 14H47.6C49.2 14 50.1 15.9 49 17.1L35.4 31.8L49.4 46.8C50.5 48 49.6 50 48 50H43.6C42.5 50 41.5 49.5 40.8 48.7L28.5 35.1V48C28.5 49.1046 27.6046 50 26.5 50H22C20.8954 50 20 49.1046 20 48V16Z"
          fill="url(#kevzpayRibbon)"
        />
        <circle cx="47" cy="18" r="4" fill="#FBBF24" />
      </svg>
      <span className={`${textClass} ${light ? 'text-white' : 'text-[#111827]'}`}>
        Kevz<span className={light ? 'text-[#DDD6FE]' : 'text-[#6D28D9]'}>pay</span>
      </span>
    </div>
  );
};

export const PlatformIcon: React.FC<{ platform: TaskPlatform; className?: string }> = ({
  platform,
  className = 'w-10 h-10',
}) => {
  switch (platform) {
    case 'youtube':
      return (
        <div className={`${className} rounded-xl bg-red-50 border border-red-100 flex items-center justify-center shrink-0`}>
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <rect x="2" y="5" width="20" height="14" rx="4" fill="#DC2626" />
            <path d="M10 9L15.5 12L10 15V9Z" fill="#FFFFFF" />
          </svg>
        </div>
      );
    case 'facebook':
      return (
        <div className={`${className} rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0`}>
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <circle cx="12" cy="12" r="10" fill="#1877F2" />
            <path
              d="M13.5 19V12.8H15.6L15.9 10.4H13.5V8.9C13.5 8.2 13.7 7.7 14.7 7.7H16V5.6C15.8 5.6 15 5.5 14.1 5.5C12.2 5.5 10.9 6.7 10.9 8.8V10.4H8.8V12.8H10.9V19H13.5Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      );
    case 'tiktok':
      return (
        <div className={`${className} rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0`}>
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <path
              d="M14.5 4V14.2C14.5 16.3 12.8 18 10.7 18C8.6 18 7 16.3 7 14.2C7 12.2 8.6 10.5 10.6 10.4V13C9.9 13.1 9.4 13.6 9.4 14.2C9.4 15 10 15.6 10.8 15.6C11.6 15.6 12.2 15 12.2 14.2V4H14.5Z"
              fill="#111827"
            />
            <path d="M14.5 6.8C15.7 8.1 17.3 8.8 19 8.9V6.5C17.4 6.4 15.8 5.4 14.5 4V6.8Z" fill="#EC4899" />
          </svg>
        </div>
      );
    case 'instagram':
      return (
        <div className={`${className} rounded-xl bg-pink-50 border border-pink-100 flex items-center justify-center shrink-0`}>
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <defs>
              <linearGradient id="igGrad" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F59E0B" />
                <stop offset="0.5" stopColor="#EC4899" />
                <stop offset="1" stopColor="#7C3AED" />
              </linearGradient>
            </defs>
            <rect x="3" y="3" width="18" height="18" rx="5" stroke="url(#igGrad)" strokeWidth="2" />
            <circle cx="12" cy="12" r="4" stroke="url(#igGrad)" strokeWidth="2" />
            <circle cx="17.2" cy="6.8" r="1.2" fill="#EC4899" />
          </svg>
        </div>
      );
    case 'x':
      return (
        <div className={`${className} rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0`}>
          <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
            <path
              d="M4 4L10.6 12.8L4 20H5.9L11.4 13.9L15.9 20H20L13 10.7L19.1 4H17.2L12.1 9.6L8 4H4Z"
              fill="#111827"
            />
          </svg>
        </div>
      );
    case 'telegram':
      return (
        <div className={`${className} rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0`}>
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <circle cx="12" cy="12" r="10" fill="#0EA5E9" />
            <path d="M16.8 8.2L7.1 12L10.2 13.2L15.1 9.9L11.4 13.8L14.9 16.4L16.8 8.2Z" fill="#FFFFFF" />
          </svg>
        </div>
      );
    case 'whatsapp':
      return (
        <div className={`${className} rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0`}>
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <circle cx="12" cy="12" r="9.5" fill="#16A34A" />
            <path
              d="M9.4 8.5C9.1 8.5 8.6 8.8 8.5 9.4C8.4 10.2 8.7 11.7 10.2 13.3C11.7 14.9 13.2 15.3 14.1 15.2C14.7 15.1 15.2 14.6 15.3 14.2C15.4 13.8 15.2 13.6 14.8 13.4L13.7 12.9C13.4 12.8 13.1 12.9 12.9 13.1L12.5 13.5C11.8 13.2 11 12.4 10.7 11.7L11.1 11.3C11.3 11.1 11.4 10.8 11.3 10.5L10.8 9.3C10.6 8.8 10.3 8.5 9.9 8.5H9.4Z"
              fill="#FFFFFF"
            />
          </svg>
        </div>
      );
    case 'playstore':
      return (
        <div className={`${className} rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0`}>
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <path d="M5 3.8L14.5 12L5 20.2V3.8Z" fill="#10B981" />
            <path d="M14.5 12L17.8 9.2L7 3.2L14.5 12Z" fill="#3B82F6" />
            <path d="M14.5 12L7 20.8L17.8 14.8L14.5 12Z" fill="#F59E0B" />
            <path d="M17.8 9.2L20.2 10.6C21 11.1 21 12.9 20.2 13.4L17.8 14.8L14.5 12L17.8 9.2Z" fill="#EF4444" />
          </svg>
        </div>
      );
    case 'appstore':
      return (
        <div className={`${className} rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0`}>
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="5" fill="#0284C7" />
            <path d="M12 6.8L7.2 15.6M12 6.8L16.8 15.6M8.3 13.6H15.7" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'web':
      return (
        <div className={`${className} rounded-xl bg-violet-50 border border-violet-100 flex items-center justify-center shrink-0`}>
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <circle cx="12" cy="12" r="8.5" stroke="#6D28D9" strokeWidth="1.8" />
            <ellipse cx="12" cy="12" rx="4" ry="8.5" stroke="#6D28D9" strokeWidth="1.5" />
            <path d="M3.8 12H20.2" stroke="#6D28D9" strokeWidth="1.5" />
          </svg>
        </div>
      );
    default:
      return (
        <div className={`${className} rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0`}>
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
            <path d="M12 3L14.6 8.3L20.5 9.1L16.2 13.2L17.2 19L12 16.3L6.8 19L7.8 13.2L3.5 9.1L9.4 8.3L12 3Z" fill="#D97706" />
          </svg>
        </div>
      );
  }
};

export const formatNaira = (value: number): string => {
  return `₦${value.toLocaleString('en-NG', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

export const formatNairaWhole = (value: number): string => {
  return `₦${value.toLocaleString('en-NG')}`;
};
