import React from 'react';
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
} from 'react-icons/hi';
import { FaBrain } from 'react-icons/fa';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const features = [
  {
    icon: HiCheckCircle,
    title: 'Smart Attendance & Monthly Grid',
    description:
      'Mark daily attendance (Present, Absent, Half-Day, Overtime) with foreground GPS verification, or manage the entire month in a spreadsheet-style Attendance Grid.',
    bullets: [
      'Present, Absent, Half-Day & Overtime tracking',
      'Monthly spreadsheet attendance grid view',
      'Foreground GPS-verified site check-in',
      'Worker self-view (/my-attendance)',
    ],
    accent: true,
  },
  {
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
    icon: FaBrain,
    title: 'Ask HAI (AI Assistant)',
    description:
      'RAG-powered construction AI assistant built with Groq & Google Gemini AI. Query attendance, wages, payments, and site progress naturally in English, Hindi, Hinglish, or Marathi.',
    bullets: [
      'Understands English, Hindi, Hinglish & Marathi',
      'Instant wage, peshgi & attendance queries',
      'Voice command processing (/voice/process)',
      'Read-only safety — never alters registers without approval',
    ],
    accent: false,
  },
  {
    icon: HiCurrencyRupee,
    title: 'Salary, Peshgi & Payment Handover',
    description:
      'Auto-calculate daily wages directly from attendance logs. Track cash advances (Peshgi), record payment handovers with proof uploads, and share PDF Salary Slips.',
    bullets: [
      'Automatic attendance-based wage calculation',
      'Advance (Peshgi) & deduction tracking',
      'Payment handover menu with proof uploads',
      'Detailed payment history & PDF salary slips',
    ],
    accent: true,
  },
  {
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
    accent: true,
  },
  {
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
    accent: false,
  },
  {
    icon: HiMicrophone,
    title: '23 Indian Languages & Voice Entry',
    description:
      'Operate Haajari Manager in 23 Indian languages — including Hindi, Marathi, Gujarati, Bengali, Tamil, Telugu, Kannada, Punjabi, and Urdu — with voice command support.',
    bullets: [
      'Full UI localized in 23 Indian languages',
      'Voice notes in site Instructions & Ask HAI',
      'Real-time Socket.IO updates & Expo push alerts',
    ],
    accent: false,
  },
  {
    icon: HiCamera,
    title: 'Site Photos, Biometric & DPDP Security',
    description:
      'Capture GPS-stamped morning & evening site photos, secure your account with on-device biometric lock and new-device login alerts, and stay compliant with India’s DPDP Act 2023.',
    bullets: [
      'Morning & evening site progress photo logs',
      'On-device biometric lock & device management',
      'Real-time new-device security alert modals',
      'DPDP Act 2023 data export & consent controls',
    ],
    accent: true,
  },
];

/* ------------------------------------------------------------------ */
/*  Animation Variants                                                 */
/* ------------------------------------------------------------------ */

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

/* ------------------------------------------------------------------ */
/*  Feature Card                                                       */
/* ------------------------------------------------------------------ */

function FeatureCard({ feature, index }) {
  const Icon = feature.icon;

  return (
    <motion.div
      variants={cardVariants}
      className={`feature-card relative overflow-hidden rounded-2xl p-8 md:p-10 transition-all duration-300 ${
        feature.accent
          ? 'bg-brand-orange/5 dark:bg-brand-orange/[0.07]'
          : ''
      }`}
    >
      {/* Decorative gradient blob */}
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-[0.04]"
        style={{
          background:
            index % 2 === 0
              ? 'radial-gradient(circle, #FF5B06 0%, transparent 70%)'
              : 'radial-gradient(circle, #0C1E29 0%, transparent 70%)',
        }}
      />

      {/* Icon */}
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange dark:bg-brand-orange/20">
        <Icon className="h-7 w-7" />
      </div>

      {/* Title */}
      <h3 className="mb-3 text-xl font-bold text-brand-navy dark:text-white md:text-2xl">
        {feature.title}
      </h3>

      {/* Description */}
      <p className="mb-6 leading-relaxed text-gray-600 dark:text-gray-400">
        {feature.description}
      </p>

      {/* Bullet points */}
      <ul className="space-y-2.5">
        {feature.bullets.map((point, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300">
            <HiCheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-orange" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page Component                                                     */
/* ------------------------------------------------------------------ */

export default function Features() {
  return (
    <main className="overflow-hidden">
      {/* ============================================================ */}
      {/*  HERO                                                        */}
      {/* ============================================================ */}
      <section className="relative bg-gradient-to-b from-brand-grayBg to-white py-24 dark:from-brand-navyDeep dark:to-brand-navyDark md:py-32">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-orange/10 blur-[120px] dark:bg-brand-orange/5" />
        </div>

        <div className="container relative mx-auto max-w-4xl px-4 text-center">
          <motion.span
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
            className="section-badge"
          >
            Platform Features
          </motion.span>

          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={1}
            className="section-heading mt-6"
          >
            Everything You Need to{' '}
            <span className="gradient-text">Manage Construction</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={2}
            className="section-subheading mx-auto mt-6 max-w-2xl"
          >
            Haajari Manager brings attendance, payroll, site management, AI analytics,
            and workforce tools into one powerful platform — designed
            specifically for the construction industry.
          </motion.p>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  FEATURE GRID                                                */}
      {/* ============================================================ */}
      <section className="relative bg-white py-20 dark:bg-brand-navyDark md:py-28">
        <div className="container mx-auto max-w-6xl px-4">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="grid gap-8 md:grid-cols-2"
          >
            {features.map((feature, index) => (
              <FeatureCard key={feature.title} feature={feature} index={index} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ============================================================ */}
      {/*  BOTTOM CTA                                                  */}
      {/* ============================================================ */}
      <section className="relative bg-gradient-to-b from-white to-brand-grayBg py-24 dark:from-brand-navyDark dark:to-brand-navyDeep md:py-32">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute bottom-0 left-1/2 h-[500px] w-[800px] -translate-x-1/2 translate-y-1/3 rounded-full bg-brand-orange/10 blur-[100px] dark:bg-brand-orange/5" />
        </div>

        <div className="container relative mx-auto max-w-3xl px-4 text-center">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeUp}
            custom={0}
            className="text-3xl font-bold text-brand-navy dark:text-white md:text-4xl lg:text-5xl"
          >
            Ready to Get{' '}
            <span className="gradient-text">Started?</span>
          </motion.h2>

          <motion.p
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeUp}
            custom={1}
            className="mx-auto mt-6 max-w-xl text-lg text-gray-600 dark:text-gray-400"
          >
            Built for contractors, site supervisors, and builders who want to
            streamline their construction management with Haajari Manager.
          </motion.p>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeUp}
            custom={2}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link to="/contact" className="btn-primary group inline-flex items-center gap-2">
              Get In Touch
              <HiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link to="/pricing" className="btn-outline">
              View Pricing
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
