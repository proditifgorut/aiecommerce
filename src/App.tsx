import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { SubscriptionProvider } from './contexts/SubscriptionContext';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Marketplace } from './pages/Marketplace';
import { Login } from './pages/Login';
import { MyProducts } from './pages/MyProducts';
import { MediaLibrary } from './pages/MediaLibrary';
import { Commission } from './pages/Commission';
import { Payouts } from './pages/Payouts';
import { Learn } from './pages/Learn';
import { Settings } from './pages/Settings';
import { ComingSoon } from './pages/ComingSoon'; // Keep for routes not yet built if any

const AppContent: React.FC = () => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto mb-4"></div>
          <p className="text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex">
      <Sidebar />
      <main className="flex-1 overflow-hidden">
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/my-products" element={<MyProducts />} />
          <Route path="/media" element={<MediaLibrary />} />
          <Route path="/commission" element={<Commission />} />
          <Route path="/payouts" element={<Payouts />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <SubscriptionProvider>
        <Router>
          <Toaster
            position="top-right"
            toastOptions={{
              className: '',
              style: {
                border: '1px solid #334155',
                padding: '16px',
                color: '#f1f5f9',
                backgroundColor: '#1e293b',
              },
            }}
          />
          <AppContent />
        </Router>
      </SubscriptionProvider>
    </AuthProvider>
  );
}

export default App;
