import React from 'react';
import { Helmet } from 'react-helmet-async';
import { HiOutlineDocumentText, HiOutlinePrinter, HiOutlineChevronLeft } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
  const sections = [
    {
      id: 'personal-data',
      num: '1',
      title: 'Personal Data We Collect',
      content: (
        <div className="space-y-2">
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
            Haajari Manager collects only the personal and workforce data needed to operate construction site attendance, payroll, and team management:
          </p>
          <ul className="list-disc pl-5 text-slate-600 dark:text-slate-300 text-sm space-y-1.5">
            <li><strong>Account &amp; Profile Info:</strong> Full name, email address, mobile number, username, hashed password, company/firm name, role, worker skill category, daily wage rate, and profile photo.</li>
            <li><strong>Workforce &amp; Attendance Data:</strong> Worker names, phone numbers, wage history, advances, payment records, daily attendance logs, site work logs, materials, expenses, and daily reports.</li>
            <li><strong>Photos &amp; Media:</strong> Site progress photos, issue/safety photos, expense receipts, and worker profile photos uploaded by you.</li>
            <li><strong>Location Data (Optional, Foreground Only):</strong> GPS coordinates collected only when you tap to set a site geofence or mark GPS-verified attendance. We never track location in the background.</li>
            <li><strong>Contacts (Optional):</strong> Only if you tap &lsquo;Sync Contacts&rsquo;, phone numbers from your address book are matched to help you connect with your team.</li>
            <li><strong>Device, Security &amp; App Activity:</strong> Device model, OS version, IP address, login/security event logs, and Expo push token. Biometric checks stay strictly on your device.</li>
            <li><strong>Subscription &amp; Referral Info:</strong> Google Play / Razorpay order IDs, purchase tokens, plan status, and referral codes/rewards.</li>
            <li><strong>Voice / AI Assistant (Optional):</strong> Text or voice commands only when you actively use HAI assistant or voice entry.</li>
          </ul>
        </div>
      )
    },
    {
      id: 'third-party-sdks',
      num: '2',
      title: 'Third-Party SDKs & Service Providers',
      content: (
        <div className="space-y-2">
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
            We never sell your personal data. We share data only with trusted service providers that power the app:
          </p>
          <ul className="list-disc pl-5 text-slate-600 dark:text-slate-300 text-sm space-y-1.5">
            <li><strong>Google Sign-In &amp; Firebase Auth:</strong> Email, name, profile photo, and mobile OTP verification.</li>
            <li><strong>Google Play Billing &amp; Razorpay:</strong> Purchase tokens and transaction IDs to verify Pro plans.</li>
            <li><strong>MongoDB Atlas:</strong> Encrypted cloud database storing your app records.</li>
            <li><strong>Cloudinary &amp; AWS S3:</strong> Secure cloud storage for uploaded photos and receipts.</li>
            <li><strong>Expo Notifications, Nodemailer &amp; Resend:</strong> Push alerts, OTPs, and verification emails.</li>
            <li><strong>Sentry:</strong> Server error and crash diagnostics.</li>
            <li><strong>Sarvam AI, Groq &amp; Google Gemini AI:</strong> Processing optional voice (speech-to-text / text-to-speech) and HAI assistant commands triggered by you.</li>
          </ul>
        </div>
      )
    },
    {
      id: 'dpdp-rights',
      num: '3',
      title: "Your Rights Under India's DPDP Act (2023)",
      content: (
        <div className="space-y-2">
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
            You have full control over your personal data under the Digital Personal Data Protection Act, 2023:
          </p>
          <ul className="list-disc pl-5 text-slate-600 dark:text-slate-300 text-sm space-y-1.5">
            <li><strong>Access &amp; Portability:</strong> View, edit, and download your personal data anytime in <em>Settings &gt; Privacy &amp; Security &gt; Download My Personal Data (DPDP)</em>.</li>
            <li><strong>Withdraw Consent:</strong> Manage or withdraw marketing and optional consents anytime in <em>Settings &gt; Privacy &amp; Security &gt; Manage Consents</em>.</li>
            <li><strong>Delete Account &amp; Data:</strong> Permanently delete your account and all associated data in <em>Settings &gt; Delete Account</em>, or online at <Link to="/delete-account" className="text-brand-orange underline">/delete-account</Link>.</li>
            <li><strong>Age Requirement (18+):</strong> Haajari Manager is intended strictly for users aged 18 years and older. We do not knowingly collect personal data from minors.</li>
            <li><strong>Data Fiduciary &amp; Grievance Officer:</strong> Haajari Manager (India) — Grievance Officer: <strong>Sandeep Pandit</strong> | Email: <a href="mailto:info.haajariapp@gmail.com" className="text-brand-orange underline">info.haajariapp@gmail.com</a> | Response SLA: Within 7 business days (max 30 days under DPDP Rules).</li>
          </ul>
        </div>
      )
    },
    {
      id: 'security-retention',
      num: '4',
      title: 'Data Security, Retention & Cross-Border Processing',
      content: (
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
          All data is encrypted in transit via HTTPS/TLS, passwords are hashed with bcrypt, and tokens are stored in encrypted device storage (SecureStore). Cloud service providers (such as Google/Firebase, AWS, Cloudinary, Sentry, Resend, and Groq/Gemini) may process encrypted data outside India subject to strict security safeguards. In the event of any personal data breach, we will notify affected Data Principals and the Data Protection Board of India as required by law.
        </p>
      )
    }
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-brand-navyDeep transition-colors duration-300 py-12 px-4 sm:px-6 lg:px-8">
      <Helmet>
        <title>Privacy Policy — Haajari Manager</title>
        <meta name="description" content="Official Privacy Policy for Haajari Manager (v2026-12-01) — India DPDP Act 2023 & Google Play compliant." />
      </Helmet>

      <div className="max-w-[900px] mx-auto">
        <div className="flex items-center justify-between mb-8 no-print">
          <Link
            to="/"
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-orange-500 dark:text-slate-400 dark:hover:text-orange-400 transition"
          >
            <HiOutlineChevronLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 text-xs font-semibold bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-white border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-full shadow-sm transition"
          >
            <HiOutlinePrinter className="w-4 h-4" />
            <span>Print Policy</span>
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 md:p-10 mb-8 shadow-sm text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-center gap-3 mb-4">
            <img src="/images/branding/app_icon_512.png" alt="Haajari Manager" className="w-10 h-10 rounded-2xl object-cover shadow-md shadow-orange-500/20" />
            <span className="font-sans font-bold text-lg text-slate-800 dark:text-white">
              Haajari Manager (India)
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white tracking-tight mb-2 flex items-center gap-2">
            <HiOutlineDocumentText className="w-8 h-8 text-orange-500" />
            <span>Privacy Policy</span>
          </h1>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            Digital Personal Data Protection (DPDP) Act 2023 &amp; Google Play Compliant.
          </p>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap gap-4 text-xs font-semibold text-slate-400">
            <span>Version / Effective Date: 2026-12-01</span>
            <span className="text-orange-500">DPDP Act 2023 Compliant</span>
            <span>Grievance Officer: Sandeep Pandit</span>
          </div>
        </div>

        <div className="space-y-6 text-left">
          {sections.map((sec) => (
            <section
              key={sec.id}
              id={sec.id}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm transition hover:shadow-md duration-300"
            >
              <div className="flex items-start gap-4">
                <span className="w-7 h-7 rounded-lg bg-orange-100 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 flex items-center justify-center font-extrabold text-xs shrink-0 mt-0.5">
                  {sec.num}
                </span>
                <div className="space-y-3 flex-1">
                  <h3 className="text-base md:text-lg font-bold text-slate-800 dark:text-white tracking-tight">
                    {sec.title}
                  </h3>
                  <div>
                    {sec.content}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 text-center text-xs text-slate-400 no-print">
          <p>© {new Date().getFullYear()} Haajari Manager (India). All Rights Reserved.</p>
          <p className="mt-1">Grievance &amp; Support Email: info.haajariapp@gmail.com</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
