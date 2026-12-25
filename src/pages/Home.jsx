import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiFingerPrint,
  HiOfficeBuilding,
  HiDocumentReport,
  HiCurrencyRupee,
  HiMicrophone,
  HiShieldCheck,
  HiArrowRight,
  HiCheckCircle,
  HiQrcode,
  HiSparkles,
  HiTranslate,
  HiLocationMarker,
} from 'react-icons/hi';
import { FaBrain, FaGooglePlay, FaWhatsapp } from 'react-icons/fa';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] },
  }),
};

const capabilities = [
  {
    icon: HiFingerPrint,
    title: 'Smart Attendance & Monthly Grid',
    desc: 'Mark Present, Absent, Half-Day, or Overtime in daily view or a full monthly spreadsheet grid with foreground GPS verification.',
    tag: 'Real-Time Sync',
    color: 'bg-orange-500/10 text-brand-orange',
  },
  {
    icon: HiOfficeBuilding,
    title: 'Site Control Center',
    desc: 'Run Daily Work tasks, Morning/Evening site photos, Materials inventory, Site Expenses, Voice Instructions, Issues & Emergency SOS.',
    tag: '6+ Modules',
    color: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  },
  {
    icon: HiCurrencyRupee,
    title: 'Payroll, Advances & Handovers',
    desc: 'Auto-calculate wages from attendance logs, track worker advances, log payment handovers with proof, and share PDF Salary Slips.',
    tag: 'Zero Math Errors',
    color: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  },
  {
    icon: FaBrain,
    title: 'Ask HAI AI Assistant',
    desc: 'RAG-powered assistant (Groq & Google Gemini AI) that answers attendance, advance, and site queries in English, Hindi, Hinglish, or Marathi.',
    tag: 'Read-Only Safe',
    color: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
  },
  {
    icon: HiDocumentReport,
    title: 'Audit-Ready PDF & Excel Reports',
    desc: 'Export Attendance PDFs, Payment Summaries, Salary Slips, Daily Progress Reports (DPR), CSV/Excel sheets, and Print HTML.',
    tag: '1-Tap Export',
    color: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  },
  {
    icon: HiShieldCheck,
    title: '23 Languages & DPDP Security',
    desc: 'Full app interface in 23 Indian languages, on-device biometric lock, new-device login alerts, and DPDP Act 2023 compliance.',
    tag: 'India Ready',
    color: 'bg-teal-500/10 text-teal-600 dark:text-teal-400',
  },
];

const roles = [
  {
    id: 'contractor',
    label: 'Contractor / Builder',
    image: '/images/roles/role_contractor.png',
    tabs: ['Dashboard', 'Connection', 'Scan QR', 'Payroll', 'Site Control'],
    headline: 'Complete command over every site, supervisor, and rupee.',
    points: [
      'Manage multiple construction sites with foreground GPS geofencing',
      'Assign Site Supervisors with controlled permissions',
      'Approve Daily Progress Reports (DPRs), materials & site expenses',
      'Track wages, worker advances, and export PDF/Excel reports',
    ],
  },
  {
    id: 'supervisor',
    label: 'Site Supervisor',
    image: '/images/roles/role_supervisor.png',
    tabs: ['Dashboard', 'Connection', 'Scan QR', 'Payroll', 'Site Control'],
    headline: 'Fast daily attendance and site reporting from the field.',
    points: [
      'Mark P / A / HD / OT in seconds via Daily View or Monthly Grid',
      'Capture GPS-stamped morning & evening site progress photos',
      'Log material stock-in/consumption and daily site expenses',
      'Submit Daily Progress Reports & report safety issues / SOS',
    ],
  },
  {
    id: 'worker',
    label: 'Worker / Labour',
    image: '/images/roles/role_labour.png',
    tabs: ['Home', 'Site Cam', 'Scan QR', 'Summary', 'Profile'],
    headline: 'Transparent attendance, advances, and daily wage visibility.',
    points: [
      'Connect to any Contractor instantly via Scan QR or Unique ID',
      'Check your own daily attendance (/my-attendance) anytime',
      'View earned wages, advance deductions, and net payable balance',
      'Share site camera updates directly from your workspace',
    ],
  },
];

