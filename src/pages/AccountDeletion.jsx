import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HiOutlineUserRemove,
  HiOutlineChevronLeft,
  HiOutlineDeviceMobile,
  HiOutlineMail,
  HiOutlineTrash,
  HiOutlineShieldCheck,
  HiOutlineExclamationCircle,
} from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  }),
};

const AccountDeletion = () => {
  return (
    <div className="min-h-screen bg-brand-grayBg dark:bg-brand-navyDeep transition-colors duration-300 py-12 px-4 sm:px-6 lg:px-8 text-left">
      <Helmet>
        <title>Account Deletion Information — Haajari Manager</title>
        <meta
          name="description"
          content="Information on how to permanently delete your Haajari Manager account and personal data under India DPDP Act 2023 and Google Play Data Safety guidelines."
        />
      </Helmet>

      <div className="max-w-[820px] mx-auto space-y-6">
        {/* Back Link */}
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-orange dark:text-slate-400 dark:hover:text-brand-orange transition"
          >
            <HiOutlineChevronLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Header Card */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={0}
          className="glass-card rounded-3xl p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-36 h-36 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="flex items-center gap-3 mb-4">
            <img
              src="/images/branding/app_icon_512.png"
              alt="Haajari Manager"
              className="w-10 h-10 rounded-2xl object-cover shadow-md shadow-brand-orange/20"
            />
            <span className="font-sans font-bold text-lg text-brand-navy dark:text-white">
              Haajari Manager (India)
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-brand-navy dark:text-white tracking-tight mb-3 flex items-center gap-2.5">
            <HiOutlineUserRemove className="w-8 h-8 text-red-500 shrink-0" />
            <span>Account &amp; Data Deletion Information</span>
          </h1>

          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            In compliance with India&apos;s <strong>Digital Personal Data Protection (DPDP) Act, 2023</strong> and <strong>Google Play Data Safety</strong> requirements, you have full control to permanently delete your Haajari Manager account and associated personal data at any time.
          </p>
        </motion.div>

        {/* How to Delete Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={1}
            className="glass-card rounded-3xl p-7 space-y-4 border-t-4 border-t-brand-orange"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center">
                <HiOutlineDeviceMobile className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-orange">Method 1 • Instant</span>
                <h2 className="text-lg font-extrabold text-brand-navy dark:text-white">Delete Inside the App</h2>
              </div>
            </div>

            <ol className="list-decimal pl-5 space-y-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <li>Open the <strong>Haajari Manager</strong> mobile app and log in to your account.</li>
              <li>Go to <strong>Settings &rarr; Delete Account</strong>.</li>
              <li>Review the warning and tap <strong>&ldquo;Delete Account Permanently?&rdquo;</strong> to confirm.</li>
              <li>Your account, active sessions, tokens, and biometric SecureStore keys are cleared immediately.</li>
            </ol>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={2}
            className="glass-card rounded-3xl p-7 space-y-4 border-t-4 border-t-slate-400 dark:border-t-slate-600"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-slate-800 text-brand-navy dark:text-white flex items-center justify-center">
                <HiOutlineMail className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Method 2 • Support Assisted</span>
                <h2 className="text-lg font-extrabold text-brand-navy dark:text-white">Request via Email or WhatsApp</h2>
              </div>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              If you no longer have access to the app, send a deletion request from your registered email or mobile number to our Grievance Officer (<strong>Sandeep Pandit</strong>):
            </p>

            <div className="space-y-2 text-sm">
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:info.haajariapp@gmail.com?subject=Account%20Deletion%20Request%20-%20Haajari%20Manager" className="text-brand-orange font-semibold underline">
                  info.haajariapp@gmail.com
                </a>
              </p>
              <p>
                <strong>WhatsApp / Phone:</strong>{' '}
                <a href="https://wa.me/917057942248?text=Hello%20Haajari%20Manager%20Support,%20I%20want%20to%20delete%20my%20account." target="_blank" rel="noreferrer" className="text-emerald-600 dark:text-emerald-400 font-semibold underline inline-flex items-center gap-1">
                  <FaWhatsapp className="w-4 h-4" /> +91 70579 42248
                </a>
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                Verified requests are processed within <strong>7 business days</strong>.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Data Deleted vs Retention Info */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          custom={3}
          className="glass-card rounded-3xl p-7 space-y-5"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2.5">
              <h3 className="text-base font-extrabold text-brand-navy dark:text-white flex items-center gap-2">
                <HiOutlineTrash className="w-5 h-5 text-red-500" />
                <span>Data Permanently Deleted</span>
              </h3>
              <ul className="list-disc pl-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-1.5">
                <li>Account profile (name, phone, email, username, role, photo)</li>
                <li>Owned sites, workers, attendance registers &amp; daily work logs</li>
                <li>Worker advances, payment records, materials &amp; site expenses</li>
                <li>Uploaded site photos, receipts &amp; push notification tokens</li>
                <li>Consent logs &amp; active device sessions</li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-base font-extrabold text-brand-navy dark:text-white flex items-center gap-2">
                <HiOutlineShieldCheck className="w-5 h-5 text-emerald-500" />
                <span>Data Retention &amp; Exceptions</span>
              </h3>
              <ul className="list-disc pl-5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 space-y-1.5">
                <li>Once confirmed, deletion is <strong>permanent and irreversible</strong>.</li>
                <li>Minimal billing/invoice audit records may be retained only where required by Indian tax or statutory law.</li>
                <li>Want to keep a copy first? Export your personal data in <em>Settings &gt; Privacy &amp; Security &gt; Download My Personal Data (DPDP)</em> before deleting.</li>
              </ul>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3 text-xs text-amber-900 dark:text-amber-200">
            <HiOutlineExclamationCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Before deleting your account, please export any Attendance PDFs, Salary Slips, or Excel/CSV reports you need for your records. Read our{' '}
              <Link to="/privacy" className="text-brand-orange font-bold underline">
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link to="/terms" className="text-brand-orange font-bold underline">
                Terms &amp; Conditions
              </Link>{' '}
              for full details.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AccountDeletion;
