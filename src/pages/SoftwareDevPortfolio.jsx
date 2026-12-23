import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Rocket,
  Sparkles,
  Briefcase,
  Award,
  Layers,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Compass,
} from 'lucide-react';
import { softwareDevData } from '../data/softwareDevData';
import { sharedProfile } from '../data/sharedData';
import ProfileSwitcher from '../components/ProfileSwitcher';

export default function SoftwareDevPortfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formNotice, setFormNotice] = useState('');

  useEffect(() => {
    document.title = 'Ritik Tiwari | Software Developer & AI Engineer Portfolio';
  }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Software Engineering Inquiry from ${contactForm.name}`);
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\nMessage:\n${contactForm.message}`
    );
    window.location.href = `mailto:${sharedProfile.email}?subject=${subject}&body=${body}`;
    setFormNotice('Opening your email client with the pre-filled message...');
    setTimeout(() => setFormNotice(''), 4000);
  };

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Journey', href: '#journey' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-[#0a0c13] text-slate-200 dev-grid-bg">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0a0c13]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a
            href="#top"
            className="font-display flex items-center gap-2 text-base font-bold tracking-tight text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-white">
              <Code2 className="h-4 w-4" />
            </span>
            <span>{softwareDevData.navBrand}</span>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-medium text-slate-400 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition hover:text-blue-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <ProfileSwitcher currentProfile="software-developer" variant="modern" />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-lg border border-slate-700 p-1.5 text-slate-300 md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-800 bg-[#0d101a] px-4 py-4 md:hidden">
            <nav className="mb-4 flex flex-col gap-3 text-sm text-slate-300">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-blue-400"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <ProfileSwitcher currentProfile="software-developer" variant="modern" />
          </div>
        )}
      </header>

      <main id="top" className="mx-auto max-w-6xl space-y-24 px-4 py-12 sm:px-6 lg:py-16">
        {/* HERO SECTION */}
        <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="mb-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-medium text-blue-300">
              <Rocket className="h-3.5 w-3.5 text-blue-400" />
              <span>{softwareDevData.hero.badge}</span>
              <span className="text-slate-600">•</span>
              <span className="text-emerald-400">{softwareDevData.hero.status}</span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {softwareDevData.hero.greeting}
            </h1>

            <div className="mt-4 flex flex-wrap gap-2">
              {softwareDevData.hero.rolePills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-lg border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-200 sm:text-sm"
                >
                  {pill}
                </span>
              ))}
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {softwareDevData.hero.bio}
            </p>
            <p className="mt-3 text-sm font-medium text-blue-300">
              {softwareDevData.hero.subTagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#featured-project"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:brightness-110"
              >
                <Sparkles className="h-4 w-4" />
                View EvalAI
              </a>
              <a
                href={softwareDevData.hero.resumeUrl}
                download={softwareDevData.hero.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-blue-400/60 hover:text-white"
              >
                <Download className="h-4 w-4 text-blue-400" />
                Resume
              </a>
              <a
                href={sharedProfile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-sm text-slate-300 transition hover:border-slate-600 hover:text-white"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={sharedProfile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-2.5 text-sm text-slate-300 transition hover:border-blue-500/50 hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-blue-400" />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex justify-center lg:col-span-5"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-600/25 via-purple-600/20 to-transparent blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-slate-700/70 bg-[#111420] p-3 shadow-2xl">
                <img
                  src={sharedProfile.portraitUrl}
                  alt="Ritik Tiwari - Portrait"
                  className="h-72 w-72 rounded-2xl object-cover sm:h-80 sm:w-80"
                />
                <div className="mt-3 flex items-center justify-between px-2 pb-1 text-xs text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-blue-400" />
                    {sharedProfile.shortLocation}
                  </span>
                  <span className="text-emerald-400">Open to Internships</span>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ABOUT & EXPERIENCE HIGHLIGHTS */}
        <section id="about" className="scroll-mt-24 space-y-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              About Me
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
              Engineering Intelligent &amp; Scalable Web Systems
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="rounded-2xl border border-slate-800 bg-[#10131e]/90 p-6 sm:p-8 lg:col-span-7">
              <p className="text-base leading-relaxed text-slate-300">
                {softwareDevData.about.bio}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {softwareDevData.about.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-slate-800 bg-[#0b0d15] p-4"
                  >
                    <h3 className="flex items-center gap-2 text-sm font-semibold text-white">
                      <Briefcase className="h-4 w-4 text-purple-400" />
                      {item.title}
                    </h3>
                    <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-400">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="text-blue-400">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-800 bg-[#10131e]/90 p-6 sm:p-8 lg:col-span-5">
              <div className="space-y-4">
                <h3 className="font-display text-lg font-semibold text-white">
                  Profile &amp; Education
                </h3>
                <div className="space-y-2.5 text-sm text-slate-300">
                  <p className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-blue-400" />
                    <a href={`mailto:${sharedProfile.email}`} className="hover:text-blue-300">
                      {sharedProfile.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-purple-400" />
                    <span>{sharedProfile.shortLocation}</span>
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3.5 text-xs font-medium text-emerald-300">
                  {softwareDevData.about.availability}
                </div>
              </div>

              <div className="border-t border-slate-800 pt-5">
                <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Education
                </h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  {softwareDevData.about.education.map((edu) => (
                    <li key={edu} className="flex items-start gap-2">
                      <span className="text-blue-400">▸</span>
                      <span>{edu}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS & CURRENT FOCUS */}
        <section id="skills" className="scroll-mt-24 space-y-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Technical Stack
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
              Skills &amp; Core Technologies
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {softwareDevData.skills.map((group) => (
              <div
                key={group.index}
                className="rounded-2xl border border-slate-800 bg-[#10131e] p-6 transition hover:border-blue-500/40"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono-term text-xs font-semibold text-blue-400">
                    // {group.index}
                  </span>
                </div>
                <h3 className="font-display mb-4 text-base font-bold text-white">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-700/80 bg-[#0a0c14] px-2.5 py-1 text-xs text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Current Focus */}
          <div className="rounded-2xl border border-purple-500/25 bg-gradient-to-br from-[#111322] to-[#0c0e17] p-6 sm:p-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="font-display flex items-center gap-2 text-lg font-bold text-white">
                  <Compass className="h-5 w-5 text-purple-400" />
                  Current Focus
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {softwareDevData.currentFocus.intro}
                </p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {softwareDevData.currentFocus.items.map((focus) => (
                <div
                  key={focus.name}
                  className="rounded-xl border border-slate-800 bg-[#0a0c14]/90 p-3.5"
                >
                  <p className="text-sm font-semibold text-blue-300">{focus.name}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{focus.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="scroll-mt-24 space-y-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Portfolio Work
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
              Featured System &amp; Core Projects
            </h2>
          </div>

          {/* Featured Project: EvalAI */}
          <div
            id="featured-project"
            className="scroll-mt-24 overflow-hidden rounded-3xl border border-blue-500/30 bg-[#101320] shadow-2xl shadow-blue-950/20"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="p-6 sm:p-8 lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/35 bg-purple-500/10 px-3 py-1 text-xs font-semibold text-purple-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  FEATURED SYSTEM
                </span>

                <h3 className="font-display mt-4 text-2xl font-bold text-white sm:text-3xl">
                  {softwareDevData.featuredProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-blue-300">
                  {softwareDevData.featuredProject.tagline}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {softwareDevData.featuredProject.overview}
                </p>

                {/* Pipeline */}
                <div className="mt-5">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Architecture Pipeline
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {softwareDevData.featuredProject.pipeline.map((step, idx) => (
                      <div key={step} className="flex items-center gap-1.5">
                        <span className="rounded-md border border-slate-700 bg-[#0a0c14] px-2.5 py-1 text-xs font-medium text-slate-200">
                          {step}
                        </span>
                        {idx < softwareDevData.featuredProject.pipeline.length - 1 && (
                          <ArrowRight className="h-3.5 w-3.5 text-blue-400" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Impact */}
                <div className="mt-5 rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3.5 text-xs leading-relaxed text-emerald-200 sm:text-sm">
                  <strong>Impact:</strong> {softwareDevData.featuredProject.impact}
                </div>

                {/* Core Features */}
                <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {softwareDevData.featuredProject.features.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-1.5 text-xs text-slate-300"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-blue-400" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Tech */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {softwareDevData.featuredProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 text-[11px] font-medium text-blue-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={softwareDevData.featuredProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500 sm:text-sm"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </a>
                  <a
                    href={softwareDevData.featuredProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-medium text-slate-200 transition hover:border-slate-500 sm:text-sm"
                  >
                    <Github className="h-4 w-4" />
                    GitHub Profile
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between border-t border-slate-800 bg-[#0b0d16] p-6 lg:col-span-5 lg:border-l lg:border-t-0">
                <div className="overflow-hidden rounded-2xl border border-slate-800 bg-black">
                  <img
                    src={softwareDevData.featuredProject.image}
                    alt="EvalAI Platform Dashboard"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="mt-3 text-center font-mono-term text-[11px] tracking-wider text-slate-500">
                  {softwareDevData.featuredProject.caption}
                </p>
              </div>
            </div>
          </div>

          {/* All 9 Core Systems */}
          <div>
            <h3 className="font-display mb-5 flex items-center gap-2 text-lg font-bold text-white">
              <Layers className="h-5 w-5 text-purple-400" />
              Deployed Core Systems ({softwareDevData.projects.length} Projects)
            </h3>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {softwareDevData.projects.map((project) => (
                <article
                  key={project.code}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#10131e] p-6 transition hover:-translate-y-1 hover:border-blue-500/45"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between text-xs">
                      <span className="font-mono-term text-slate-500">{project.code}</span>
                      <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-2.5 py-0.5 text-[11px] font-medium text-purple-200">
                        {project.category}
                      </span>
                    </div>

                    <h4 className="font-display text-lg font-bold text-white">{project.title}</h4>
                    <p className="mt-0.5 text-xs font-medium text-blue-300">
                      {project.projectType} • {project.role}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-400">
                      {project.problemSolved}
                    </p>
                  </div>

                  <div className="mt-5 space-y-4 border-t border-slate-800/80 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-slate-700/80 bg-[#0a0c14] px-2 py-0.5 text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 text-xs font-medium">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-blue-400 hover:text-blue-300"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live Project
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-slate-300 hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TECH JOURNEY */}
        <section id="journey" className="scroll-mt-24 space-y-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Timeline
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
              Engineering Journey
            </h2>
          </div>

          <div className="space-y-4 border-l-2 border-blue-500/30 pl-6">
            {softwareDevData.journey.map((step) => (
              <div
                key={step.period}
                className="relative rounded-2xl border border-slate-800 bg-[#10131e] p-5"
              >
                <span className="absolute -left-[31px] top-6 h-3 w-3 rounded-full border-2 border-blue-400 bg-[#0a0c13]" />
                <span className="font-mono-term text-xs font-semibold text-blue-400">
                  {step.period}
                </span>
                <h3 className="font-display mt-1 text-base font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS & CERTIFICATIONS */}
        <section id="achievements" className="scroll-mt-24 space-y-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
              Credentials &amp; Milestones
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-white sm:text-3xl">
              Achievements &amp; Certifications
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {softwareDevData.achievements.map((item) => (
              <div
                key={item.index}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#10131e] p-6"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono-term text-xs text-purple-300">
                      // {item.index}. {item.tag}
                    </span>
                    <Award className="h-4 w-4 text-blue-400" />
                  </div>
                  <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-slate-800/80 pt-3 font-mono-term text-xs text-emerald-400">
                  {item.meta}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="scroll-mt-24">
          <div className="grid grid-cols-1 gap-6 rounded-3xl border border-slate-800 bg-[#10131e] p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                Connect
              </p>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {softwareDevData.contact.heading}
              </h2>
              <p className="text-sm leading-relaxed text-slate-400">
                {softwareDevData.contact.subheading}
              </p>
              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-3 text-xs font-medium text-emerald-300">
                {softwareDevData.contact.openFor}
              </div>

              <div className="space-y-2.5 pt-2 text-sm text-slate-300">
                <a
                  href={`mailto:${sharedProfile.email}`}
                  className="flex items-center gap-2.5 hover:text-blue-300"
                >
                  <Mail className="h-4 w-4 text-blue-400" />
                  {sharedProfile.email}
                </a>
                <a
                  href={sharedProfile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 hover:text-white"
                >
                  <Github className="h-4 w-4 text-slate-400" />
                  {sharedProfile.githubHandle}
                </a>
                <a
                  href={sharedProfile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 hover:text-blue-300"
                >
                  <Linkedin className="h-4 w-4 text-blue-400" />
                  {sharedProfile.linkedinHandle}
                </a>
              </div>

              <a
                href={softwareDevData.hero.resumeUrl}
                download={softwareDevData.hero.resumeFileName}
                className="mt-2 inline-flex items-center gap-2 rounded-xl border border-blue-500/40 bg-blue-500/10 px-4 py-2.5 text-xs font-semibold text-blue-200 transition hover:bg-blue-500/20"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>

            <form onSubmit={handleContactSubmit} className="space-y-4 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-400">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-slate-800 bg-[#0a0c14] px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:border-blue-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-400">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="Your email"
                    className="w-full rounded-xl border border-slate-800 bg-[#0a0c14] px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-400">
                  Your Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Message..."
                  className="w-full rounded-xl border border-slate-800 bg-[#0a0c14] px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:border-blue-500 focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  <Mail className="h-4 w-4" />
                  Send Message
                </button>
                {formNotice && <span className="text-xs text-emerald-400">{formNotice}</span>}
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="mt-16 border-t border-slate-800/80 bg-[#07080d] py-6 text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
          <span>© 2026 Ritik Tiwari • Software Developer Portfolio</span>
          <ProfileSwitcher currentProfile="software-developer" variant="modern" />
        </div>
      </footer>
    </div>
  );
}
