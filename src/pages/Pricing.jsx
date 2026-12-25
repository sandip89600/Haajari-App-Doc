import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiCheck,
  HiChevronDown,
  HiChevronUp,
  HiArrowRight,
  HiStar,
  HiUsers,
  HiOfficeBuilding
} from 'react-icons/hi';

/* ───────────────────────── data ───────────────────────── */

const plansData = [
  {
    id: 'free',
    name: 'Free',
    badge: 'Forever Free',
    popular: false,
    description: 'Essential attendance, monthly grid, and QR linking for small teams.',
    workerLimit: '5 Labour',
    siteLimit: '1 Site',
    extraLimits: '0 Supervisors • 1 Admin • 50 MB',
    pricing: {
      quarterly: 0,
      yearly: 0,
    },
    mrp: null,
    saveText: null,
    dailyRate: null,
    features: [
      'Basic Attendance (P / A / Half-Day / OT)',
      'Monthly Spreadsheet Attendance Grid',
      'QR & Unique ID Team Connection',
      'Daily Wage Tracking & Basic Dashboard',
      'Emergency SOS Contact',
      'Basic Support',
    ],
  },
  {
    id: 'starter',
    name: 'Starter',
    badge: 'Growing Teams',
    popular: false,
    description: 'Peshgi advances, PDF salary slips, daily work logs, and cloud backup.',
    workerLimit: '15 Labour',
    siteLimit: '3 Sites',
    extraLimits: '0 Supervisors • 1 Admin • 250 MB',
    pricing: {
      quarterly: 199,
      yearly: 599,
    },
    mrp: { yearly: 796 },
    saveText: { yearly: 'Save ₹197' },
    dailyRate: { yearly: '₹1.64/day' },
    features: [
      'All Free features included',
      'Advance (Peshgi) & Payment History',
      'PDF Salary Slips & PDF Reports',
      'Daily Work Progress Tracking',
      'Site Updates & Instructions',
      'Cloud Backup & Standard Support',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    badge: 'Best Value',
    popular: true,
    description: 'GPS attendance, site photos, materials, expenses, Excel export & live collab.',
    workerLimit: '75 Labour',
    siteLimit: '10 Sites',
    extraLimits: '3 Supervisors • 1 Admin • 2 GB',
    pricing: {
      quarterly: 499,
      yearly: 1499,
    },
    mrp: { yearly: 1996 },
    saveText: { yearly: 'Save ₹497' },
    dailyRate: { yearly: '₹4.11/day' },
    features: [
      'All Starter features included',
      'GPS Attendance & Site Verification',
      'Morning & Evening Site Photos',
      'Material Management & Site Expenses',
      'Excel & CSV Export + Business Pulse',
      'Live Collaboration & Priority Support',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    badge: 'Multi-Site Scale',
    popular: false,
    description: 'Multi-site financial analytics, 10 supervisors, 2 admins & WhatsApp priority.',
    workerLimit: '250 Labour',
    siteLimit: '30 Sites',
    extraLimits: '10 Supervisors • 2 Admins • 10 GB',
    pricing: {
      quarterly: 999,
      yearly: 2999,
    },
    mrp: { yearly: 3996 },
    saveText: { yearly: 'Save ₹997' },
    dailyRate: { yearly: '₹8.22/day' },
    features: [
      'All Pro features included',
      'Advanced Business Analytics',
      'Multi-Site Financial Reports',
      'Role-Based Access Control (2 Admins)',
      '10 Supervisors & 10 GB Storage',
      'WhatsApp Priority Support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    badge: 'Custom Quotation',
    popular: false,
    description: '250+ / Custom workforce with multiple admins, custom reports & integrations.',
    workerLimit: '250+ / Custom',
    siteLimit: 'Custom Sites',
    extraLimits: 'Custom Supervisors, Admins & Storage',
    pricing: {
      quarterly: 7999,
      yearly: 7999,
    },
    mrp: null,
    saveText: null,
    dailyRate: null,
    features: [
      'All Business features included',
      'Multiple Admin Accounts',
      'Advanced Permissions & Custom Reports',
      'Custom Integrations (Chargeable)',
      'Dedicated Account Support',
    ],
  },
];

const faqItems = [
  {
    question: 'Is there a free trial and how does Refer & Earn work?',
    answer:
      'Yes! New accounts get a 30-day free trial. With Refer & Earn, you can also unlock bonus Pro days (1 referral = 7 days, 2 = 14 days, 3 = 30 days, 5 = 60 days, 10+ = up to 90 days), and referred users receive 30 bonus days.',
  },
  {
    question: 'How do the 3-Month and Yearly billing cycles work?',
    answer:
      'Paid plans (Starter, Pro, Business) are available in 3-Month and Yearly cycles. Yearly plans include built-in savings — for example, Pro Yearly is ₹1,499 (MRP ₹1,996, save ₹497) which works out to ₹4.11/day.',
  },
  {
    question: 'What payment methods are supported?',
    answer:
      'Subscriptions are securely processed via Google Play Billing and Razorpay (UPI, Credit/Debit Cards, Netbanking).',
  },
  {
    question: 'What happens when I exceed my Labour, Site, or Supervisor limits?',
    answer:
      'You can upgrade anytime from Starter (15 Labour, 3 Sites) to Pro (75 Labour, 10 Sites, 3 Supervisors), Business (250 Labour, 30 Sites, 10 Supervisors, 2 Admins), or Enterprise (250+ / Custom).',
  },
  {
    question: 'How do I get a custom Enterprise quotation?',
    answer:
      'Enterprise starts at ₹7,999 with custom Labour, Site, Supervisor, Admin, and Storage limits plus chargeable custom integrations. Contact our team at info.haajariapp@gmail.com or +91 70579 42248.',
  },
];

/* ───────────────────── animation helpers ───────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { delay: i * 0.1, duration: 0.5, ease: 'easeOut' },
  }),
};

/* ═══════════════════════ COMPONENT ═══════════════════════ */

const Pricing = () => {
  // Cycle state: 'quarterly' | 'yearly'
  const [billingCycle, setBillingCycle] = useState('yearly');
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) =>
    setOpenFaq((prev) => (prev === index ? null : index));

  const getCycleLabel = (plan) => {
    if (plan.id === 'free') return 'Forever';
    if (plan.id === 'enterprise') return 'Custom';
    return billingCycle === 'yearly' ? '/ year' : '/ 3 months';
  };

  return (
    <div className="min-h-screen bg-white dark:bg-brand-navyDeep overflow-hidden">
      
      {/* ─── Hero Section ─── */}
      <section className="relative pt-32 pb-12 md:pt-40 md:pb-16 px-4">
        {/* Ambient Orbs */}
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none animate-float-slow" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-brand-navy/10 dark:bg-brand-orange/5 rounded-full blur-3xl pointer-events-none animate-float-delayed" />

        <motion.div
          className="max-w-3xl mx-auto text-center relative z-10 space-y-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.span variants={fadeUp} custom={0} className="section-badge">
            Flexible Plans
          </motion.span>

          <motion.h1
            variants={fadeUp}
            custom={1}
            className="section-heading text-4xl sm:text-5xl md:text-6xl"
          >
            Simple, Transparent <span className="gradient-text">Pricing</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="section-subheading mx-auto text-base sm:text-lg"
          >
            Start with a 30-Day Free Trial. Upgrade anytime via Google Play Billing or Razorpay — plus earn bonus Pro days with Refer &amp; Earn.
          </motion.p>
        </motion.div>
      </section>

      {/* ─── 2-Way Billing Cycle Selector ─── */}
      <section className="pb-10 px-4">
        <motion.div
          className="flex justify-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0}
        >
          <div className="inline-flex items-center p-1.5 rounded-2xl bg-gray-100 dark:bg-slate-900 border border-gray-200 dark:border-white/10 shadow-inner">
            <button
              onClick={() => setBillingCycle('quarterly')}
              className={`relative px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-1.5 ${
                billingCycle === 'quarterly'
                  ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/30'
                  : 'text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <span>3-Month Plan</span>
            </button>

            <button
              onClick={() => setBillingCycle('yearly')}
              className={`relative px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex items-center gap-1.5 ${
                billingCycle === 'yearly'
                  ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/30'
                  : 'text-gray-600 dark:text-slate-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <span>Yearly Plan</span>
              <span className="hidden sm:inline-block text-[10px] px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 font-extrabold uppercase">
                Save up to ₹997
              </span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* ─── Pricing Cards Grid ─── */}
      <section className="pb-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {plansData.map((plan, idx) => {
            const price = plan.pricing[billingCycle];
            const mrp = plan.mrp?.[billingCycle];
            const saveText = plan.saveText?.[billingCycle];
            const dailyRate = plan.dailyRate?.[billingCycle];

            return (
              <motion.div
                key={plan.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={scaleIn}
                custom={idx}
                className={`relative flex flex-col justify-between p-7 sm:p-8 rounded-3xl transition-all duration-300 ${
                  plan.popular
                    ? 'glass-card border-2 border-brand-orange shadow-[0_10px_30px_-5px_rgba(245,79,27,0.25)] dark:bg-slate-900/90 scale-100 md:-translate-y-2'
                    : 'glass-card border border-gray-200 dark:border-white/10 dark:bg-slate-900/60'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-brand-orange px-4 py-1 text-xs font-extrabold text-white shadow-lg uppercase tracking-wider">
                    <HiStar className="w-3.5 h-3.5 text-amber-300" /> {plan.badge}
                  </span>
                )}

                <div>
                  {/* Top Plan Info */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between">
                      <span className="inline-block rounded-full bg-brand-orange/10 text-brand-orange px-3 py-1 text-xs font-bold uppercase tracking-wider">
                        {plan.name}
                      </span>
                      {!plan.popular && (
                        <span className="text-xs font-semibold text-gray-500 dark:text-slate-400">
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    {/* Price Header */}
                    <div className="mt-4 flex items-baseline gap-2 flex-wrap">
                      <span className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">
                        ₹{price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm font-semibold text-gray-500 dark:text-slate-400">
                        {getCycleLabel(plan)}
                      </span>
                      {mrp && (
                        <span className="text-xs line-through text-gray-400">
                          ₹{mrp.toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                    {(saveText || dailyRate) && (
                      <div className="mt-1.5 flex items-center gap-2 text-xs font-bold">
                        {saveText && <span className="text-green-500">{saveText}</span>}
                        {dailyRate && <span className="text-slate-400">• {dailyRate}</span>}
                      </div>
                    )}

                    <p className="mt-2 text-xs sm:text-sm text-gray-600 dark:text-slate-400 leading-relaxed">
                      {plan.description}
                    </p>
                  </div>

                  {/* Limits Highlight Box */}
                  <div className="p-3 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/5 mb-6 space-y-1.5 text-xs font-bold text-gray-800 dark:text-slate-200">
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex items-center gap-2">
                        <HiUsers className="w-4 h-4 text-brand-orange" />
                        <span>{plan.workerLimit}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <HiOfficeBuilding className="w-4 h-4 text-brand-orange" />
                        <span>{plan.siteLimit}</span>
                      </div>
                    </div>
                    <p className="text-[11px] font-medium text-gray-500 dark:text-slate-400">
                      {plan.extraLimits}
                    </p>
                  </div>

                  {/* Features list */}
                  <div className="space-y-3 mb-8">
                    <p className="text-xs font-bold uppercase tracking-wider text-gray-400 dark:text-slate-500">
                      Key Features
                    </p>
                    <ul className="space-y-2.5">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 text-xs sm:text-sm font-medium text-gray-700 dark:text-slate-300">
                          <span className="flex-shrink-0 w-4 h-4 rounded-full bg-green-500/15 text-green-500 flex items-center justify-center">
                            <HiCheck className="w-3 h-3" />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA Button */}
                <Link
                  to="/contact"
                  className={`w-full py-3.5 rounded-2xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                    plan.popular
                      ? 'btn-primary shadow-lg shadow-brand-orange/30'
                      : 'btn-secondary'
                  }`}
                >
                  <span>Select {plan.name}</span>
                  <HiArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ─── Plan Comparison Matrix Table ─── */}
      <section className="pb-24 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-10"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="section-badge">At a Glance</span>
            <h2 className="section-heading mt-2 text-2xl sm:text-3xl">
              Plan <span className="gradient-text">Comparison</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl overflow-hidden border border-gray-200 dark:border-white/10 shadow-xl"
          >
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-gray-50 dark:bg-slate-900/80 border-b border-gray-200 dark:border-white/10">
                    <th className="p-4 sm:p-5 font-bold text-gray-900 dark:text-white">Plan</th>
                    <th className="p-4 sm:p-5 font-bold text-gray-900 dark:text-white">Labour / Sites</th>
                    <th className="p-4 sm:p-5 font-bold text-gray-900 dark:text-white">Supervisors / Admins / Storage</th>
                    <th className="p-4 sm:p-5 font-bold text-gray-900 dark:text-white">Key Features</th>
                    <th className="p-4 sm:p-5 font-bold text-gray-900 dark:text-white text-right">3-Month / Yearly</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                  <tr className="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-brand-orange">Free</td>
                    <td className="p-4 sm:p-5 font-medium text-gray-700 dark:text-slate-300">5 Labour / 1 Site</td>
                    <td className="p-4 sm:p-5 font-medium text-gray-700 dark:text-slate-300">0 Sup / 1 Admin / 50 MB</td>
                    <td className="p-4 sm:p-5 text-gray-600 dark:text-slate-400">Attendance, Monthly Grid, QR Connection, Daily Wage, SOS</td>
                    <td className="p-4 sm:p-5 font-extrabold text-gray-900 dark:text-white text-right">₹0 Forever</td>
                  </tr>
                  <tr className="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-brand-orange">Starter</td>
                    <td className="p-4 sm:p-5 font-medium text-gray-700 dark:text-slate-300">15 Labour / 3 Sites</td>
                    <td className="p-4 sm:p-5 font-medium text-gray-700 dark:text-slate-300">0 Sup / 1 Admin / 250 MB</td>
                    <td className="p-4 sm:p-5 text-gray-600 dark:text-slate-400">Peshgi, Payment History, PDF Salary Slips, Daily Work, Cloud Backup</td>
                    <td className="p-4 sm:p-5 font-extrabold text-gray-900 dark:text-white text-right">₹199 / ₹599</td>
                  </tr>
                  <tr className="bg-brand-orange/5 hover:bg-brand-orange/10 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-brand-orange flex items-center gap-1.5">
                      <span>Pro</span>
                      <span className="px-2 py-0.5 rounded-full bg-brand-orange text-white text-[10px] uppercase font-bold">Best Value</span>
                    </td>
                    <td className="p-4 sm:p-5 font-medium text-gray-700 dark:text-slate-300">75 Labour / 10 Sites</td>
                    <td className="p-4 sm:p-5 font-medium text-gray-700 dark:text-slate-300">3 Sup / 1 Admin / 2 GB</td>
                    <td className="p-4 sm:p-5 text-gray-600 dark:text-slate-400">GPS Attendance, Site Photos, Materials, Expenses, Excel/CSV, Live Collab</td>
                    <td className="p-4 sm:p-5 font-extrabold text-brand-orange text-right">₹499 / ₹1,499</td>
                  </tr>
                  <tr className="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-brand-orange">Business</td>
                    <td className="p-4 sm:p-5 font-medium text-gray-700 dark:text-slate-300">250 Labour / 30 Sites</td>
                    <td className="p-4 sm:p-5 font-medium text-gray-700 dark:text-slate-300">10 Sup / 2 Admins / 10 GB</td>
                    <td className="p-4 sm:p-5 text-gray-600 dark:text-slate-400">Business Analytics, Multi-Site Financial Reports, RBAC, WhatsApp Priority</td>
                    <td className="p-4 sm:p-5 font-extrabold text-gray-900 dark:text-white text-right">₹999 / ₹2,999</td>
                  </tr>
                  <tr className="hover:bg-gray-50/50 dark:hover:bg-white/5 transition-colors">
                    <td className="p-4 sm:p-5 font-bold text-brand-orange">Enterprise</td>
                    <td className="p-4 sm:p-5 font-bold text-green-600 dark:text-green-400">250+ / Custom</td>
                    <td className="p-4 sm:p-5 font-bold text-green-600 dark:text-green-400">Custom</td>
                    <td className="p-4 sm:p-5 text-gray-600 dark:text-slate-400">Multi-Admin, Advanced Permissions, Custom Reports &amp; Integrations</td>
                    <td className="p-4 sm:p-5 font-extrabold text-gray-900 dark:text-white text-right">₹7,999 (Custom)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FAQ Section ─── */}
      <section className="pb-24 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.span variants={fadeUp} custom={0} className="section-badge">
              FAQ
            </motion.span>
            <motion.h2 variants={fadeUp} custom={1} className="section-heading mt-4">
              Frequently Asked Questions
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="section-subheading mt-4">
              Clear answers to common pricing questions.
            </motion.p>
          </motion.div>

          <div className="space-y-4">
            {faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;

              return (
                <motion.div
                  key={idx}
                  className="glass-card rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  custom={idx * 0.5}
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus:ring-2 focus:ring-brand-orange/30 rounded-2xl transition-colors hover:bg-gray-50 dark:hover:bg-white/5"
                    aria-expanded={isOpen}
                  >
                    <span className="font-semibold text-gray-900 dark:text-white text-sm md:text-base">
                      {item.question}
                    </span>
                    <span className="flex-shrink-0 text-brand-orange">
                      {isOpen ? (
                        <HiChevronUp className="w-5 h-5" />
                      ) : (
                        <HiChevronDown className="w-5 h-5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm text-gray-600 dark:text-slate-400 leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── Bottom Enterprise CTA ─── */}
      <section className="pb-32 px-4">
        <motion.div
          className="max-w-4xl mx-auto text-center glass-card rounded-3xl p-10 md:p-14 relative overflow-hidden border border-gray-200 dark:border-white/10 shadow-2xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={scaleIn}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/10 via-transparent to-brand-navy/10 pointer-events-none" />

          <div className="relative z-10 space-y-4">
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white">
              Need Custom Construction Enterprise Features?
            </h2>
            <p className="text-gray-600 dark:text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
              Get dedicated account managers, custom ERP integrations, multi-site analytics, and SLA-backed support for your enterprise workforce.
            </p>
            <div className="pt-2">
              <Link
                to="/contact"
                className="btn-primary inline-flex items-center gap-2"
              >
                <span>Contact Enterprise Sales</span>
                <HiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
};

export default Pricing;
