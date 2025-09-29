import React from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '../components/PageHeader';
import { BookOpen, ArrowRight, Video, Mic } from 'lucide-react';

const resources = [
  {
    icon: BookOpen,
    title: 'The Ultimate Guide to Affiliate Marketing',
    description: 'Learn the fundamentals and advanced strategies to succeed.',
    type: 'Article',
  },
  {
    icon: Video,
    title: 'How to Create High-Converting Video Ads',
    description: 'A step-by-step tutorial on producing compelling video content.',
    type: 'Video',
  },
  {
    icon: Mic,
    title: 'Podcast: Secrets from Top 1% Earners',
    description: 'Listen to interviews with the most successful affiliates on our platform.',
    type: 'Podcast',
  },
  {
    icon: BookOpen,
    title: 'Understanding Your Analytics Dashboard',
    description: 'A deep dive into the metrics that matter and how to act on them.',
    type: 'Guide',
  },
];

export const Learn: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

  return (
    <motion.div
      className="flex-1 flex flex-col h-screen overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <PageHeader
        title="Learn & Grow"
        description="Access exclusive guides, tutorials, and resources to boost your earnings."
      />
      <div className="flex-1 p-6 overflow-y-auto">
        <motion.div
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {resources.map((resource, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-slate-800 border border-slate-700 rounded-xl p-6 flex flex-col hover:border-primary-500/50 transition-colors"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="p-3 bg-primary-500/10 rounded-lg">
                  <resource.icon className="w-6 h-6 text-primary-400" />
                </div>
                <div>
                  <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded-full">{resource.type}</span>
                  <h3 className="text-lg font-semibold text-white mt-1">{resource.title}</h3>
                </div>
              </div>
              <p className="text-slate-400 text-sm flex-grow mb-4">{resource.description}</p>
              <a href="#" className="text-primary-400 hover:text-primary-300 font-medium text-sm flex items-center">
                Read More <ArrowRight className="w-4 h-4 ml-1" />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
};
