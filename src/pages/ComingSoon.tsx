import React from 'react';
import { motion } from 'framer-motion';
import { Wrench } from 'lucide-react';

interface ComingSoonProps {
  title: string;
}

export const ComingSoon: React.FC<ComingSoonProps> = ({ title }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center h-full text-center p-6"
    >
      <div className="p-6 bg-primary-500/10 border-2 border-dashed border-primary-500/20 rounded-full mb-6">
        <Wrench className="w-12 h-12 text-primary-400" />
      </div>
      <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
      <h2 className="text-xl font-medium text-slate-300 mb-4">Coming Soon!</h2>
      <p className="max-w-md text-slate-400">
        We are working hard to bring you this feature. Stay tuned for updates and get ready for an even more powerful experience.
      </p>
    </motion.div>
  );
};
