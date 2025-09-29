import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { PageHeader } from '../components/PageHeader';
import { User, Mail, Key, Bell, CreditCard } from 'lucide-react';
import toast from 'react-hot-toast';

export const Settings: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Profile updated successfully! (Demo)');
  };
  
  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
  const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

  return (
    <motion.div
      className="flex-1 flex flex-col h-screen overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <PageHeader title="Settings" description="Manage your profile, preferences, and account details." />
      
      <div className="flex-1 p-6 overflow-y-auto">
        <form onSubmit={handleSave} className="max-w-2xl mx-auto space-y-8">
          {/* Profile Section */}
          <motion.div variants={itemVariants} className="bg-slate-800 border border-slate-700 rounded-xl">
            <div className="p-6 border-b border-slate-700 flex items-center space-x-3"><User className="w-5 h-5 text-primary-400" /><h3 className="text-lg font-semibold text-white">Profile Information</h3></div>
            <div className="p-6 space-y-4">
              <div className="flex items-center space-x-4">
                <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full" />
                <button type="button" className="bg-slate-700 hover:bg-slate-600 text-white font-medium py-2 px-4 rounded-lg text-sm">Change Avatar</button>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                <input type="text" defaultValue={user.name} className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-primary-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                <input type="email" defaultValue={user.email} className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-primary-500" />
              </div>
            </div>
          </motion.div>

          {/* Password Section */}
          <motion.div variants={itemVariants} className="bg-slate-800 border border-slate-700 rounded-xl">
            <div className="p-6 border-b border-slate-700 flex items-center space-x-3"><Key className="w-5 h-5 text-primary-400" /><h3 className="text-lg font-semibold text-white">Change Password</h3></div>
            <div className="p-6 space-y-4">
              <div><label className="block text-sm font-medium text-slate-300 mb-2">Current Password</label><input type="password" placeholder="••••••••" className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-primary-500" /></div>
              <div><label className="block text-sm font-medium text-slate-300 mb-2">New Password</label><input type="password" placeholder="••••••••" className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-primary-500" /></div>
            </div>
          </motion.div>
          
          <motion.div variants={itemVariants} className="flex justify-end">
            <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white font-medium py-2 px-6 rounded-lg transition-colors">Save Changes</button>
          </motion.div>
        </form>
      </div>
    </motion.div>
  );
};
