import React, { useState } from 'react';
import { 
  LayoutDashboard, Store, Package, Image, DollarSign, CreditCard, BookOpen, Crown, Settings, AlertTriangle
} from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import clsx from 'clsx';
import { UpgradeModal } from './UpgradeModal';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Store, label: 'Marketplace', path: '/marketplace' },
  { icon: Package, label: 'My Products', path: '/my-products' },
  { icon: Image, label: 'Media Library', path: '/media' },
  { icon: DollarSign, label: 'Commission', path: '/commission' },
  { icon: CreditCard, label: 'Payouts', path: '/payouts' },
  { icon: BookOpen, label: 'Learn', path: '/learn' },
];

export const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isUpgradeModalOpen, setUpgradeModalOpen] = useState(false);

  if (!user) return null;

  return (
    <>
      <UpgradeModal isOpen={isUpgradeModalOpen} onClose={() => setUpgradeModalOpen(false)} />
      <div className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col h-screen">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
            <div className="flex-1">
              <h3 className="font-medium text-white">{user.name}</h3>
              <p className="text-sm text-slate-400">{user.email}</p>
            </div>
            <Settings 
              onClick={() => navigate('/settings')}
              className="w-4 h-4 text-slate-400 cursor-pointer hover:text-white transition-colors" />
          </div>
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-slate-400">Complete Onboarding</span>
              <span className="text-orange-500">{user.onboardingProgress}%</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2">
              <div className="bg-orange-500 h-2 rounded-full transition-all duration-300" style={{ width: `${user.onboardingProgress}%` }} />
            </div>
            <p className="text-xs text-slate-500 mt-1">Finish profile to unlock features</p>
          </div>
        </div>
        <div className="p-4 border-b border-slate-800">
          <div className="bg-primary-500/10 border border-primary-500/20 rounded-lg p-3">
            <h4 className="text-sm font-medium text-primary-400 mb-1">Quick Guide</h4>
            <p className="text-xs text-slate-400">Pick products → Share links → Earn commissions</p>
          </div>
        </div>
        <nav className="flex-1 p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname.startsWith(item.path);
              return (
                <li key={item.path}>
                  <button
                    onClick={() => navigate(item.path)}
                    className={clsx(
                      'w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors',
                      isActive ? 'bg-primary-500 text-white' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                    )}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="p-4 border-t border-slate-800">
          {!user.isProMember && (
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-4 text-center">
              <Crown className="w-6 h-6 mx-auto mb-2 text-white" />
              <h4 className="font-medium text-white mb-1">Go Pro</h4>
              <p className="text-xs text-orange-100 mb-3">Unlock advanced AI tools & higher commissions</p>
              <button 
                onClick={() => setUpgradeModalOpen(true)}
                className="w-full bg-white text-orange-600 text-sm font-medium py-2 rounded-lg hover:bg-orange-50 transition-colors">
                Upgrade Now
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
