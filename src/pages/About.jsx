import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { HiShieldCheck, HiCloud, HiCurrencyRupee, HiArrowRight } from 'react-icons/hi';

const About = () => {
  const problems = [
    {
      id: 'fraud',
      title: 'Attendance Fraud',
      description: 'Foreground GPS geofencing combined with morning & evening site photo logs eliminate proxy attendance and buddy punching.',
      icon: HiShieldCheck
    },
    {
      id: 'paperwork',
      title: 'Paper Register Loss',
      description: 'Replace torn paper diaries with a live cloud-synced monthly attendance grid, materials log, and Daily Progress Reports (DPRs).',
      icon: HiCloud
    },
    {
      id: 'disputes',
      title: 'Wage & Advance Disputes',
      description: 'Automated wage calculation tracks daily rates, half-days, overtime, worker advances, and payment handovers with proof uploads.',
      icon: HiCurrencyRupee
    }
  ];

  const milestones = [
    {
      quarter: 'Phase 1',
      status: 'Live',
      title: 'Attendance, Monthly Grid & QR Connections',
      description: 'Launched 5-tab Floating Pill navigation with center QR Scanner, Contractor/Supervisor/Worker roles, and 10+ worker skill categories.'
    },
    {
      quarter: 'Phase 2',
      status: 'Live',
      title: 'Site Control Center & Payment Handovers',
      description: 'Released Daily Work tasks, Morning/Evening site photos, Materials inventory, Site Expenses, Issues & Emergency SOS, and Advances/Payroll.'
    },
    {
      quarter: 'Phase 3',
      status: 'Live',
      title: 'Ask HAI AI (Groq & Gemini) + 23 Languages',
      description: 'Added RAG-powered Ask HAI assistant with voice entry in Hindi, Hinglish, Marathi, and English, plus full localization across 23 Indian languages.'
    },
    {
      quarter: 'Phase 4',
      status: 'Live',
      title: 'DPDP Act 2023 Compliance & Biometric Security',
      description: 'Implemented on-device biometric lock, new-device login security alerts, consent controls, and one-tap DPDP personal data export.'
    }
  ];


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <div className="bg-brand-grayBg dark:bg-brand-navyDeep transition-colors duration-300 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="section-badge mb-3">Our Story</span>
          <h1 className="section-heading mb-5">
            Building the Future of <span className="gradient-text">Construction Management</span>
          </h1>
          <p className="section-subheading mx-auto">
            Haajari Manager was built to bridge the gap between contractor offices and site activities. We digitize worker presence, protect payroll records, and power sites with AI.
          </p>
        </div>

        {/* What is Haajari Manager */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-28">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6 text-left"
          >
            <h2 className="text-2xl md:text-3xl font-extrabold text-brand-navy dark:text-white tracking-tight">
              What is Haajari Manager?
            </h2>
            <p className="text-gray-600 dark:text-slate-300 leading-relaxed text-sm md:text-base">
              Haajari Manager (India) is an online-first construction workforce and site management platform designed for Contractors, Site Supervisors, and Workers.
            </p>
            <p className="text-gray-600 dark:text-slate-300 leading-relaxed text-sm md:text-base">
              By replacing paper diaries with real-time Socket.IO cloud sync, Haajari Manager handles GPS-verified attendance, monthly grids, advances &amp; payroll, materials, site expenses, Daily Progress Reports, and Ask HAI AI in 23 Indian languages.
            </p>
            <div className="pt-2">
              <Link to="/features" className="btn-primary inline-flex">
                <span>Explore Features</span>
                <HiArrowRight />
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="h-[300px] sm:h-[400px] rounded-3xl border border-brand-orange/20 dark:border-white/10 flex items-end p-6 relative overflow-hidden shadow-xl"
          >
            <img
              src="/images/backgrounds/site_engineers.jpg"
              alt="Construction site engineers using Haajari Manager"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navyDeep/95 via-brand-navyDeep/40 to-transparent" />
            <div className="relative z-10 flex flex-col gap-3 text-left w-full">
              <div className="flex items-center gap-3">
                <img
                  src="/images/branding/app_icon_512.png"
                  alt="Haajari Manager Icon"
                  className="w-12 h-12 rounded-2xl shadow-lg shadow-brand-orange/30"
                />
                <div>
                  <p className="text-white font-bold text-base">Haajari Manager</p>
                  <p className="text-xs text-slate-300">com.haajari.app • 23 Indian Languages</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="bg-white/15 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold">👷 3 User Roles</span>
                <span className="bg-white/15 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold">📍 Foreground GPS</span>
                <span className="bg-white/15 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-bold">🤖 Ask HAI AI</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Problems We Solve */}
        <div className="mb-28 text-center">
          <span className="section-badge mb-3">Problems Solved</span>
          <h2 className="section-heading mb-12 text-brand-navy dark:text-white">Why We Built Haajari Manager</h2>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {problems.map((prob) => (
              <motion.div
                key={prob.id}
                variants={itemVariants}
                className="feature-card text-left"
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center mb-6">
                  <prob.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-brand-navy dark:text-white mb-2">{prob.title}</h3>
                <p className="text-xs text-gray-500 dark:text-slate-400 leading-relaxed">{prob.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="bg-brand-navy dark:bg-brand-navyDark text-white rounded-3xl p-10 md:p-16 mb-28 grid grid-cols-1 lg:grid-cols-2 gap-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="space-y-4 text-left">
            <span className="text-[10px] font-bold tracking-widest text-brand-orange uppercase">Our Mission</span>
            <h3 className="text-2xl font-extrabold leading-tight">To empower builders with simple, transparent, real-time tools that ensure fair records for every worker.</h3>
            <p className="text-slate-400 text-xs leading-relaxed max-w-lg">
              We design software specifically for Indian construction sites — supporting 23 regional languages, QR team linking, and transparent advance &amp; wage tracking.
            </p>
          </div>

          <div className="space-y-4 text-left border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pt-0 lg:pl-12">
            <span className="text-[10px] font-bold tracking-widest text-brand-orange uppercase">Our Vision</span>
            <h3 className="text-2xl font-extrabold leading-tight">To become the global standard for blue-collar workforce management and site analytics.</h3>
            <p className="text-slate-400 text-xs leading-relaxed max-w-lg">
              We see a future where worker verification, safety log records, material request chains, and daily contractor pay calculations are completely automated and dispute-free.
            </p>
          </div>
        </div>

        {/* Roadmap Timeline */}
        <div className="mb-28 text-center">
          <span className="section-badge mb-3">Roadmap</span>
          <h2 className="section-heading mb-16 text-brand-navy dark:text-white">Future Directions</h2>
          
          <div className="max-w-4xl mx-auto relative border-l border-gray-200 dark:border-white/10 text-left pl-6 sm:pl-8 space-y-12">
            {milestones.map((milestone, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Timeline dot */}
                <span className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full border-4 border-brand-grayBg dark:border-brand-navyDeep ${
                  milestone.status === 'Live' || milestone.status === 'Done' ? 'bg-green-500' : milestone.status === 'Current' ? 'bg-brand-orange animate-pulse' : 'bg-gray-400'
                }`}></span>
                
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 mb-1.5">
                  <span className="text-xs font-extrabold text-brand-orange bg-brand-orange/10 px-2 py-0.5 rounded w-max">
                    {milestone.quarter}
                  </span>
                  <span className="text-xs font-semibold text-gray-400">
                    Status: {milestone.status}
                  </span>
                </div>
                <h4 className="text-base font-bold text-brand-navy dark:text-white mb-1">{milestone.title}</h4>
                <p className="text-xs text-gray-500 dark:text-slate-400 leading-relaxed max-w-2xl">{milestone.description}</p>
              </motion.div>
            ))}
          </div>
        </div>


        {/* Bottom CTA */}
        <div className="text-center bg-white/50 dark:bg-white/5 border border-gray-100 dark:border-white/5 rounded-3xl p-10 md:p-14 max-w-4xl mx-auto shadow-sm">
          <h3 className="text-2xl font-extrabold text-brand-navy dark:text-white mb-2">Want to join our journey?</h3>
          <p className="text-gray-500 dark:text-slate-400 text-xs mb-6 max-w-md mx-auto">
            Contact us for investment enquiries, developer partnerships, or field trial requests.
          </p>
          <Link to="/contact" className="btn-primary inline-flex mx-auto">
            <span>Get in Touch</span>
            <HiArrowRight />
          </Link>
        </div>

      </div>
    </div>
  );
};

export default About;