const workerCategories = [
  { name: 'Bandhkam', img: '/images/categories/cat_bandkam.png' },
  { name: 'Mistri', img: '/images/categories/cat_mistri.png' },
  { name: 'Plaster', img: '/images/categories/cat_plaster.png' },
  { name: 'Tiles', img: '/images/categories/cat_tiles.png' },
  { name: 'Sutar', img: '/images/categories/cat_sutar.png' },
  { name: 'Electrician', img: '/images/categories/cat_electrician.png' },
  { name: 'Plumber', img: '/images/categories/cat_plumber.png' },
  { name: 'Labour', img: '/images/categories/cat_labour.png' },
  { name: 'Bai', img: '/images/categories/cat_bai.png' },
];

const haiSamples = [
  {
    lang: 'Hinglish',
    query: 'Rajan ka is mahine ka total advance aur net salary kitna hai?',
    answer:
      'Rajan (Mistri • ₹850/day): 22 Present + 1 Half-Day = ₹19,125 gross. Total Advance: ₹3,500. Net Payable: ₹15,625.',
  },
  {
    lang: 'Hindi',
    query: 'कल साइट A पर कितने मजदूर अनुपस्थित थे?',
    answer:
      'कल साइट A पर कुल 3 मजदूर अनुपस्थित (Absent) थे: सुरेश यादव, करण सुतार, और अमित कुमार।',
  },
  {
    lang: 'Marathi',
    query: 'आज साइटवर कोणती मटेरियल रिक्वेस्ट पेंडिंग आहे?',
    answer:
      'Site B साठी 2 मटेरियल रिक्वेस्ट पेंडिंग आहेत: 50 Cement Bags (ACC) आणि 12mm Steel Bars (2 Ton).',
  },
  {
    lang: 'English',
    query: 'Show total site expenses for Tower B this week.',
    answer:
      'Tower B weekly expenses total ₹14,850 across 4 entries (Diesel ₹6,200, Hardware ₹4,150, Transport ₹4,500).',
  },
];

