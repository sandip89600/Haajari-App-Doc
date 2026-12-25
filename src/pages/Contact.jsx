import React from 'react';
import { motion } from 'framer-motion';
import {
  HiPhone,
  HiMail,
  HiGlobeAlt,
  HiLocationMarker,
  HiSparkles,
  HiClock,
  HiShieldCheck,
} from 'react-icons/hi';
import { FaInstagram, FaLinkedin, FaYoutube, FaWhatsapp } from 'react-icons/fa';
import Breadcrumbs from '../components/Breadcrumbs';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  }),
};

const Contact = () => {
  return (
    <div className="py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs />

        {/* Header Info */}
        <section className="text-center max-w-3xl mx-auto space-y-4">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="section-badge"
          >
            <HiSparkles className="w-3.5 h-3.5" />
            Direct Support &amp; Sales
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.06 }}
            className="section-heading"
          >
            Connect With <span className="gradient-text">Haajari Manager</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.14 }}
            className="section-subheading mx-auto"
          >
            Reach our team directly on WhatsApp, phone, or email for onboarding, Enterprise quotes, and support.
          </motion.p>
        </section>

        {/* Primary WhatsApp & Direct Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Primary WhatsApp CTA Card */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={0}
            className="lg:col-span-6 rounded-3xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 text-white p-8 md:p-10 shadow-xl flex flex-col justify-between relative overflow-hidden"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
            <div className="space-y-5 relative z-10 text-left">
              <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center">
                <FaWhatsapp className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Instant WhatsApp Support
              </h2>
              <p className="text-sm sm:text-base text-emerald-50/90 leading-relaxed">
                Chat directly with our support &amp; onboarding team on WhatsApp for quick help with sites, subscriptions, Enterprise quotes, or account queries.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-200">WhatsApp Number</p>
                  <p className="text-sm font-bold mt-0.5">+91 70579 42248</p>
                </div>
                <div className="rounded-2xl bg-white/10 border border-white/15 p-3.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-200">Support Hours</p>
                  <p className="text-sm font-bold mt-0.5">Mon – Sat, 9 AM – 7 PM</p>
                </div>
              </div>
            </div>

            <div className="pt-8 relative z-10 flex flex-wrap gap-3">
              <a
                href="https://wa.me/917057942248?text=Hello%20Haajari%20Manager%20Support%20Team,%20I%20need%20help."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-emerald-700 hover:bg-emerald-50 font-extrabold text-sm shadow-lg transition hover:scale-[1.03]"
              >
                <FaWhatsapp className="w-5 h-5" />
                <span>Message on WhatsApp</span>
              </a>
              <a
                href="tel:+917057942248"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-bold text-sm border border-white/25 transition"
              >
                <HiPhone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Company & Grievance Information */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            custom={1}
            className="lg:col-span-6 glass-card rounded-3xl p-8 md:p-10 space-y-6 text-left flex flex-col justify-between"
          >
            <div className="space-y-6">
              <h2 className="text-xl font-extrabold text-brand-navy dark:text-white flex items-center gap-2">
                <HiSparkles className="w-5 h-5 text-brand-orange" />
                <span>Official Contact Details</span>
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60 space-y-1.5">
                  <div className="flex items-center gap-2 text-brand-orange text-xs font-bold uppercase tracking-wider">
                    <HiMail className="w-4 h-4" />
                    <span>Email &amp; Grievance</span>
                  </div>
                  <a
                    href="mailto:info.haajariapp@gmail.com"
                    className="text-sm font-bold text-brand-navy dark:text-white hover:text-brand-orange transition block break-all"
                  >
                    info.haajariapp@gmail.com
                  </a>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Grievance Officer: Sandeep Pandit (Response within 7 business days)
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60 space-y-1.5">
                  <div className="flex items-center gap-2 text-brand-orange text-xs font-bold uppercase tracking-wider">
                    <HiGlobeAlt className="w-4 h-4" />
                    <span>Google Play Store</span>
                  </div>
                  <a
                    href="https://play.google.com/store/apps/details?id=com.haajari.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-brand-navy dark:text-white hover:text-brand-orange transition block"
                  >
                    Haajari Manager on Play Store
                  </a>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Package ID: com.haajari.app
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60 space-y-1.5">
                  <div className="flex items-center gap-2 text-brand-orange text-xs font-bold uppercase tracking-wider">
                    <HiLocationMarker className="w-4 h-4" />
                    <span>Data Fiduciary</span>
                  </div>
                  <p className="text-sm font-bold text-brand-navy dark:text-white">Haajari Manager (India)</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Nashik, Maharashtra, India</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/60 space-y-1.5">
                  <div className="flex items-center gap-2 text-brand-orange text-xs font-bold uppercase tracking-wider">
                    <HiClock className="w-4 h-4" />
                    <span>Support Hours</span>
                  </div>
                  <p className="text-sm font-bold text-brand-navy dark:text-white">Mon – Sat</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">9:00 AM – 7:00 PM IST</p>
                </div>
              </div>
            </div>

            {/* Social Links (ready for your custom URLs) */}
            <div className="pt-6 border-t border-slate-200/70 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Connect With Us</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-1">
                  <HiShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>User Privacy &amp; Data Controls</span>
                </p>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-pink-500/10 text-pink-500 hover:bg-pink-500 hover:text-white flex items-center justify-center transition duration-200"
                  title="Instagram"
                >
                  <FaInstagram className="w-5 h-5" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-blue-600/10 text-blue-600 hover:bg-blue-600 hover:text-white flex items-center justify-center transition duration-200"
                  title="LinkedIn"
                >
                  <FaLinkedin className="w-5 h-5" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-red-500/10 text-red-600 hover:bg-red-600 hover:text-white flex items-center justify-center transition duration-200"
                  title="YouTube"
                >
                  <FaYoutube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Location Map */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="glass-card rounded-3xl overflow-hidden h-64 relative shadow-sm"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120015.42436402434!2d73.72260275820314!3d19.997274000000014!2m3!1f0!2f0!3f0!3m2!1i1020!2i768!4f13.1!3m3!1m2!1s0x3bddeedab08182cd%3A0xb51e1882860fe3!2sNashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1714578990123!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Haajari Manager Office Map Nashik"
            className="grayscale contrast-125 dark:invert dark:opacity-80 transition duration-300"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
