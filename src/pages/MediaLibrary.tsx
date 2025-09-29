import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { useSubscription } from '../contexts/SubscriptionContext';
import { fetchMediaAssets } from '../api/mockApi';
import { PageHeader } from '../components/PageHeader';
import { Badge } from '../components/Badge';
import { Image, Video, Download, Copy, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';

export const MediaLibrary: React.FC = () => {
  const { subscribedProductIds } = useSubscription();
  const { data: assets, isLoading, isError } = useQuery({
    queryKey: ['media-assets', Array.from(subscribedProductIds)],
    queryFn: () => fetchMediaAssets(Array.from(subscribedProductIds)),
    enabled: subscribedProductIds.size > 0,
  });

  const handleAction = (action: string) => {
    toast.success(`Action: ${action} (demo)`, { icon: '🚀' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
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
        title="Media Library"
        description="Find marketing assets for your subscribed products."
      />
      <div className="flex-1 p-6 overflow-y-auto">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => <div key={i} className="aspect-[4/3] bg-slate-800 rounded-xl animate-pulse"></div>)}
          </div>
        ) : isError ? (
          <div className="text-center"><AlertTriangle className="w-8 h-8 text-red-500 mx-auto mb-2" />Error loading assets.</div>
        ) : assets && assets.length > 0 ? (
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {assets.map(asset => (
              <motion.div
                key={asset.id}
                variants={itemVariants}
                className="group bg-slate-800 border border-slate-700 rounded-xl overflow-hidden"
              >
                <div className="relative aspect-video">
                  <img src={asset.thumbnailUrl} alt={asset.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button onClick={() => handleAction('Download')} className="p-3 bg-white/20 rounded-full hover:bg-white/30"><Download className="w-5 h-5" /></button>
                    <button onClick={() => handleAction('Copy')} className="p-3 bg-white/20 rounded-full hover:bg-white/30"><Copy className="w-5 h-5" /></button>
                  </div>
                  <Badge variant="secondary" className="absolute top-2 left-2">
                    {asset.type === 'image' ? <Image className="w-3 h-3 mr-1.5" /> : <Video className="w-3 h-3 mr-1.5" />}
                    {asset.type}
                  </Badge>
                </div>
                <div className="p-4">
                  <p className="text-sm font-medium text-white truncate mb-1">{asset.title}</p>
                  <p className="text-xs text-slate-400">For: {asset.productName}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="p-4 bg-slate-800 rounded-full mb-4"><Image className="w-8 h-8 text-slate-400" /></div>
            <h3 className="text-lg font-medium text-white mb-2">Media Library is Empty</h3>
            <p className="text-slate-400">Subscribe to products in the Marketplace to get access to marketing assets.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};
