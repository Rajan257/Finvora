import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Packages from './components/Packages';
import HowItWorks from './components/HowItWorks';
import OperatingControls from './components/OperatingControls';
import TargetCustomers from './components/TargetCustomers';
import Certificates from './components/Certificates';
import EnquirySection from './components/EnquirySection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import AdminEnquiriesModal from './components/AdminEnquiriesModal';
import LegalModal from './components/LegalModal';
import AuthModal from './components/AuthModal';
import GSTCalculator from './components/GSTCalculator';
import IncomeTaxCalculator from './components/IncomeTaxCalculator';
import DSCTokenServices from './components/DSCTokenServices';
import EPFOESICServices from './components/EPFOESICServices';
import ServiceFormModal from './components/ServiceFormModal';
import { authClient } from './lib/auth-client';

export default function App() {
  const { data: session } = authClient.useSession();
  const [enquiryCount, setEnquiryCount] = useState(0);
  const [isConsultModalOpen, setIsConsultModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [authModalState, setAuthModalState] = useState({ isOpen: false, mode: 'signin' });
  const [legalModalState, setLegalModalState] = useState({ isOpen: false, mode: 'privacy' });

  const [serviceFormModal, setServiceFormModal] = useState({ isOpen: false, serviceName: '' });

  const [formInitialValues, setFormInitialValues] = useState({
    fullName: '',
    email: '',
    businessType: '',
    serviceRequired: '',
    selectedPackage: ''
  });

  useEffect(() => {
    if (session?.user) {
      setFormInitialValues(prev => ({
        ...prev,
        fullName: prev.fullName || session.user.name || '',
        email: prev.email || session.user.email || ''
      }));
    }
  }, [session]);

  const loadCount = async () => {
    try {
      const res = await fetch('/api/enquiries');
      if (res.ok) {
        const data = await res.json();
        setEnquiryCount(data.count || (data.enquiries ? data.enquiries.length : 0));
      }
    } catch {

    }
  };

  useEffect(() => {
    loadCount();
  }, []);

  const handleOpenServiceForm = (serviceName) => {
    setServiceFormModal({ isOpen: true, serviceName });
  };

  const handleSelectService = (category, serviceName) => {
    setServiceFormModal({ isOpen: true, serviceName: serviceName || 'General Advisory' });
  };

  const handleSelectPackage = (packageName, price) => {
    setFormInitialValues(prev => ({
      ...prev,
      selectedPackage: `${packageName} (${price})`,
      serviceRequired: packageName === 'MIS & BUDGETING'
        ? 'Monthly MIS & Management Reports'
        : packageName === 'BUSINESS'
        ? 'Accounting & Bookkeeping + GST/TDS'
        : 'Accounting & Bookkeeping'
    }));
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCustomerType = (customerType) => {
    setFormInitialValues(prev => ({
      ...prev,
      businessType: customerType
    }));
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenConsultModal = (customValues = {}) => {
    setFormInitialValues(prev => ({
      ...prev,
      ...customValues
    }));
    setIsConsultModalOpen(true);
  };

  const handleOpenAuth = (mode = 'signin') => {
    setAuthModalState({ isOpen: true, mode });
  };

  const handleSignOut = async () => {
    try {
      await authClient.signOut();
    } catch (err) {
      console.error('Sign out error:', err);
    }
  };

  const handleOpenLegal = (mode = 'privacy') => {
    setLegalModalState({ isOpen: true, mode });
  };

  const handleEnquirySuccess = () => {
    loadCount();
  };

  return (
    <div className="finovara-app">
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <Navbar
        onOpenEnquiry={() => handleOpenConsultModal()}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
        enquiryCount={enquiryCount}
        onOpenAuth={handleOpenAuth}
        session={session}
        onSignOut={handleSignOut}
      />

      <main id="main-content">

        <Hero
          onOpenEnquiry={() => handleOpenConsultModal()}
          onSelectService={handleSelectService}
        />

        <Services onSelectService={handleSelectService} />

        <EPFOESICServices onOpenServiceForm={handleOpenServiceForm} />

        <DSCTokenServices onOpenServiceForm={handleOpenServiceForm} />

        <Packages onSelectPackage={handleSelectPackage} />

        <HowItWorks onOpenEnquiry={handleOpenConsultModal} />

        <OperatingControls />

        <TargetCustomers onSelectCustomerType={handleSelectCustomerType} />

        <Certificates onOpenEnquiry={handleOpenConsultModal} />

        <GSTCalculator />

        <IncomeTaxCalculator />

        <EnquirySection
          initialValues={formInitialValues}
          onSuccessEnquiry={handleEnquirySuccess}
        />

        <FAQSection onOpenEnquiry={handleOpenConsultModal} />
      </main>

      <Footer
        onOpenLegal={handleOpenLegal}
        onOpenEnquiry={() => handleOpenConsultModal()}
        onOpenAdmin={() => setIsAdminModalOpen(true)}
      />

      <EnquiryModal
        isOpen={isConsultModalOpen}
        onClose={() => setIsConsultModalOpen(false)}
        initialValues={formInitialValues}
        onSuccess={handleEnquirySuccess}
      />

      <AdminEnquiriesModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
      />

      <LegalModal
        isOpen={legalModalState.isOpen}
        mode={legalModalState.mode}
        onClose={() => setLegalModalState(prev => ({ ...prev, isOpen: false }))}
      />

      <AuthModal
        isOpen={authModalState.isOpen}
        initialMode={authModalState.mode}
        onClose={() => setAuthModalState(prev => ({ ...prev, isOpen: false }))}
      />

      <ServiceFormModal
        isOpen={serviceFormModal.isOpen}
        serviceName={serviceFormModal.serviceName}
        onClose={() => setServiceFormModal({ isOpen: false, serviceName: '' })}
        onSuccess={handleEnquirySuccess}
      />
    </div>
  );
}
