import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  HiCheckCircle,
  HiLocationMarker,
  HiCurrencyRupee,
  HiChartBar,
  HiUserGroup,
  HiMicrophone,
  HiCamera,
  HiArrowRight,
  HiSparkles,
} from 'react-icons/hi';
import { FaBrain, FaGooglePlay } from 'react-icons/fa';

const categories = [
  { id: 'all', label: 'All Features' },
  { id: 'attendance', label: 'Attendance & Sites' },
  { id: 'payroll', label: 'Payroll & Reports' },
  { id: 'ai', label: 'Ask HAI & Languages' },
  { id: 'security', label: 'Team & Security' },
];

const features = [
  {
    category: 'attendance',
    icon: HiCheckCircle,
    title: 'Smart Attendance & Monthly Grid',
    description:
      'Mark daily attendance (Present, Absent, Half-Day, Overtime) with foreground GPS verification, or manage the entire month in a spreadsheet-style Attendance Grid.',
    bullets: [
      'Present, Absent, Half-Day & Overtime tracking',
      'Monthly spreadsheet attendance grid view',
      'Foreground GPS-verified site check-in',
      'Worker self-view for daily attendance',
    ],
    accent: true,
  },
  {
    category: 'attendance',
    icon: HiLocationMarker,
    title: 'Site Control Center',
    description:
      'Manage multiple construction sites, assign supervisors, and run all site operations from one hub — Daily Work, Morning/Evening Photos, Materials, Expenses, Instructions, Issues & SOS, and DPRs.',
    bullets: [
      'Daily Work tasks & Morning/Evening GPS photos',
      'Materials inventory (stock-in, consume & requests)',
      'Site Expenses, Instructions (text/voice/call) & DPRs',
      'Issues & Safety tracking with Emergency SOS',
    ],
    accent: false,
  },
  {
    category: 'payroll',
    icon: HiCurrencyRupee,
    title: 'Salary, Advances & Payment Handover',
    description:
      'Auto-calculate daily wages directly from attendance logs. Track cash advances, record payment handovers with proof uploads, and share PDF Salary Slips.',
    bullets: [
      'Automatic attendance-based wage calculation',
      'Advance & deduction tracking',
      'Payment handover menu with proof uploads',
      'Detailed payment history & PDF salary slips',
    ],
    accent: true,
  },
  {
    category: 'payroll',
    icon: HiChartBar,
    title: 'Reports & Exports',
    description:
      'Generate audit-ready Attendance PDFs, Payment Summary PDFs, and Salary Slips, or export raw data to CSV/Excel and Print HTML for accountants and clients.',
    bullets: [
      'Attendance PDF & Payment Summary PDF',
      'Salary Slips & Daily Progress Reports (DPR)',
      'CSV / Excel export & Print HTML support',
      'Multi-site Business Pulse analytics',
    ],
    accent: false,
  },
  {
    category: 'ai',
    icon: FaBrain,
    title: 'Ask HAI (AI Assistant)',
    description:
      'Smart construction AI assistant built with Groq & Google Gemini AI. Query attendance, wages, payments, and site progress naturally in English, Hindi, Hinglish, or Marathi.',
    bullets: [
      'Understands English, Hindi, Hinglish & Marathi',
      'Instant wage, advance & attendance queries',
      'Voice command processing in regional languages',
      'Read-only safety — never alters registers without approval',
    ],
    accent: true,
  },
  {
    category: 'ai',
    icon: HiMicrophone,
    title: '23 Indian Languages & Voice Entry',
    description:
      'Operate Haajari Manager in 23 Indian languages — including Hindi, Marathi, Gujarati, Bengali, Tamil, Telugu, Kannada, Punjabi, and Urdu — with voice command support.',
    bullets: [
      'Full UI localized in 23 Indian languages',
      'Voice notes in site Instructions & Ask HAI (Sarvam AI)',
      'Real-time cloud updates & mobile push alerts',
    ],
    accent: false,
  },
  {
    category: 'security',
    icon: HiUserGroup,
    title: 'Workforce & QR / Unique ID Connections',
    description:
      'Onboard workers across 10+ trade skill categories (Bandhkam, RCC, Plaster, Tiles, Sutar, Mistri, Labour, Bai, Electrician, Plumber) and link teams via Scan QR or Unique ID.',
    bullets: [
      '5-tab Floating Pill dock with center Scan QR button',
      'Contractor, Supervisor & Worker role workspaces',
      '10+ built-in construction skill categories',
      'Optional contact sync to find & connect your team',
    ],
    accent: true,
  },
  {
    category: 'security',
    icon: HiCamera,
    title: 'Site Photos, Biometric & Privacy Controls',
    description:
      'Capture GPS-stamped morning & evening site photos, secure your account with on-device biometric lock and new-device login alerts, and manage your personal data export and consent settings anytime.',
    bullets: [
      'Morning & evening site progress photo logs',
      'On-device biometric lock & device management',
      'Real-time new-device security alert modals',
      'Personal data export & consent controls',
    ],
    accent: false,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  }),
};

export default function Features() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredFeatures =
    selectedCategory === 'all'
      ? features
      : features.filter((f) => f.category === selectedCategory);

  return (
    <main className="min-h-screen overflow-hidden">
      {/* Hero */}
      <section className="relative bg-grid-pattern py-16 md:py-24 border-b border-slate-200/70 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-5">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="section-badge"
          >
            <HiSparkles className="w-3.5 h-3.5" />
            Platform Features
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="section-heading"
          >
            Powerful Tools for{' '}
            <span className="gradient-text">Modern Construction Teams</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14 }}
            className="section-subheading mx-auto"
          >
            Haajari Manager brings attendance, payroll, site control, Ask HAI AI, and workforce management into one real-time platform built specifically for Indian sites.
          </motion.p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2.5 pt-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/25'
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-brand-orange/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-7 md:grid-cols-2">
            {filteredFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  custom={index}
                  variants={fadeUp}
                  className="feature-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h2 className="text-xl font-extrabold text-brand-navy dark:text-white">
                        {feature.title}
                      </h2>
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                      {feature.description}
                    </p>

                    <ul className="space-y-2.5 border-t border-slate-200/70 dark:border-slate-700/60 pt-4">
                      {feature.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300"
                        >
                          <HiCheckCircle className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 md:py-24 bg-white dark:bg-brand-navyDark/40 border-t border-slate-200/70 dark:border-slate-800">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-6">
          <h2 className="section-heading">
            Ready to Get <span className="gradient-text">Started?</span>
          </h2>
          <p className="section-subheading mx-auto">
            Built for contractors, site supervisors, and builders who want to streamline their construction management with Haajari Manager.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="https://play.google.com/store/apps/details?id=com.haajari.app"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <FaGooglePlay className="w-4 h-4" />
              <span>Download on Google Play</span>
            </a>
            <Link to="/pricing" className="btn-outline">
              <span>View Pricing</span>
              <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
