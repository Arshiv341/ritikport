import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Terminal,
  Download,
  Mail,
  Github,
  Linkedin,
  ExternalLink,
  Copy,
  Check,
  Server,
  ShieldCheck,
  Award,
  GraduationCap,
  Briefcase,
  FolderGit2,
  Cpu,
  Phone,
  MapPin,
  Menu,
  X,
} from 'lucide-react';
import { devopsData } from '../data/devopsData';
import { sharedProfile } from '../data/sharedData';
import ProfileSwitcher from '../components/ProfileSwitcher';

export default function DevOpsPortfolio() {
  const [typedCmd, setTypedCmd] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [formNotice, setFormNotice] = useState('');

  const fullCmd = devopsData.hero.command;

  useEffect(() => {
    document.title = 'Ritik Tiwari | DevOps Engineer Portfolio';
    let index = 0;
    setTypedCmd('');
    const timer = setInterval(() => {
      index += 1;
      setTypedCmd(fullCmd.slice(0, index));
      if (index >= fullCmd.length) {
        clearInterval(timer);
      }
    }, 28);
    return () => clearInterval(timer);
  }, [fullCmd]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(sharedProfile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`DevOps Opportunity / Inquiry from ${contactForm.name}`);
    const body = encodeURIComponent(
      `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\nMessage:\n${contactForm.message}`
    );
    window.location.href = `mailto:${sharedProfile.email}?subject=${subject}&body=${body}`;
    setFormNotice('Opening your default mail client with the pre-filled message...');
    setTimeout(() => setFormNotice(''), 4000);
  };

  const navLinks = [
    { label: 'about.man', href: '#about' },
    { label: 'skills', href: '#skills' },
    { label: 'projects', href: '#projects' },
    { label: 'experience', href: '#experience' },
    { label: 'contact', href: '#contact' },
  ];

  return (
    <div className="min-h-screen bg-[#08090e] text-slate-200 terminal-grid-bg">
      {/* Top Terminal Navigation */}
      <header className="sticky top-0 z-40 border-b border-purple-500/20 bg-[#08090e]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a
            href="#top"
            className="font-mono-term flex items-center gap-2 text-sm font-semibold text-purple-300 hover:text-purple-200"
          >
            <Terminal className="h-4 w-4 text-emerald-400" />
            <span>{devopsData.navBrand}</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-6 font-mono-term text-xs md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-400 transition hover:text-purple-300"
              >
                <span className="text-purple-500/70">./</span>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <ProfileSwitcher currentProfile="devops" variant="terminal" />
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded border border-purple-500/30 p-1.5 text-purple-300 md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-purple-500/20 bg-[#0b0c13] px-4 py-4 md:hidden">
            <nav className="mb-4 flex flex-col gap-3 font-mono-term text-xs">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-slate-300 hover:text-purple-300"
                >
                  <span className="text-purple-500">$ cd </span>
                  {link.label}
                </a>
              ))}
            </nav>
            <ProfileSwitcher currentProfile="devops" variant="terminal" />
          </div>
        )}
      </header>

      <main id="top" className="mx-auto max-w-6xl space-y-24 px-4 py-12 sm:px-6 lg:py-16">
        {/* HERO SECTION + NEOFETCH CARD */}
        <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded border border-emerald-500/30 bg-emerald-950/20 px-3 py-1 font-mono-term text-xs text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>status: available_for_devops_cloud_roles</span>
            </div>

            <h1 className="font-mono-term text-3xl font-bold tracking-tight text-white sm:text-5xl">
              <span className="text-purple-400">#!/bin/</span> sysadmin
            </h1>

            {/* Animated Terminal Command */}
            <div className="mt-5 rounded-lg border border-purple-500/25 bg-[#0d0f17] px-4 py-3 font-mono-term text-xs sm:text-sm">
              <span className="text-sky-400">{typedCmd}</span>
              <span className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-purple-400 align-middle" />
            </div>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {devopsData.hero.tagline}
            </p>

            {/* Hero Action Buttons */}
            <div className="mt-8 flex flex-wrap gap-3 font-mono-term text-xs sm:text-sm">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md bg-purple-600 px-5 py-2.5 font-semibold text-white transition hover:bg-purple-500"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-md border border-purple-500/40 bg-purple-950/30 px-5 py-2.5 font-medium text-purple-200 transition hover:border-purple-400 hover:bg-purple-900/40"
              >
                <FolderGit2 className="h-4 w-4 text-purple-400" />
                View Projects
              </a>
              <a
                href={devopsData.hero.resumeUrl}
                download={devopsData.hero.resumeFileName}
                className="inline-flex items-center gap-2 rounded-md border border-emerald-500/40 bg-emerald-950/20 px-5 py-2.5 font-medium text-emerald-300 transition hover:border-emerald-400 hover:bg-emerald-900/30"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </motion.div>

          {/* Terminal Information Card (Neofetch-inspired) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden rounded-xl border border-purple-500/30 bg-[#0b0d14] shadow-2xl shadow-purple-950/20">
              {/* Terminal Window Bar */}
              <div className="flex items-center justify-between border-b border-purple-500/20 bg-[#11131e] px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono-term text-[11px] text-slate-400">
                  neofetch --profile
                </span>
                <Server className="h-3.5 w-3.5 text-purple-400" />
              </div>

              <div className="p-5 font-mono-term text-xs sm:text-[13px]">
                <div className="mb-3 flex items-center gap-2 text-purple-300">
                  <span className="text-emerald-400">$</span>
                  <span>neofetch</span>
                </div>

                <div className="mb-4 border-b border-dashed border-slate-800 pb-3">
                  <p className="font-semibold text-purple-300">{devopsData.neofetch.host}</p>
                  <p className="text-[11px] text-slate-500">------------------------</p>
                </div>

                <dl className="space-y-2">
                  {devopsData.neofetch.fields.map((item) => (
                    <div key={item.key} className="flex flex-wrap gap-x-2">
                      <dt className="min-w-[125px] text-sky-400">{item.key}:</dt>
                      <dd className="text-slate-200">{item.value}</dd>
                    </div>
                  ))}
                </dl>

                {/* Terminal color palette bar */}
                <div className="mt-5 flex items-center gap-1.5 pt-2">
                  <span className="h-3 w-5 rounded-sm bg-purple-500" />
                  <span className="h-3 w-5 rounded-sm bg-purple-300" />
                  <span className="h-3 w-5 rounded-sm bg-sky-400" />
                  <span className="h-3 w-5 rounded-sm bg-emerald-400" />
                  <span className="h-3 w-5 rounded-sm bg-slate-600" />
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ABOUT SECTION (about.man) */}
        <section id="about" className="scroll-mt-24">
          <div className="mb-6 flex items-center gap-3 font-mono-term">
            <span className="text-emerald-400">$</span>
            <h2 className="text-xl font-bold text-white sm:text-2xl">about.man</h2>
            <span className="h-px flex-1 bg-purple-500/20" />
          </div>

          <div className="rounded-xl border border-purple-500/25 bg-[#0c0e16]/90 p-6 sm:p-8">
            <p className="mb-4 font-mono-term text-xs text-purple-300">
              {devopsData.about.command}
            </p>
            <p className="text-base leading-relaxed text-slate-200">{devopsData.about.summary}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {devopsData.about.details}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {devopsData.about.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-lg border border-slate-800/90 bg-[#090a10] p-3.5 text-xs text-slate-300 sm:text-sm"
                >
                  <span className="font-mono-term text-emerald-400">&gt;</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="scroll-mt-24">
          <div className="mb-6 flex items-center gap-3 font-mono-term">
            <span className="text-emerald-400">$</span>
            <h2 className="text-xl font-bold text-white sm:text-2xl">skills --list</h2>
            <span className="h-px flex-1 bg-purple-500/20" />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {devopsData.skills.primary.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-purple-500/20 bg-[#0c0e16] p-5 transition hover:border-purple-400/50"
              >
                <h3 className="mb-3 flex items-center gap-2 font-mono-term text-sm font-semibold text-purple-300">
                  <Cpu className="h-4 w-4 text-sky-400" />
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded border border-slate-700/80 bg-[#121521] px-2.5 py-1 font-mono-term text-xs text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* Secondary Development Skills */}
            <div className="rounded-xl border border-sky-500/25 bg-[#0c0e16] p-5 transition hover:border-sky-400/50">
              <h3 className="mb-3 flex items-center gap-2 font-mono-term text-sm font-semibold text-sky-300">
                <Terminal className="h-4 w-4 text-emerald-400" />
                {devopsData.skills.secondary.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {devopsData.skills.secondary.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-sky-500/20 bg-sky-950/20 px-2.5 py-1 font-mono-term text-xs text-sky-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="scroll-mt-24">
          <div className="mb-6 flex items-center gap-3 font-mono-term">
            <span className="text-emerald-400">$</span>
            <h2 className="text-xl font-bold text-white sm:text-2xl">projects --deployed</h2>
            <span className="h-px flex-1 bg-purple-500/20" />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {devopsData.projects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-xl border border-purple-500/25 bg-[#0c0e16] p-6 transition hover:border-purple-400/60"
              >
                <div>
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded px-2.5 py-0.5 font-mono-term text-[11px] font-semibold ${
                        project.isLab
                          ? 'border border-amber-500/40 bg-amber-950/30 text-amber-300'
                          : 'border border-emerald-500/30 bg-emerald-950/25 text-emerald-300'
                      }`}
                    >
                      {project.badge}
                    </span>
                    <div className="flex items-center gap-3 font-mono-term text-xs">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-slate-300 hover:text-purple-300"
                        >
                          <Github className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-sky-300 hover:text-sky-200"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          Live
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="font-mono-term text-lg font-bold text-white">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                  {project.screenshot && (
                    <div className="mt-4 overflow-hidden rounded-lg border border-purple-500/25 bg-black">
                      <img
                        src={project.screenshot}
                        alt={`${project.title} screenshot`}
                        className="h-44 w-full object-cover object-top"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {project.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="font-mono-term text-purple-400">▸</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-purple-500/25 bg-purple-950/25 px-2 py-0.5 font-mono-term text-[11px] text-purple-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EXPERIENCE, EDUCATION & CERTIFICATIONS */}
        <section id="experience" className="scroll-mt-24 space-y-12">
          <div>
            <div className="mb-6 flex items-center gap-3 font-mono-term">
              <span className="text-emerald-400">$</span>
              <h2 className="text-xl font-bold text-white sm:text-2xl">experience --log</h2>
              <span className="h-px flex-1 bg-purple-500/20" />
            </div>

            {devopsData.experience.map((exp) => (
              <div
                key={exp.role}
                className="rounded-xl border border-purple-500/25 bg-[#0c0e16] p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Briefcase className="h-5 w-5 text-purple-400" />
                    <h3 className="font-mono-term text-base font-bold text-white sm:text-lg">
                      {exp.role}
                    </h3>
                  </div>
                  <span className="rounded border border-emerald-500/30 bg-emerald-950/25 px-2.5 py-1 font-mono-term text-xs text-emerald-300">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 font-mono-term text-xs text-sky-300">{exp.organization}</p>

                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {exp.responsibilities.map((resp) => (
                    <li key={resp} className="flex items-start gap-2.5">
                      <span className="font-mono-term text-emerald-400">$</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education & Certifications */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-purple-500/20 bg-[#0c0e16] p-6">
              <h3 className="mb-4 flex items-center gap-2 font-mono-term text-base font-bold text-white">
                <GraduationCap className="h-5 w-5 text-sky-400" />
                Education
              </h3>
              <div className="space-y-4">
                {devopsData.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="border-l-2 border-purple-500/40 pl-3.5"
                  >
                    <p className="text-sm font-semibold text-white">{edu.degree}</p>
                    <p className="text-xs text-slate-400">{edu.institution}</p>
                    <p className="mt-0.5 font-mono-term text-[11px] text-purple-300">
                      {edu.period}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-purple-500/20 bg-[#0c0e16] p-6">
              <h3 className="mb-4 flex items-center gap-2 font-mono-term text-base font-bold text-white">
                <Award className="h-5 w-5 text-emerald-400" />
                Certifications
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {devopsData.certifications.map((cert) => (
                  <div
                    key={cert.name}
                    className="rounded-lg border border-slate-800 bg-[#090a10] p-3.5"
                  >
                    <div className="flex items-start gap-2">
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-purple-400" />
                      <div>
                        <p className="text-xs font-semibold text-slate-100">{cert.name}</p>
                        <p className="mt-0.5 font-mono-term text-[11px] text-slate-500">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="scroll-mt-24">
          <div className="mb-6 flex items-center gap-3 font-mono-term">
            <span className="text-emerald-400">$</span>
            <h2 className="text-xl font-bold text-white sm:text-2xl">contact --connect</h2>
            <span className="h-px flex-1 bg-purple-500/20" />
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 rounded-xl border border-purple-500/25 bg-[#0c0e16] p-6 lg:col-span-5">
              <h3 className="font-mono-term text-lg font-bold text-white">
                Direct Channels
              </h3>
              <p className="text-sm text-slate-400">
                Open to DevOps, Cloud Operations, and Site Reliability internships or entry-level opportunities.
              </p>

              <div className="space-y-3 pt-2 font-mono-term text-xs">
                <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#090a10] px-3.5 py-2.5">
                  <a
                    href={`mailto:${sharedProfile.email}`}
                    className="flex items-center gap-2 text-purple-200 hover:text-purple-100"
                  >
                    <Mail className="h-4 w-4 text-purple-400" />
                    {sharedProfile.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="text-slate-400 hover:text-emerald-300"
                    title="Copy email"
                  >
                    {copiedEmail ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>

                <a
                  href={`tel:${sharedProfile.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2 rounded-lg border border-slate-800 bg-[#090a10] px-3.5 py-2.5 text-slate-300 hover:border-purple-500/40"
                >
                  <Phone className="h-4 w-4 text-emerald-400" />
                  {sharedProfile.phone}
                </a>

                <div className="flex items-center gap-2 rounded-lg border border-slate-800 bg-[#090a10] px-3.5 py-2.5 text-slate-300">
                  <MapPin className="h-4 w-4 text-sky-400" />
                  {sharedProfile.location}
                </div>

                <div className="flex gap-3 pt-2">
                  <a
                    href={sharedProfile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#11131e] py-2.5 text-slate-200 transition hover:border-purple-400"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={sharedProfile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#11131e] py-2.5 text-slate-200 transition hover:border-sky-400"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="space-y-4 rounded-xl border border-purple-500/25 bg-[#0c0e16] p-6 lg:col-span-7"
            >
              <div className="font-mono-term text-xs text-purple-300">
                [root@portfolio]$ send-message --to ritik
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block font-mono-term text-xs text-slate-400">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Recruiter / Engineer Name"
                    className="w-full rounded-lg border border-slate-800 bg-[#08090e] px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:border-purple-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block font-mono-term text-xs text-slate-400">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="w-full rounded-lg border border-slate-800 bg-[#08090e] px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:border-purple-400 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1.5 block font-mono-term text-xs text-slate-400">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
                  placeholder="Share role details, infrastructure inquiry, or collaboration notes..."
                  className="w-full rounded-lg border border-slate-800 bg-[#08090e] px-3.5 py-2.5 text-sm text-white placeholder-slate-600 focus:border-purple-400 focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-2.5 font-mono-term text-xs font-semibold text-white transition hover:bg-purple-500"
                >
                  <Mail className="h-4 w-4" />
                  Transmit Message
                </button>
                {formNotice && (
                  <span className="font-mono-term text-xs text-emerald-400">{formNotice}</span>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>

      <footer className="mt-16 border-t border-purple-500/20 bg-[#07080c] py-6 text-center font-mono-term text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-6">
          <span>Ritik Tiwari • DevOps Engineer Portfolio</span>
          <ProfileSwitcher currentProfile="devops" variant="terminal" />
        </div>
      </footer>
    </div>
  );
}
