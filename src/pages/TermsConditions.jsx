import React from 'react';
import { Helmet } from 'react-helmet-async';
import { HiOutlineDocumentText, HiOutlinePrinter, HiOutlineChevronLeft } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const TermsConditions = () => {
  const sections = [
    {
      num: '1',
      title: 'Acceptance of Terms',
      content: (
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
          By accessing and using Haajari Manager, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
        </p>
      )
    },
    {
      num: '2',
      title: 'Commercial & Business Use License',
      content: (
        <div className="space-y-2">
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
            Haajari Manager is a commercial business-to-business (B2B) workforce and construction site management platform. Subject to your compliance with these Terms and any applicable subscription plan, we grant you a limited, non-exclusive, non-transferable, revocable license to access and use Haajari Manager and its services for your legitimate commercial, business, and site-management operations (including managing workers, attendance, payroll, advances, materials, and reports). Under this license, you may not:
          </p>
          <ul className="list-disc pl-5 text-slate-600 dark:text-slate-300 text-sm space-y-1">
            <li>Resell, sublicense, rent, lease, or redistribute Haajari Manager software or platform as a standalone service to third parties</li>
            <li>Modify, copy, or create derivative works of the app&apos;s source code, UI, or proprietary materials</li>
            <li>Attempt to decompile, disassemble, or reverse engineer any software contained in the app</li>
            <li>Remove any copyright, trademark, or other proprietary notations from the app or its generated templates</li>
            <li>Use automated scrapers or &lsquo;mirror&rsquo; the platform&apos;s content or infrastructure on any other server</li>
          </ul>
        </div>
      )
    },
    {
      num: '3',
      title: 'Disclaimer',
      content: (
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
          The materials on Haajari Manager are provided on an &lsquo;as is&rsquo; basis. The Haajari App makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
        </p>
      )
    },
    {
      num: '4',
      title: 'Limitations',
      content: (
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
          In no event shall Haajari Manager or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Haajari Manager.
        </p>
      )
    },
    {
      num: '5',
      title: 'Accuracy of Materials',
      content: (
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
          The materials appearing on Haajari Manager could include technical, typographical, or photographic errors. The Haajari App does not warrant that any of the materials on the app are accurate, complete, or current. The Haajari App may make changes to the materials contained on the app at any time without notice.
        </p>
      )
    },
    {
      num: '6',
      title: 'Materials on Other Sites',
      content: (
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
          The Haajari App has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Haajari Manager of the site. Use of any such linked website is at the user&apos;s own risk.
        </p>
      )
    },
    {
      num: '7',
      title: 'Modifications',
      content: (
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
          Haajari Manager may revise these terms of service for the app at any time without notice. By using this app, you are agreeing to be bound by the then current version of these terms of service.
        </p>
      )
    },
    {
      num: '8',
      title: 'Governing Law',
      content: (
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
          These terms and conditions are governed by and construed in accordance with the laws of India, and you irrevocably submit to the exclusive jurisdiction of the courts in <strong>Nashik, Maharashtra, India</strong>.
        </p>
      )
    },
    {
      num: '9',
      title: 'User Responsibilities',
      content: (
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
          Users are responsible for maintaining the confidentiality of their login information and for all activities that occur under their account. Users agree to accept responsibility for all activities that occur under their account and agree to inform Haajari Manager immediately of any unauthorized use of their account.
        </p>
      )
    },
    {
      num: '10',
      title: 'Data Privacy',
      content: (
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
          Your use of Haajari Manager is also governed by our <Link to="/privacy" className="text-brand-orange underline">Privacy Policy</Link>. Please review the Privacy Policy to understand how we collect, use, and protect your data.
        </p>
      )
    },
    {
      num: '11',
      title: 'Subscriptions, Cancellations & Refund Policy',
      content: (
        <div className="space-y-2 text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
          <p>
            Haajari Manager offers a Free tier alongside paid commercial plans (Starter, Pro, Business, and Enterprise) billed on 3-month, yearly, or custom cycles via Google Play Billing and Razorpay. You may cancel a paid subscription anytime in <em>Settings &gt; Subscription</em> or Google Play Subscriptions; paid access remains active until the end of the current billing cycle before reverting to the Free plan.
          </p>
          <p>
            <strong>Refund Policy:</strong> Subscriptions purchased via Google Play Billing are subject to Google Play&apos;s refund policies. For Razorpay transactions, fees are generally non-refundable for partial or unused billing periods; however, verified duplicate charges or failed plan activations will be refunded or credited within 7 business days when reported to <a href="mailto:info.haajariapp@gmail.com" className="text-brand-orange underline">info.haajariapp@gmail.com</a>.
          </p>
        </div>
      )
    },
    {
      num: '12',
      title: 'Eligibility & Contact',
      content: (
        <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
          Haajari Manager is intended for business and workforce users aged 18 years and older. For questions, billing support, or grievance redressal, contact <strong>Sandeep Pandit</strong> at <a href="mailto:info.haajariapp@gmail.com" className="text-brand-orange underline">info.haajariapp@gmail.com</a> or <a href="tel:+917057942248" className="text-brand-orange underline">+91 70579 42248</a>.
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
        <title>Terms &amp; Conditions — Haajari Manager</title>
        <meta name="description" content="Terms and Conditions governing the use of Haajari Manager mobile application and web services." />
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
            <span>Print Terms</span>
          </button>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 md:p-10 mb-8 shadow-sm text-left">
          <div className="flex items-center gap-3 mb-4">
            <img src="/images/branding/app_icon_512.png" alt="Haajari Manager" className="w-10 h-10 rounded-2xl object-cover shadow-md shadow-orange-500/20" />
            <span className="font-sans font-bold text-lg text-slate-800 dark:text-white">
              Haajari Manager (India)
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white tracking-tight mb-2 flex items-center gap-2">
            <HiOutlineDocumentText className="w-8 h-8 text-orange-500" />
            <span>Terms &amp; Conditions</span>
          </h1>

          <p className="text-sm text-slate-500 dark:text-slate-400">
            Please read these terms carefully before using Haajari Manager.
          </p>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap gap-4 text-xs font-semibold text-slate-400">
            <span>Governing Law: Nashik, Maharashtra, India</span>
            <span>Effective Version: 2026-12-01</span>
          </div>
        </div>

        <div className="space-y-6 text-left">
          {sections.map((sec, idx) => (
            <section
              key={idx}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm"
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
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;
