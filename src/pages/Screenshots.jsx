import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiCheck, HiPlus, HiChevronRight, HiDatabase, HiSparkles,
  HiQrcode, HiLocationMarker, HiDocumentReport, HiCurrencyRupee,
  HiShieldCheck, HiCamera, HiClipboardList
} from 'react-icons/hi';
import { FaBrain } from 'react-icons/fa';

const SCREENSHOT_TABS = [
  'All',
  'Navigation & Tabs',
  'Dashboard',
  'Attendance',
  'Site Control',
  'Payroll',
  'Ask HAI',
  'Reports',
  'Roles & Trades'
];

const Screenshots = () => {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('All');

  const tabs = SCREENSHOT_TABS;

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam && SCREENSHOT_TABS.includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [searchParams]);

  const screens = [
    {
      id: 'Navigation & Tabs',
      title: '5-Tab Floating Pill & QR Dock',
      description: 'Real FloatingPillNavigation with 5 role-specific slots and an elevated center Scan QR button for instant Contractor, Supervisor & Worker linking.',
      badge: 'Tab Center',
      render: () => (
        <div className="bg-[#0b132b] text-white p-4 h-full flex flex-col justify-between font-sans select-none text-left">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-brand-orange mb-2">Role-Based Tab Bar</p>
            <div className="bg-[#1c2541] rounded-2xl p-3 border border-white/10 mb-3">
              <p className="text-[11px] font-bold text-white mb-1.5">Contractor &amp; Supervisor</p>
              <div className="grid grid-cols-5 gap-1 text-center text-[8px] text-slate-300">
                <div className="bg-white/5 rounded-lg p-1.5"><span className="block text-xs">📊</span>Dashboard</div>
                <div className="bg-white/5 rounded-lg p-1.5"><span className="block text-xs">🔗</span>Connection</div>
                <div className="bg-brand-orange rounded-lg p-1.5 text-white font-bold"><span className="block text-xs">📷</span>Scan QR</div>
                <div className="bg-white/5 rounded-lg p-1.5"><span className="block text-xs">💰</span>Payroll</div>
                <div className="bg-white/5 rounded-lg p-1.5"><span className="block text-xs">🏗️</span>Site Ctrl</div>
              </div>
            </div>

            <div className="bg-[#1c2541] rounded-2xl p-3 border border-white/10">
              <p className="text-[11px] font-bold text-white mb-1.5">Worker / Labour</p>
              <div className="grid grid-cols-5 gap-1 text-center text-[8px] text-slate-300">
                <div className="bg-white/5 rounded-lg p-1.5"><span className="block text-xs">🏠</span>Home</div>
                <div className="bg-white/5 rounded-lg p-1.5"><span className="block text-xs">📸</span>Site Cam</div>
                <div className="bg-brand-orange rounded-lg p-1.5 text-white font-bold"><span className="block text-xs">📷</span>Scan QR</div>
                <div className="bg-white/5 rounded-lg p-1.5"><span className="block text-xs">📋</span>Summary</div>
                <div className="bg-white/5 rounded-lg p-1.5"><span className="block text-xs">👤</span>Profile</div>
              </div>
            </div>
          </div>

          {/* Floating Pill Dock Preview */}
          <div className="relative mt-4">
            <div className="bg-[#141d38] border border-white/15 rounded-full px-3 py-2 flex items-center justify-between text-[8px] text-slate-300 shadow-xl">
              <span className="text-brand-orange font-bold">Dashboard</span>
              <span>Connection</span>
              <span className="w-9 h-9 -mt-5 rounded-full bg-brand-orange text-white flex items-center justify-center shadow-lg shadow-brand-orange/40 border-2 border-[#0b132b]">
                <HiQrcode className="w-4 h-4" />
              </span>
              <span>Payroll</span>
              <span>Site Ctrl</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'Dashboard',
      title: 'Contractor & Supervisor Dashboard',
      description: 'Live overview of today’s attendance, active sites, worker stats, and quick actions — synced in real time via Socket.IO.',
      badge: 'Control Center',
      render: () => (
        <div className="bg-[#0b132b] text-white p-4 h-full flex flex-col font-sans select-none text-left">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <img src="/images/roles/role_contractor.png" alt="Contractor" className="w-8 h-8 rounded-full bg-brand-orange/20 object-contain p-0.5" />
              <div>
                <p className="text-[9px] text-gray-400">Contractor Workspace</p>
                <p className="text-xs font-bold">Site Command</p>
              </div>
            </div>
            <span className="bg-brand-orange/20 text-brand-orange text-[9px] px-2 py-0.5 rounded-full font-bold">PRO</span>
          </div>

          <div className="bg-gradient-to-br from-brand-orange to-orange-600 rounded-2xl p-3 mb-3 shadow-lg">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[11px] font-semibold text-orange-100">Today&apos;s Attendance</span>
              <span className="text-base font-extrabold">88%</span>
            </div>
            <div className="w-full bg-black/20 rounded-full h-1.5 mb-2.5">
              <div className="bg-white h-1.5 rounded-full" style={{ width: '88%' }} />
            </div>
            <div className="grid grid-cols-4 text-center gap-1 text-[9px]">
              <div><p className="text-orange-100">Present</p><p className="font-bold">35</p></div>
              <div><p className="text-orange-100">Absent</p><p className="font-bold">3</p></div>
              <div><p className="text-orange-100">Half Day</p><p className="font-bold">2</p></div>
              <div><p className="text-orange-100">Overtime</p><p className="font-bold">4</p></div>
            </div>
          </div>

          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">Quick Operations</p>
          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="bg-[#1c2541] p-2 rounded-xl flex items-center gap-2 border border-white/5">
              <div className="w-6 h-6 rounded-lg bg-blue-500/15 flex items-center justify-center text-blue-400"><HiPlus className="w-3.5 h-3.5" /></div>
              <span className="text-[10px] font-bold">Add Worker</span>
            </div>
            <div className="bg-[#1c2541] p-2 rounded-xl flex items-center gap-2 border border-white/5">
              <div className="w-6 h-6 rounded-lg bg-green-500/15 flex items-center justify-center text-green-400"><HiCheck className="w-3.5 h-3.5" /></div>
              <span className="text-[10px] font-bold">Attendance</span>
            </div>
            <div className="bg-[#1c2541] p-2 rounded-xl flex items-center gap-2 border border-white/5">
              <div className="w-6 h-6 rounded-lg bg-purple-500/15 flex items-center justify-center text-purple-400"><FaBrain className="w-3 h-3" /></div>
              <span className="text-[10px] font-bold">Ask HAI</span>
            </div>
            <div className="bg-[#1c2541] p-2 rounded-xl flex items-center gap-2 border border-white/5">
              <div className="w-6 h-6 rounded-lg bg-yellow-500/15 flex items-center justify-center text-yellow-400"><HiDatabase className="w-3.5 h-3.5" /></div>
              <span className="text-[10px] font-bold">Reports</span>
            </div>
          </div>

          <div className="bg-[#1c2541] rounded-xl p-2.5 border border-white/5 mt-auto">
            <div className="flex justify-between items-center text-[10px]">
              <span className="font-bold">Active Site • GPS Verified</span>
              <span className="text-green-400 font-bold">Online</span>
            </div>
            <p className="text-[9px] text-slate-400 mt-0.5">23 Indian Languages • Socket.IO Live</p>
          </div>
        </div>
      )
    },
    {
      id: 'Attendance',
      title: 'Daily & Monthly Attendance Grid',
      description: 'Mark Present, Absent, Half-Day, or Overtime with foreground GPS verification, plus a monthly spreadsheet grid.',
      badge: 'AttendanceScreen',
      render: () => (
        <div className="bg-[#0b132b] text-white p-4 h-full flex flex-col font-sans select-none text-left">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold">Monthly Grid</span>
            <span className="text-[9px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full flex items-center gap-1">
              <HiLocationMarker className="w-3 h-3" /> GPS Ready
            </span>
          </div>

          <div className="space-y-2 flex-1">
            {[
              { name: 'Ramesh Mistri', trade: 'Bandhkam', rate: '₹850/day', status: 'P', color: 'bg-green-500' },
              { name: 'Suresh Yadav', trade: 'Plaster', rate: '₹750/day', status: 'OT', color: 'bg-purple-500' },
              { name: 'Karan Sutar', trade: 'Sutar', rate: '₹800/day', status: 'HD', color: 'bg-yellow-500' },
              { name: 'Anita Bai', trade: 'Bai', rate: '₹550/day', status: 'P', color: 'bg-green-500' },
            ].map((w, idx) => (
              <div key={idx} className="bg-[#1c2541] rounded-xl p-2.5 border border-white/5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-bold">{w.name}</p>
                  <p className="text-[9px] text-slate-400">{w.trade} • {w.rate}</p>
                </div>
                <span className={`${w.color} text-white text-[10px] font-bold px-2.5 py-1 rounded-lg`}>
                  {w.status}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 bg-[#1c2541] rounded-xl p-2.5 border border-white/5 flex justify-between text-[9px] text-slate-300">
            <span>P: Present</span>
            <span>HD: Half Day</span>
            <span>OT: Overtime</span>
            <span>A: Absent</span>
          </div>
        </div>
      )
    },
    {
      id: 'Site Control',
      title: 'Site Detail Control Center',
      description: 'All site operations in one place: Daily Work, Morning/Evening Photos, Materials, Site Expenses, Instructions, Issues & SOS, and DPR.',
      badge: 'SiteControlDashboard',
      render: () => (
        <div className="bg-[#0b132b] text-white p-4 h-full flex flex-col font-sans select-none text-left">
          <div className="mb-3">
            <p className="text-[9px] text-brand-orange font-bold uppercase tracking-wider">SiteDetailControlScreen</p>
            <h4 className="text-xs font-bold">Site Operations Hub</h4>
          </div>
          <div className="grid grid-cols-2 gap-2 flex-1">
            {[
              { icon: HiClipboardList, label: 'Daily Work', sub: 'Tasks & logs' },
              { icon: HiCamera, label: 'Site Photos', sub: 'Morning / Eve GPS' },
              { icon: HiDatabase, label: 'Materials', sub: 'Stock & requests' },
              { icon: HiCurrencyRupee, label: 'Site Expenses', sub: 'Bills & receipts' },
              { icon: HiSparkles, label: 'Instructions', sub: 'Text, voice & call' },
              { icon: HiShieldCheck, label: 'Issues & SOS', sub: 'Safety alerts' },
            ].map((item, i) => (
              <div key={i} className="bg-[#1c2541] rounded-xl p-2.5 border border-white/5 flex flex-col justify-between">
                <item.icon className="w-4 h-4 text-brand-orange mb-1" />
                <div>
                  <p className="text-[10px] font-bold">{item.label}</p>
                  <p className="text-[8px] text-slate-400">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-2 bg-brand-orange/15 border border-brand-orange/30 rounded-xl p-2 text-center text-[10px] font-bold text-brand-orange">
            Daily Progress Reports (DPR) + Approval
          </div>
        </div>
      )
    },
    {
      id: 'Payroll',
      title: 'Payroll, Peshgi & Handovers',
      description: 'Automated wage calculation from attendance, advance (peshgi) deductions, payment handover menu with proofs, and salary slips.',
      badge: 'SummaryScreen',
      render: () => (
        <div className="bg-[#0b132b] text-white p-4 h-full flex flex-col font-sans select-none text-left">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-bold">Payroll &amp; Peshgi</span>
            <span className="text-[9px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded-full">Auto-Calc</span>
          </div>

          <div className="bg-[#1c2541] rounded-2xl p-3 border border-white/10 mb-3 space-y-2">
            <div className="flex justify-between text-[10px]">
              <span className="text-slate-400">Gross Wages</span>
              <span className="font-bold text-white">₹68,400</span>
            </div>
            <div className="flex justify-between text-[10px]">
              <span className="text-slate-400">Peshgi (Advances)</span>
              <span className="font-bold text-red-400">- ₹12,500</span>
            </div>
            <div className="border-t border-white/10 pt-2 flex justify-between text-xs">
              <span className="font-bold text-brand-orange">Net Payable</span>
              <span className="font-extrabold text-green-400">₹55,900</span>
            </div>
          </div>

          <div className="space-y-2 flex-1">
            <div className="bg-[#1c2541] rounded-xl p-2.5 border border-white/5 flex items-center justify-between text-[10px]">
              <span>Payment Handover Menu</span>
              <HiChevronRight className="w-4 h-4 text-brand-orange" />
            </div>
            <div className="bg-[#1c2541] rounded-xl p-2.5 border border-white/5 flex items-center justify-between text-[10px]">
              <span>Upload Payment Proof</span>
              <HiChevronRight className="w-4 h-4 text-brand-orange" />
            </div>
            <div className="bg-[#1c2541] rounded-xl p-2.5 border border-white/5 flex items-center justify-between text-[10px]">
              <span>Download PDF Salary Slip</span>
              <HiChevronRight className="w-4 h-4 text-brand-orange" />
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'Ask HAI',
      title: 'Ask HAI — Groq & Gemini AI',
      description: 'RAG-powered AI assistant & voice entry in English, Hindi, Hinglish, and Marathi for instant attendance and salary answers.',
      badge: 'AI Assistant',
      render: () => (
        <div className="bg-[#0b132b] text-white p-4 h-full flex flex-col font-sans select-none text-left">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/10">
            <div className="w-7 h-7 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange">
              <FaBrain className="w-3.5 h-3.5" />
            </div>
            <div>
              <p className="text-xs font-bold">Ask HAI</p>
              <p className="text-[9px] text-slate-400">Groq &amp; Gemini • Read-Only Safe</p>
            </div>
          </div>

          <div className="space-y-2.5 flex-1 text-[10px]">
            <div className="bg-brand-orange text-white p-2.5 rounded-2xl rounded-tr-sm ml-4">
              &ldquo;Is mahine ka total peshgi aur net payable kitna hai?&rdquo;
            </div>
            <div className="bg-[#1c2541] text-slate-200 p-2.5 rounded-2xl rounded-tl-sm mr-2 border border-white/5 space-y-1">
              <p className="font-bold text-brand-orange">HAI Summary:</p>
              <p>• Gross Wages: ₹68,400</p>
              <p>• Total Peshgi: ₹12,500</p>
              <p className="font-bold text-green-400">• Net Payable: ₹55,900</p>
            </div>
          </div>

          <div className="mt-2 bg-[#1c2541] rounded-full px-3 py-2 border border-white/10 flex items-center justify-between text-[9px] text-slate-400">
            <span>Ask in Hindi, Hinglish, Marathi...</span>
            <span className="text-brand-orange font-bold">🎤 Voice</span>
          </div>
        </div>
      )
    },
    {
      id: 'Reports',
      title: 'PDF, Excel / CSV & Print Reports',
      description: 'Export Attendance PDFs, Payment Summary PDFs, Salary Slips, CSV/Excel spreadsheets, and Print HTML.',
      badge: 'exportRoutes',
      render: () => (
        <div className="bg-[#0b132b] text-white p-4 h-full flex flex-col font-sans select-none text-left">
          <div className="flex items-center gap-2 mb-3">
            <HiDocumentReport className="w-5 h-5 text-brand-orange" />
            <span className="text-xs font-bold">Export &amp; Reports</span>
          </div>
          <div className="space-y-2 flex-1">
            {[
              { name: 'Attendance PDF', tag: 'PDF' },
              { name: 'Payment Summary & Salary Slips', tag: 'PDF' },
              { name: 'Monthly Grid Spreadsheet', tag: 'CSV / Excel' },
              { name: 'Daily Progress Report (DPR)', tag: 'Print HTML' },
            ].map((rep, i) => (
              <div key={i} className="bg-[#1c2541] rounded-xl p-3 border border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-bold">{rep.name}</span>
                <span className="text-[9px] font-bold bg-brand-orange/20 text-brand-orange px-2 py-0.5 rounded">{rep.tag}</span>
              </div>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 'Roles & Trades',
      title: '3 Roles & 10+ Worker Categories',
      description: 'Dedicated workspaces for Contractors, Supervisors, and Workers with built-in Indian construction trade categories.',
      badge: 'Role Assets',
      render: () => (
        <div className="bg-[#0b132b] text-white p-4 h-full flex flex-col font-sans select-none text-left">
          <p className="text-[10px] font-bold uppercase tracking-wider text-brand-orange mb-2">App Roles</p>
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="bg-[#1c2541] rounded-xl p-2 text-center border border-white/5">
              <img src="/images/roles/role_contractor.png" alt="Contractor" className="w-10 h-10 mx-auto object-contain mb-1" />
              <p className="text-[9px] font-bold">Contractor</p>
            </div>
            <div className="bg-[#1c2541] rounded-xl p-2 text-center border border-white/5">
              <img src="/images/roles/role_supervisor.png" alt="Supervisor" className="w-10 h-10 mx-auto object-contain mb-1" />
              <p className="text-[9px] font-bold">Supervisor</p>
            </div>
            <div className="bg-[#1c2541] rounded-xl p-2 text-center border border-white/5">
              <img src="/images/roles/role_labour.png" alt="Worker" className="w-10 h-10 mx-auto object-contain mb-1" />
              <p className="text-[9px] font-bold">Worker</p>
            </div>
          </div>

          <p className="text-[10px] font-bold uppercase tracking-wider text-brand-orange mb-2">Skill Categories</p>
          <div className="grid grid-cols-3 gap-2 flex-1">
            {[
              { name: 'Bandhkam', img: '/images/categories/cat_bandkam.png' },
              { name: 'Mistri', img: '/images/categories/cat_mistri.png' },
              { name: 'Plaster', img: '/images/categories/cat_plaster.png' },
              { name: 'Tiles', img: '/images/categories/cat_tiles.png' },
              { name: 'Sutar', img: '/images/categories/cat_sutar.png' },
              { name: 'Electrician', img: '/images/categories/cat_electrician.png' },
            ].map((c) => (
              <div key={c.name} className="bg-[#1c2541] rounded-xl p-1.5 text-center border border-white/5 flex flex-col items-center justify-center">
                <img src={c.img} alt={c.name} className="w-7 h-7 object-contain mb-0.5" />
                <p className="text-[8px] text-slate-300 font-semibold">{c.name}</p>
              </div>
            ))}
          </div>
        </div>
      )
    }
  ];

  const filteredScreens = activeTab === 'All' ? screens : screens.filter(s => s.id === activeTab);

  return (
    <div className="bg-brand-navyDeep text-white min-h-screen py-16 md:py-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="section-badge mb-3">App Interface</span>
          <h1 className="section-heading text-white mb-5">
            Haajari Manager <span className="gradient-text">Screens &amp; Navigation</span>
          </h1>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed">
            Explore the real 5-tab Floating Pill navigation, Contractor/Supervisor/Worker workspaces, Site Control Center, Payroll &amp; Peshgi, and Ask HAI AI.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-5xl mx-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full text-xs font-bold tracking-wide transition-all duration-300 border ${
                activeTab === tab
                  ? 'bg-brand-orange border-brand-orange text-white shadow-lg shadow-brand-orange/30'
                  : 'bg-white/5 border-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Dynamic Showcase Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          <AnimatePresence mode="popLayout">
            {filteredScreens.map((screen) => (
              <motion.div
                key={screen.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="bg-white/5 border border-white/10 backdrop-blur-md rounded-3xl p-6 flex flex-col justify-between hover:border-brand-orange/30 transition-all duration-300 group"
              >
                <div className="phone-mockup mx-auto w-[250px] h-[480px] flex-shrink-0 mb-6 border border-white/10 relative shadow-2xl transition duration-500 group-hover:scale-[1.02]">
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-[#0b132b] rounded-full z-20 flex items-center justify-center gap-1.5 px-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-800"></span>
                    <span className="w-8 h-1 rounded-full bg-gray-700"></span>
                  </div>

                  <div className="phone-mockup-screen w-full h-full overflow-hidden border border-white/5 pt-8 rounded-[2rem] bg-[#0b132b]">
                    {screen.render()}
                  </div>
                </div>

                <div className="text-left mt-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-orange bg-brand-orange/10 px-2 py-0.5 rounded">
                      {screen.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-1 text-white">{screen.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{screen.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Real App Media & Compilation Section */}
        <div className="bg-gradient-to-r from-brand-navyDark/90 to-brand-navyDeep/95 border border-white/10 backdrop-blur-md rounded-3xl p-8 md:p-12 text-center relative overflow-hidden space-y-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/5 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="max-w-3xl mx-auto">
            <span className="section-badge mb-3">Actual App Visuals</span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4">App Screenshots &amp; Brand Assets</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Real visuals from the Haajari Manager mobile app — including onboarding, active site screens, role illustrations, and trade category icons.
            </p>
          </div>

          <div className="glass-card p-4 rounded-3xl inline-block max-w-full">
            <img
              src="/screenshots/app_screens.jpg"
              alt="Haajari Manager App Screens"
              className="rounded-2xl shadow-2xl max-w-full md:max-w-2xl mx-auto border border-white/5"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5">
              <img src="/images/backgrounds/get_started_bg.jpg" alt="Get Started Screen Background" className="w-full h-44 object-cover" />
              <p className="text-xs font-semibold text-slate-300 py-2.5">Onboarding &amp; Get Started</p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5">
              <img src="/images/backgrounds/login_site_bg.jpg" alt="Login Site Background" className="w-full h-44 object-cover" />
              <p className="text-xs font-semibold text-slate-300 py-2.5">Role-Based Login &amp; OTP</p>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5">
              <img src="/images/backgrounds/golden_hour_site.jpg" alt="Active Construction Site" className="w-full h-44 object-cover" />
              <p className="text-xs font-semibold text-slate-300 py-2.5">Site Control &amp; DPRs</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Screenshots;
