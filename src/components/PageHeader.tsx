import React from 'react';
import { motion } from 'framer-motion';

interface PageHeaderProps {
  title: string;
  description: string;
  children?: React.ReactNode;
}

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
};

export const PageHeader: React.FC<PageHeaderProps> = ({ title, description, children }) => {
  return (
    <motion.div 
      variants={itemVariants}
      className="flex items-center justify-between p-6 border-b border-slate-800"
    >
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">{title}</h1>
        <p className="text-slate-400">{description}</p>
      </div>
      {children && <div>{children}</div>}
    </motion.div>
  );
};
