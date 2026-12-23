import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Terminal, Code2, ArrowRight, Server, Layers } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#07080d] text-slate-100">
      {/* Subtle animated background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.08, 1],
            opacity: [0.22, 0.34, 0.22],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-purple-600/25 blur-[130px]"
        />
        <motion.div
          animate={{
            scale: [1.05, 1, 1.05],
            opacity: [0.2, 0.32, 0.2],
          }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-blue-600/25 blur-[130px]"
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
      </div>

      {/* Top subtle workspace badge */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/60 px-3.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Ritik Tiwari • Dual-Persona Portfolio</span>
        </div>
        <span className="hidden text-xs font-mono-term text-slate-500 sm:inline">
          select --profile
        </span>
      </header>

      {/* Main Content */}
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="mb-12 text-center"
        >
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
            Welcome to Ritik&apos;s Digital Workspace
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-slate-400 sm:text-lg">
            Two different engineering paths. One passion for technology.
          </p>
        </motion.div>

        {/* Two Equal Prominent Career Cards */}
        <div className="grid w-full max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {/* LEFT SIDE: DEVOPS ENGINEER */}
          <motion.button
            type="button"
            onClick={() => navigate('/devops')}
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.99 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-purple-500/25 bg-[#0c0d14]/90 p-8 text-left shadow-2xl shadow-purple-950/20 backdrop-blur-xl transition-colors duration-300 hover:border-purple-400/60 focus:outline-none focus:ring-2 focus:ring-purple-500/50 sm:p-10"
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-emerald-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div>
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-purple-500/30 bg-purple-500/10 text-purple-300 transition-transform duration-300 group-hover:scale-105">
                  <Terminal className="h-6 w-6" />
                </div>
                <span className="font-mono-term rounded border border-purple-500/25 bg-purple-950/40 px-2.5 py-1 text-[11px] text-purple-300">
                  #!/bin/sysadmin
                </span>
              </div>

              <h2 className="font-mono-term text-2xl font-bold tracking-tight text-white sm:text-3xl">
                DEVOPS ENGINEER
              </h2>

              <p className="mt-3 font-mono-term text-xs leading-relaxed text-purple-200/80 sm:text-sm">
                Linux | Docker | Kubernetes | Jenkins | AWS
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Terminal-inspired infrastructure workspace covering Linux administration, containerization, CI/CD pipelines, and AWS EC2 deployments.
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-slate-800/80 pt-5">
              <span className="inline-flex items-center gap-2 font-mono-term text-xs text-emerald-400">
                <Server className="h-3.5 w-3.5" />
                <span>/devops</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-300 transition-transform duration-300 group-hover:translate-x-1">
                Enter Terminal
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </motion.button>

          {/* RIGHT SIDE: SOFTWARE DEVELOPER */}
          <motion.button
            type="button"
            onClick={() => navigate('/software-developer')}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.99 }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-blue-500/25 bg-[#0c0e17]/90 p-8 text-left shadow-2xl shadow-blue-950/20 backdrop-blur-xl transition-colors duration-300 hover:border-blue-400/60 focus:outline-none focus:ring-2 focus:ring-blue-500/50 sm:p-10"
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-purple-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div>
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-300 transition-transform duration-300 group-hover:scale-105">
                  <Code2 className="h-6 w-6" />
                </div>
                <span className="rounded-full border border-blue-500/25 bg-blue-950/40 px-3 py-1 text-[11px] font-medium text-blue-300">
                  Full Stack & AI
                </span>
              </div>

              <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                SOFTWARE DEVELOPER
              </h2>

              <p className="mt-3 text-xs font-medium tracking-wide text-blue-200/85 sm:text-sm">
                Full Stack | React | Node.js | Java | Web Development
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Modern engineering portfolio showcasing full-stack web applications, AI & OCR pipelines (EvalAI), REST APIs, and production software.
              </p>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-slate-800/80 pt-5">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-blue-400">
                <Layers className="h-3.5 w-3.5" />
                <span>/software-developer</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-300 transition-transform duration-300 group-hover:translate-x-1">
                Explore Portfolio
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </motion.button>
        </div>
      </main>

      {/* Small Footer */}
      <footer className="relative z-10 pb-6 text-center text-xs text-slate-500">
        Designed &amp; Built by Ritik Tiwari
      </footer>
    </div>
  );
}