const Home = () => {
  const [activeRole, setActiveRole] = useState('contractor');
  const [activeHai, setActiveHai] = useState(0);

  const selectedRole = roles.find((r) => r.id === activeRole) || roles[0];

  return (
    <div className="overflow-hidden">
      {/* ──────────────── 1. SPLIT HERO SECTION ──────────────── */}
      <section className="relative bg-grid-pattern py-16 md:py-24 border-b border-slate-200/70 dark:border-slate-800/80">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-orange/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Copy */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="lg:col-span-7 space-y-6 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm text-xs font-bold text-slate-700 dark:text-slate-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Live on Google Play • v1.0.0</span>
                <span className="text-brand-orange">• India DPDP Compliant</span>
              </div>

              <h1 className="font-sans font-extrabold text-4xl sm:text-5xl lg:text-6xl text-brand-navy dark:text-white tracking-tight leading-[1.08]">
                Construction Attendance,{' '}
                <span className="gradient-text">Site Control &amp; Payroll</span>{' '}
                in One App.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Replace paper registers with real-time attendance, Monthly Grid, Advances &amp; Salary Slips, Site Photos, Materials, and <strong>Ask HAI</strong> AI — built for Indian Contractors, Supervisors, and Workers in 23 languages.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href="https://play.google.com/store/apps/details?id=com.haajari.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <FaGooglePlay className="w-4 h-4" />
                  <span>Get App on Google Play</span>
                </a>
                <Link to="/features" className="btn-secondary">
                  <span>Explore All Features</span>
                  <HiArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Trust Strip */}
              <div className="grid grid-cols-3 gap-3 pt-4 max-w-lg mx-auto lg:mx-0">
                <div className="glass-card rounded-2xl p-3 text-center">
                  <p className="text-lg font-extrabold text-brand-orange">23</p>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Indian Languages</p>
                </div>
                <div className="glass-card rounded-2xl p-3 text-center">
                  <p className="text-lg font-extrabold text-brand-navy dark:text-white">3 Roles</p>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Contractor • Sup • Worker</p>
                </div>
                <div className="glass-card rounded-2xl p-3 text-center">
                  <p className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">30-Day</p>
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Free Trial + ₹0 Tier</p>
                </div>
              </div>
            </motion.div>

            {/* Right Interactive App Preview Card */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="phone-mockup w-[290px] sm:w-[310px] animate-float-slow">
                <div className="phone-mockup-screen p-4 space-y-3.5 text-white text-left">
                  {/* Top App Bar */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src="/images/branding/app_icon_512.png"
                        alt="Haajari Manager"
                        className="w-7 h-7 rounded-lg object-cover"
                      />
                      <div>
                        <p className="text-xs font-bold leading-none">HaajariManager</p>
                        <p className="text-[9px] text-slate-400 mt-0.5">Live Socket.IO Sync</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[9px] font-bold">
                      ● Online
                    </span>
                  </div>

                  {/* Site Summary Box */}
                  <div className="rounded-2xl bg-slate-900 border border-slate-800 p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold text-slate-400">Active Site • Tower B</span>
                      <span className="text-[9px] text-brand-orange font-bold flex items-center gap-1">
                        <HiLocationMarker className="w-3 h-3" /> GPS Verified
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="bg-emerald-500/10 rounded-xl py-2">
                        <p className="text-sm font-extrabold text-emerald-400">18</p>
                        <p className="text-[9px] text-slate-400">Present</p>
                      </div>
                      <div className="bg-amber-500/10 rounded-xl py-2">
                        <p className="text-sm font-extrabold text-amber-400">3</p>
                        <p className="text-[9px] text-slate-400">Overtime</p>
                      </div>
                      <div className="bg-red-500/10 rounded-xl py-2">
                        <p className="text-sm font-extrabold text-red-400">2</p>
                        <p className="text-[9px] text-slate-400">Absent</p>
                      </div>
                    </div>
                  </div>

                  {/* Worker Attendance Sample */}
                  <div className="space-y-1.5">
                    {[
                      { name: 'Ramesh Mistri', trade: 'Bandhkam • ₹850', badge: 'P', cls: 'bg-emerald-500' },
                      { name: 'Suresh Yadav', trade: 'Plaster • ₹750', badge: 'OT', cls: 'bg-purple-500' },
                      { name: 'Anita Bai', trade: 'Bai • ₹550', badge: 'HD', cls: 'bg-amber-500' },
                    ].map((w) => (
                      <div
                        key={w.name}
                        className="flex items-center justify-between bg-slate-900/80 border border-slate-800/80 rounded-xl px-3 py-2"
                      >
                        <div>
                          <p className="text-[11px] font-bold text-white">{w.name}</p>
                          <p className="text-[9px] text-slate-400">{w.trade}</p>
                        </div>
                        <span className={`w-6 h-6 rounded-lg ${w.cls} text-[10px] font-extrabold flex items-center justify-center`}>
                          {w.badge}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Ask HAI Pill */}
                  <div className="rounded-xl bg-gradient-to-r from-brand-orange/20 to-amber-500/10 border border-brand-orange/30 px-3 py-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FaBrain className="w-3.5 h-3.5 text-brand-orange" />
                      <span className="text-[10px] font-semibold text-orange-200">
                        Ask HAI: &ldquo;Rajan ka advance?&rdquo;
                      </span>
                    </div>
                    <HiMicrophone className="w-3.5 h-3.5 text-brand-orange" />
                  </div>

                  {/* 5-Tab Floating Pill Dock */}
                  <div className="rounded-full bg-slate-900 border border-slate-800 px-3 py-2 flex items-center justify-between text-[8px] font-bold text-slate-400">
                    <span className="text-brand-orange">Dashboard</span>
                    <span>Connect</span>
                    <span className="w-7 h-7 -my-2 rounded-full bg-brand-orange text-white flex items-center justify-center shadow-lg shadow-brand-orange/40">
                      <HiQrcode className="w-4 h-4" />
                    </span>
                    <span>Payroll</span>
                    <span>Control</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ──────────────── 2. CORE CAPABILITIES BENTO GRID ──────────────── */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="text-center space-y-4 mb-14"
          >
            <span className="section-badge">
              <HiSparkles className="w-3.5 h-3.5" />
              Platform Capabilities
            </span>
            <h2 className="section-heading">
              Everything Built for <span className="gradient-text">Real Construction Sites</span>
            </h2>
            <p className="section-subheading mx-auto">
              Every module inside Haajari Manager works together in real time over an online-first Socket.IO cloud architecture.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={cap.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  custom={i}
                  variants={fadeUp}
                  className="feature-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className={`w-12 h-12 rounded-2xl ${cap.color} flex items-center justify-center`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {cap.tag}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg text-brand-navy dark:text-white mb-2">{cap.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{cap.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ──────────────── 3. INTERACTIVE ROLE WORKSPACES ──────────────── */}
      <section className="py-20 md:py-28 bg-white dark:bg-brand-navyDark/40 border-y border-slate-200/70 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <span className="section-badge">Role-Based Workspaces</span>
            <h2 className="section-heading">
              One App, <span className="gradient-text">Three Tailored Experiences</span>
            </h2>
            <p className="section-subheading mx-auto">
              Switch roles below to see how Contractors, Supervisors, and Workers each get their own 5-tab Floating Pill workspace.
            </p>
          </div>

          {/* Role Switcher Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {roles.map((r) => (
              <button
                key={r.id}
                onClick={() => setActiveRole(r.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold transition-all duration-200 ${
                  activeRole === r.id
                    ? 'bg-brand-orange text-white shadow-lg shadow-brand-orange/25 scale-105'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedRole.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-5 flex flex-col items-center text-center space-y-4">
                <div className="w-40 h-40 rounded-3xl bg-brand-orange/10 border border-brand-orange/20 p-4 flex items-center justify-center">
                  <img
                    src={selectedRole.image}
                    alt={selectedRole.label}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-orange mb-2">
                    5-Tab Floating Pill Bar
                  </p>
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {selectedRole.tabs.map((tab) => (
                      <span
                        key={tab}
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          tab === 'Scan QR'
                            ? 'bg-brand-orange text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {tab}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-5 text-left">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-navy dark:text-white">
                  {selectedRole.headline}
                </h3>
                <ul className="space-y-3">
                  {selectedRole.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-sm sm:text-base text-slate-600 dark:text-slate-300">
                      <HiCheckCircle className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <Link to="/screenshots" className="btn-outline text-xs">
                    <span>See {selectedRole.label} Screens</span>
                    <HiArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Built-in Worker Skill Categories */}
          <div className="mt-10 glass-card rounded-3xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-5">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-orange">
                10+ Built-in Construction Skill Categories
              </p>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                Quick-assign trades &amp; default daily wage rates
              </span>
            </div>
            <div className="flex flex-wrap justify-center sm:justify-between gap-3">
              {workerCategories.map((cat) => (
                <div
                  key={cat.name}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/70 dark:border-slate-700/60 hover:border-brand-orange/40 transition"
                >
                  <img src={cat.img} alt={cat.name} className="w-7 h-7 object-contain" />
                  <span className="text-xs font-bold text-brand-navy dark:text-slate-200">{cat.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── 4. ASK HAI INTERACTIVE SHOWCASE ──────────────── */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="lg:col-span-5 space-y-5 text-left"
            >
              <span className="section-badge">
                <FaBrain className="w-3.5 h-3.5" />
                Ask HAI AI Assistant
              </span>
              <h2 className="section-heading">
                Ask Anything in <span className="gradient-text">Your Own Language</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Powered by <strong>Sarvam AI</strong>, <strong>Groq</strong>, and <strong>Google Gemini AI</strong>, Ask HAI answers attendance, advance, and site queries by voice or text in English, Hindi, Hinglish, and Marathi.
              </p>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-xs text-emerald-800 dark:text-emerald-300">
                <HiShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>
                  <strong>Read-Only Safety:</strong> Ask HAI analyzes your live data but never edits registers or payments without your manual approval.
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <HiTranslate className="w-4 h-4 text-brand-orange" />
                <span>Full App UI localized in 23 Indian Languages</span>
              </div>
            </motion.div>

            <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap gap-2">
                {haiSamples.map((s, idx) => (
                  <button
                    key={s.lang}
                    onClick={() => setActiveHai(idx)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition ${
                      activeHai === idx
                        ? 'bg-brand-orange text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {s.lang}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeHai}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-sm font-semibold text-brand-navy dark:text-white flex items-center gap-3">
                    <HiMicrophone className="w-5 h-5 text-brand-orange shrink-0" />
                    <span>&ldquo;{haiSamples[activeHai].query}&rdquo;</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-brand-orange/10 border border-brand-orange/25 text-sm text-brand-navy dark:text-slate-200 leading-relaxed">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-orange block mb-1">
                      Ask HAI Response
                    </span>
                    {haiSamples[activeHai].answer}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── 5. PRICING PREVIEW ──────────────── */}
      <section className="py-20 bg-white dark:bg-brand-navyDark/40 border-y border-slate-200/70 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-badge mb-3">Simple Indian Pricing</span>
          <h2 className="section-heading mb-4">
            Start Free, Scale <span className="gradient-text">As Your Sites Grow</span>
          </h2>
          <p className="section-subheading mx-auto mb-12">
            Every new account starts with a 30-day free trial plus a ₹0 forever Free tier. Upgrade anytime via Google Play Billing or Razorpay.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-10 text-left">
            {[
              { name: 'Free', price: '₹0', sub: 'Forever', limit: '5 Labour • 1 Site' },
              { name: 'Starter', price: '₹199', sub: '/ 3 Months', limit: '15 Labour • 3 Sites' },
              { name: 'Pro', price: '₹499', sub: '/ 3 Months', limit: '75 Labour • 10 Sites', pop: true },
              { name: 'Business', price: '₹999', sub: '/ 3 Months', limit: '250 Labour • 30 Sites' },
              { name: 'Enterprise', price: '₹7,999', sub: 'Custom Quote', limit: '250+ / Custom Sites' },
            ].map((p) => (
              <div
                key={p.name}
                className={`rounded-2xl p-5 border transition ${
                  p.pop
                    ? 'bg-brand-navy text-white border-brand-orange shadow-xl shadow-brand-orange/15'
                    : 'glass-card'
                }`}
              >
                <p className={`text-xs font-bold uppercase ${p.pop ? 'text-brand-orange' : 'text-slate-500 dark:text-slate-400'}`}>
                  {p.name}
                </p>
                <p className={`text-2xl font-extrabold mt-1 ${p.pop ? 'text-white' : 'text-brand-navy dark:text-white'}`}>
                  {p.price}
                </p>
                <p className={`text-[11px] ${p.pop ? 'text-slate-300' : 'text-slate-400'}`}>{p.sub}</p>
                <p className={`text-xs font-semibold mt-3 pt-3 border-t ${p.pop ? 'border-white/10 text-slate-200' : 'border-slate-200/70 dark:border-slate-700 text-slate-600 dark:text-slate-300'}`}>
                  {p.limit}
                </p>
              </div>
            ))}
          </div>

          <Link to="/pricing" className="btn-primary">
            <span>Compare Full Plans &amp; Yearly Savings</span>
            <HiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ──────────────── 6. FINAL PLAY STORE & WHATSAPP CTA ──────────────── */}
      <section className="py-20 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-brand-navy via-slate-900 to-brand-navyDeep px-6 py-14 md:py-18 text-center text-white shadow-2xl"
          >
            <div className="absolute -top-24 -left-24 w-80 h-80 bg-brand-orange/20 rounded-full blur-[110px] pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-80 h-80 bg-emerald-500/15 rounded-full blur-[110px] pointer-events-none" />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <h2 className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight">
                Ready to Digitize Your{' '}
                <span className="gradient-text">Construction Site?</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
                Download Haajari Manager on Google Play and start your 30-day free trial — or message our team directly on WhatsApp for onboarding help.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <a
                  href="https://play.google.com/store/apps/details?id=com.haajari.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <FaGooglePlay className="w-4 h-4" />
                  <span>Download on Google Play</span>
                </a>
                <a
                  href="https://wa.me/917057942248?text=Hello%20Haajari%20Manager%20Team,%20I%20want%20to%20know%20more%20about%20the%20app."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/25 transition-all hover:scale-[1.03]"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
