import React from 'react';
import { Modal } from './ui/Modal';
import { Crown, Zap, BarChart, MessageSquare, Check, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const proFeatures = [
    { icon: Zap, text: 'Advanced AI Content Generation' },
    { icon: BarChart, text: 'Deeper Analytics & Insights' },
    { icon: MessageSquare, text: 'Omnichannel CRM Integration' },
    { icon: Crown, text: 'Exclusive Pro-tier Products' },
    { icon: Check, text: 'Higher Commission Rates' },
];

export const UpgradeModal: React.FC<UpgradeModalProps> = ({ isOpen, onClose }) => {
  const handleUpgrade = () => {
    onClose();
    toast.success('Thank you for your interest! Pro plans are coming soon.');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Upgrade to SVO AI Pro">
      <div className="text-center">
        <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <Crown className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Unlock Your Full Potential</h3>
        <p className="text-slate-400 max-w-md mx-auto mb-8">
          Go Pro to access exclusive features designed to maximize your earnings and streamline your workflow.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {proFeatures.map((feature, index) => (
          <div key={index} className="flex items-center space-x-3 p-3 bg-slate-700/50 rounded-lg">
            <feature.icon className="w-5 h-5 text-primary-400 flex-shrink-0" />
            <span className="text-slate-300 text-sm">{feature.text}</span>
          </div>
        ))}
      </div>

      <div className="bg-primary-500/10 border border-primary-500/20 rounded-xl p-6 flex items-center justify-between">
        <div>
          <span className="text-lg font-medium text-slate-300">Pro Plan</span>
          <p className="text-3xl font-bold text-white">$49<span className="text-lg font-medium text-slate-400">/month</span></p>
        </div>
        <button
          onClick={handleUpgrade}
          className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center space-x-2"
        >
          <span>Upgrade Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </Modal>
  );
};
