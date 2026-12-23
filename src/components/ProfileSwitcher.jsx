import { Link } from 'react-router-dom';
import { ArrowLeftRight, Home, Terminal, Code2 } from 'lucide-react';

export default function ProfileSwitcher({ currentProfile, variant = 'modern' }) {
  const isDevOps = currentProfile === 'devops';
  const targetRoute = isDevOps ? '/software-developer' : '/devops';
  const targetLabel = isDevOps ? 'Switch to Software Developer' : 'Switch to DevOps Engineer';

  if (variant === 'terminal') {
    return (
      <div className="flex flex-wrap items-center gap-2 font-mono-term text-xs">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 rounded border border-purple-500/30 bg-purple-950/20 px-2.5 py-1.5 text-purple-200 transition hover:border-purple-400/70 hover:bg-purple-900/30"
          title="Return to Choose Profile"
        >
          <Home className="h-3.5 w-3.5 text-purple-400" />
          <span>~/home</span>
        </Link>
        <Link
          to={targetRoute}
          className="inline-flex items-center gap-1.5 rounded border border-sky-500/35 bg-sky-950/25 px-2.5 py-1.5 text-sky-200 transition hover:border-sky-400/70 hover:bg-sky-900/35"
        >
          <Code2 className="h-3.5 w-3.5 text-sky-400" />
          <span>{targetLabel}</span>
          <ArrowLeftRight className="h-3 w-3 text-sky-400" />
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/70 bg-slate-900/70 px-3 py-1.5 text-slate-300 transition hover:border-slate-500 hover:text-white"
        title="Return to Choose Profile"
      >
        <Home className="h-3.5 w-3.5 text-indigo-400" />
        <span>Choose Profile</span>
      </Link>
      <Link
        to={targetRoute}
        className="inline-flex items-center gap-1.5 rounded-lg border border-purple-500/40 bg-purple-500/10 px-3 py-1.5 text-purple-200 transition hover:border-purple-400 hover:bg-purple-500/20"
      >
        <Terminal className="h-3.5 w-3.5 text-purple-400" />
        <span>{targetLabel}</span>
        <ArrowLeftRight className="h-3 w-3 text-purple-400" />
      </Link>
    </div>
  );
}
