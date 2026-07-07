import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Exchange from './pages/Exchange';
import AIInsights from './pages/AIInsights';
import TransferWizard from './pages/TransferWizard';
import TransferSuccess from './pages/TransferSuccess';
import BusinessDashboard from './pages/BusinessDashboard';
import ProviderPortal from './pages/ProviderPortal';
import KYCVerification from './components/security/KYCVerification';
import OTPOverlay from './components/security/OTPOverlay';
import { AppLayout } from './components/layout/AppLayout';

export const OTPContext = React.createContext<{ openOTP: (amount: string, recipient: string) => void }>({ openOTP: () => {} });

const AppRoutes = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const onboardingComplete = localStorage.getItem('onboardingComplete');
    if (!onboardingComplete && location.pathname !== '/onboarding') {
      navigate('/onboarding');
    }
  }, [navigate, location.pathname]);

  return (
      <Routes>
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/" element={<AppLayout><Dashboard /></AppLayout>} />
        <Route path="/exchange" element={<AppLayout><Exchange /></AppLayout>} />
        <Route path="/transfers" element={<AppLayout><Transfers /></AppLayout>} />
        <Route path="/wallet" element={<AppLayout><Wallet /></AppLayout>} />
        <Route path="/marketplace" element={<AppLayout><Marketplace /></AppLayout>} />
        <Route path="/ai-insights" element={<AppLayout><AIInsights /></AppLayout>} />
        <Route path="/kyc" element={<AppLayout><KYCVerification /></AppLayout>} />
        <Route path="/transfer-wizard" element={<AppLayout><TransferWizard /></AppLayout>} />
        <Route path="/transfer-success" element={<AppLayout><TransferSuccess /></AppLayout>} />
        <Route path="/business-dashboard" element={<AppLayout><BusinessDashboard /></AppLayout>} />
        <Route path="/provider-portal" element={<AppLayout><ProviderPortal /></AppLayout>} />
      </Routes>
  );
}

// Temporary Mock Pages
const Transfers = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
    <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
      <span className="text-4xl">💸</span>
    </div>
    <h1 className="text-2xl font-bold">International Transfers</h1>
    <p className="text-muted-foreground max-w-md">Send money to any bank account or mobile wallet globally with the best rates.</p>
  </div>
);

const Wallet = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
    <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
      <span className="text-4xl">💳</span>
    </div>
    <h1 className="text-2xl font-bold">Multi-Currency Wallet</h1>
    <p className="text-muted-foreground max-w-md">Manage your funds in USD, EUR, ETB and 10+ other currencies.</p>
  </div>
);

const Marketplace = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-4">
    <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center">
      <span className="text-4xl">🏪</span>
    </div>
    <h1 className="text-2xl font-bold">Provider Marketplace</h1>
    <p className="text-muted-foreground max-w-md">Banks and providers competing for your business with the best rates.</p>
  </div>
);

const App = () => {
  const [otpOpen, setOtpOpen] = useState(false);
  const [otpData, setOtpData] = useState({ amount: '', recipient: '' });

  const openOTP = (amount: string, recipient: string) => {
    setOtpData({ amount, recipient });
    setOtpOpen(true);
  };
  return (
    <OTPContext.Provider value={{ openOTP }}>
      <Router>
        <AppRoutes />
        <Toaster position="top-right" closeButton richColors />
        <OTPOverlay isOpen={otpOpen} onClose={() => setOtpOpen(false)} onVerify={() => { setOtpOpen(false); }} amount={otpData.amount} recipient={otpData.recipient} />
      </Router>
    </OTPContext.Provider>
  );
}

export default App;
