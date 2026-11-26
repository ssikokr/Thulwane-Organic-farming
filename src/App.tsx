import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { FarmerDashboard } from './components/dashboard/FarmerDashboard';
import { FarmerRegistrationWizard } from './components/registration/FarmerRegistrationWizard';
import { AnnouncementsView } from './components/notices/AnnouncementsView';
import { FaqHelpView } from './components/help/FaqHelpView';
import { AuthModal } from './components/auth/AuthModal';
import { Sprout } from 'lucide-react';

const MainAppContent: React.FC = () => {
  const { activeView, currentUser, authLoading, appError, backendConfigured, isPasswordRecovery } = useApp();

  if (!backendConfigured) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <div className="max-w-lg rounded-2xl border border-amber-300 bg-white p-6 shadow">
          <h1 className="text-lg font-bold text-gray-900">Supabase setup required</h1>
          <p className="mt-2 text-sm text-gray-700">{appError}</p>
          <p className="mt-2 text-xs text-gray-500">
            Follow the Supabase setup steps in README.md, then restart the development server.
          </p>
        </div>
      </main>
    );
  }

  if (authLoading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <p role="status" className="text-sm font-semibold text-green-800">Connecting securely to Supabase…</p>
      </main>
    );
  }

  const renderView = () => {
    if (isPasswordRecovery) return <AuthModal />;
    if (!currentUser && activeView !== 'faq' && activeView !== 'announcements') {
      return <AuthModal />;
    }

    switch (activeView) {
      case 'dashboard':
        return <FarmerDashboard />;
      case 'register':
        return <FarmerRegistrationWizard />;
      case 'announcements':
        return <AnnouncementsView />;
      case 'faq':
        return <FaqHelpView />;
      default:
        return <FarmerDashboard />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-6 lg:p-8">
        {appError && (
          <div role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            {appError}
          </div>
        )}
        {renderView()}
      </main>
      <footer className="bg-green-900 text-green-200 py-6 px-4 border-t border-green-800 text-center text-xs space-y-2 mt-8">
        <div className="flex items-center justify-center gap-2 text-white font-semibold">
          <Sprout className="w-4 h-4 text-emerald-400" />
          <span>Soweto Market Supplier Development Programme 2026</span>
        </div>
        <p className="max-w-md mx-auto text-green-300">
          Empowering emerging and established farmers across Gauteng with direct market access and cold chain workshops.
        </p>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}