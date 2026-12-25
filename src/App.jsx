import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';

// Main Pages
import Home from './pages/Home';
import Features from './pages/Features';
import About from './pages/About';
import Screenshots from './pages/Screenshots';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';

// Support & Resources Pages (Footer Only)
import HelpCenter from './pages/HelpCenter';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import QuickHelp from './pages/QuickHelp';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';
import AccountDeletion from './pages/AccountDeletion';

// Utilities
import NotFound from './pages/NotFound';

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider>
        <Router>
          <Helmet>
            <title>Haajari Manager — Construction Attendance, Site Control & Payroll</title>
            <meta name="description" content="Haajari Manager is a construction workforce & site management platform for Contractors, Supervisors, and Workers — with smart attendance, QR connections, Site Control, Peshgi & Payroll, Ask HAI AI assistant, and 23 Indian languages." />
            <meta name="keywords" content="Haajari Manager, construction attendance app, site control, workforce tracking, peshgi salary slip, Ask HAI AI, contractor app India, com.haajari.app" />
            <meta name="robots" content="index, follow" />
          </Helmet>
          <Layout>
            <Routes>
              {/* Main Routes (Navbar) */}
              <Route path="/" element={<Home />} />
              <Route path="/features" element={<Features />} />
              <Route path="/about" element={<About />} />
              <Route path="/screenshots" element={<Screenshots />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/contact" element={<Contact />} />

              {/* Support & Resources (Footer Only) */}
              <Route path="/help-center" element={<HelpCenter />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/quick-help" element={<QuickHelp />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsConditions />} />
              <Route path="/delete-account" element={<AccountDeletion />} />

              {/* Catch-all */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </Router>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
