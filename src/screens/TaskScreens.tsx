import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Crown,
  ExternalLink,
  Lock,
  Upload,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PLAN_DEFINITIONS } from '../data/mockData';
import { formatNairaWhole, PlatformIcon } from '../components/KevzpayLogo';
import { PlanTier, ScreenId, TaskCategory } from '../types/kevzpay';

export const TaskListScreen: React.FC<{ initialCategory: TaskCategory | 'all' }> = ({
  initialCategory,
}) => {
  const {
    tasks,
    user,
    tasksCompletedToday,
    navigate,
    openTaskDetail,
  } = useApp();

  const [filter, setFilter] = useState<TaskCategory | 'all'>(initialCategory);
  const currentPlan = PLAN_DEFINITIONS.find((p) => p.id === user.plan)!;
  const planRank: Record<PlanTier, number> = { free: 0, pro: 1, premium: 2 };

  const tabs: { id: TaskCategory | 'all'; label: string; screen: ScreenId }[] = [
    { id: 'all', label: 'All Tasks', screen: 'tasks-social' },
    { id: 'social', label: 'Social Media', screen: 'tasks-social' },
    { id: 'apps', label: 'App Promotion', screen: 'tasks-apps' },
    { id: 'websites', label: 'Websites', screen: 'tasks-websites' },
    { id: 'whatsapp', label: 'WhatsApp Status', screen: 'tasks-whatsapp' },
    { id: 'other', label: 'Bonuses & Reviews', screen: 'tasks-social' },
  ];

  const filteredTasks = tasks.filter((t) => (filter === 'all' ? true : t.category === filter));

  return (
    <div className="space-y-5">
      {/* Daily Quota Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-[#111827]">Earn with Tasks</h2>
          <p className="text-xs text-slate-500">
            Daily task quota: <span className="font-semibold text-[#111827] tabular-nums">{tasksCompletedToday} / {currentPlan.dailyTaskLimit}</span> completed on {currentPlan.name}
          </p>
          <div className="w-full sm:w-72 h-2 bg-slate-100 rounded-full overflow-hidden mt-2">
            <div
              className="h-full bg-[#6D28D9] rounded-full transition-all"
              style={{
                width: `${Math.min(100, Math.round((tasksCompletedToday / currentPlan.dailyTaskLimit) * 100))}%`,
              }}
            />
          </div>
        </div>

        <button
          onClick={() => navigate('plans')}
          className="px-4 py-2.5 rounded-xl bg-[#F5F3FF] text-[#5B21B6] hover:bg-[#EDE9FE] text-xs font-bold flex items-center gap-2 whitespace-nowrap self-start sm:self-center"
        >
          <Crown className="w-4 h-4" />
          Upgrade Task Limit
        </button>
      </div>

      {/* Category Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              filter === tab.id
                ? 'bg-[#6D28D9] text-white'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-[#F5F3FF] hover:text-[#5B21B6]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filter === 'whatsapp' && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs sm:text-sm text-emerald-900">
          WhatsApp Status promotion tasks are open to <span className="font-bold">all subscription plans</span> (Free, Pro, and Premium). Keep your status active for 24 hours and submit proof to get rewarded.
        </div>
      )}

      {/* Task List */}
      <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
        {filteredTasks.map((task) => {
          const locked = planRank[user.plan] < planRank[task.minPlan];
          return (
            <button
              key={task.id}
              onClick={() => openTaskDetail(task.id)}
              className="w-full p-4 sm:p-5 flex items-center justify-between gap-4 text-left hover:bg-[#F6F5FB]/60 transition-colors"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <PlatformIcon platform={task.platform} className="w-11 h-11" />
                <div className="min-w-0">
                  <p className="text-sm sm:text-base font-bold text-[#111827] truncate">
                    {task.title}
                  </p>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{task.subtitle}</p>
                  <p className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-1.5">
                    <span>{task.estimatedMinutes} min</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {task.minPlan === 'free'
                        ? 'All plans'
                        : `${task.minPlan.charAt(0).toUpperCase() + task.minPlan.slice(1)} Plan`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        task.approvalStatus === 'approved'
                          ? 'text-emerald-600 font-semibold'
                          : task.approvalStatus === 'pending'
                            ? 'text-amber-600 font-semibold'
                            : locked
                              ? 'text-slate-400 font-medium'
                              : 'text-[#6D28D9] font-semibold'
                      }
                    >
                      {task.approvalStatus === 'approved'
                        ? 'Completed & Approved'
                        : task.approvalStatus === 'pending'
                          ? 'Submitted · Pending Approval'
                          : locked
                            ? `Requires ${task.minPlan.toUpperCase()}`
                            : 'Available'}
                    </span>
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-right flex flex-col items-end gap-1">
                <span className="px-3 py-1.5 rounded-xl bg-[#F5F3FF] text-[#5B21B6] font-bold text-xs sm:text-sm tabular-nums whitespace-nowrap">
                  +{formatNairaWhole(task.reward)}
                </span>
                {locked && <Lock className="w-3.5 h-3.5 text-slate-400" />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const TaskDetailScreen: React.FC = () => {
  const {
    tasks,
    selectedTaskId,
    user,
    submitTaskProof,
    navigate,
  } = useApp();

  const task = tasks.find((t) => t.id === selectedTaskId) || tasks[0];
  const [proof, setProof] = useState(task.submittedProof || '');
  const [screenshotName, setScreenshotName] = useState('');
  const [error, setError] = useState('');

  const planRank: Record<PlanTier, number> = { free: 0, pro: 1, premium: 2 };
  const isLocked = planRank[user.plan] < planRank[task.minPlan];
  const isDone = task.completionStatus !== 'available';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const finalProof = screenshotName ? `${proof} (Screenshot: ${screenshotName})` : proof;
    const res = submitTaskProof(task.id, finalProof);
    if (!res.ok) {
      setError(res.message);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <PlatformIcon platform={task.platform} className="w-12 h-12" />
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#111827]">{task.title}</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Est. {task.estimatedMinutes} mins · Eligibility:{' '}
                {task.minPlan === 'free' ? 'Free, Pro & Premium' : `${task.minPlan.toUpperCase()} Plan`}
              </p>
            </div>
          </div>

          <div className="text-right shrink-0">
            <p className="text-xs text-slate-500">Reward</p>
            <p className="text-xl font-bold text-[#6D28D9] tabular-nums">
              +{formatNairaWhole(task.reward)}
            </p>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4 space-y-3">
          <h3 className="text-sm font-bold text-[#111827]">Step-by-Step Instructions</h3>
          <ol className="space-y-2 text-sm text-slate-600 list-decimal list-inside">
            {task.instructions.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="border-t border-slate-100 pt-4 space-y-2">
          <h3 className="text-sm font-bold text-[#111827]">Task Requirements</h3>
          <ul className="space-y-1.5 text-xs text-slate-600">
            {task.requirements.map((req, i) => (
              <li key={i} className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#6D28D9] shrink-0" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        {task.platform === 'whatsapp' && (
          <div className="p-4 rounded-xl bg-[#F5F3FF] border border-[#DDD6FE] text-xs text-[#4C1D95] space-y-1">
            <p className="font-bold">Promotional Copy for WhatsApp Status:</p>
            <p>
              &ldquo;Earn daily rewards, top up airtime with cashback, and unlock weekly shopping vouchers on Kevzpay! Join using my code {user.referralCode}.&rdquo;
            </p>
          </div>
        )}

        <div className="flex items-center gap-3 pt-1">
          <a
            href="#launch-task"
            onClick={(e) => {
              e.preventDefault();
              if (!proof) setProof(`@${user.username}`);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F3FF] text-[#5B21B6] text-xs font-bold hover:bg-[#EDE9FE] transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Open Campaign Link & Pre-fill Handle
          </a>
        </div>
      </div>

      {/* Submission Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        {isLocked ? (
          <div className="text-center space-y-3 py-4">
            <Lock className="w-8 h-8 text-[#6D28D9] mx-auto" />
            <h3 className="text-base font-bold text-[#111827]">
              Upgrade to {task.minPlan.toUpperCase()} Plan to Unlock
            </h3>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              This higher-paying campaign is available to {task.minPlan.toUpperCase()} subscribers. Upgrade anytime to increase your daily limits and rewards.
            </p>
            <button
              onClick={() => navigate(task.minPlan === 'pro' ? 'pro-activation' : 'premium-upgrade')}
              className="px-6 py-3 rounded-xl bg-[#6D28D9] text-white font-bold text-sm hover:bg-[#5B21B6] transition-colors"
            >
              Upgrade Now
            </button>
          </div>
        ) : isDone ? (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
            {task.approvalStatus === 'approved' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            )}
            <div className="text-sm">
              <p className="font-bold text-[#111827]">
                {task.approvalStatus === 'approved'
                  ? 'Task Completed & Approved'
                  : 'Proof Submitted · Awaiting Verification'}
              </p>
              <p className="text-xs text-slate-600 mt-1">
                Submitted proof: <span className="font-mono">{task.submittedProof}</span>
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-base font-bold text-[#111827]">Submit Proof of Completion</h3>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {task.proofPrompt}
              </label>
              <input
                type="text"
                value={proof}
                onChange={(e) => setProof(e.target.value)}
                placeholder="Enter username, link, or confirmation code"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#6D28D9]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Optional Screenshot Proof
              </label>
              <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-dashed border-slate-300 text-xs font-medium text-slate-600 hover:border-[#6D28D9] hover:text-[#6D28D9] cursor-pointer transition-colors">
                <Upload className="w-4 h-4" />
                <span>{screenshotName ? `Attached: ${screenshotName}` : 'Attach screenshot image'}</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setScreenshotName(file.name);
                  }}
                />
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#6D28D9] text-white font-bold text-sm hover:bg-[#5B21B6] transition-colors"
            >
              Submit Proof & Claim +{formatNairaWhole(task.reward)}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const TaskCompleteScreen: React.FC = () => {
  const { tasks, lastCompletedTaskId, tasksCompletedToday, user, navigate } = useApp();
  const task = tasks.find((t) => t.id === lastCompletedTaskId) || tasks[0];
  const currentPlan = PLAN_DEFINITIONS.find((p) => p.id === user.plan)!;
  const approved = task.approvalStatus === 'approved';

  return (
    <div className="max-w-lg mx-auto bg-white rounded-3xl border border-slate-200 p-8 text-center space-y-6">
      <div
        className={`w-16 h-16 rounded-full mx-auto flex items-center justify-center ${
          approved ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
        }`}
      >
        {approved ? <CheckCircle2 className="w-9 h-9" /> : <Clock className="w-9 h-9" />}
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-[#111827]">
          {approved ? 'Task Completed & Rewarded!' : 'Proof Submitted Successfully'}
        </h2>
        <p className="text-sm text-slate-600">
          {approved
            ? `${formatNairaWhole(task.reward)} has been credited directly to your Kevzpay wallet.`
            : `${formatNairaWhole(task.reward)} is now in your Pending Rewards while our team verifies your proof.`}
        </p>
      </div>

      <div className="p-4 rounded-2xl bg-[#F6F5FB] border border-slate-200 text-xs text-slate-600 space-y-1.5">
        <div className="flex justify-between">
          <span>Task</span>
          <span className="font-semibold text-[#111827]">{task.title}</span>
        </div>
        <div className="flex justify-between">
          <span>Approval Status</span>
          <span className={`font-bold ${approved ? 'text-emerald-600' : 'text-amber-600'}`}>
            {approved ? 'Approved' : 'Pending Review'}
          </span>
        </div>
        <div className="flex justify-between">
          <span>Daily Quota Used</span>
          <span className="font-bold text-[#111827] tabular-nums">
            {tasksCompletedToday} / {currentPlan.dailyTaskLimit} tasks
          </span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => navigate('tasks-social')}
          className="flex-1 py-3 px-5 rounded-xl bg-[#6D28D9] text-white font-bold text-sm hover:bg-[#5B21B6] transition-colors"
        >
          Find More Tasks
        </button>
        <button
          onClick={() => navigate('home')}
          className="py-3 px-5 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition-colors"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
};
