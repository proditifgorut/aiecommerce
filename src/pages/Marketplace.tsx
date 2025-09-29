import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { AnimatePresence, motion } from 'framer-motion';
import { ProductCard } from '../components/ProductCard';
import { ProductDetailModal } from '../components/ProductDetailModal';
import { FilterPanel, FilterState } from '../components/FilterPanel';
import { useProducts } from '../hooks/useProducts';
import { useSubscription } from '../contexts/SubscriptionContext';
import { subscribeToProduct } from '../api/mockApi';
import { Product } from '../types';
import { SlidersHorizontal, Eye, EyeOff, Zap, ArrowRight, CheckCircle, AlertTriangle } from 'lucide-react';

export const Marketplace: React.FC = () => {
  const [showFilters, setShowFilters] = useState(true);
  const [showBanner, setShowBanner] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const { subscribe, isSubscribed } = useSubscription();

  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: 'All Categories',
    country: 'All Countries',
    minCommission: 0,
    maxCommission: 100,
    sortBy: 'commission_desc',
  });

  const { data: products, isLoading, isError, error } = useProducts(filters);
  const queryClient = useQueryClient();

  const subscribeMutation = useMutation({
    mutationFn: subscribeToProduct,
    onSuccess: (data, productId) => {
      subscribe(productId);
      toast.success('Successfully subscribed! Your affiliate link is ready.', {
        icon: <CheckCircle className="text-green-400" />
      });
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['my-products'] });
      queryClient.invalidateQueries({ queryKey: ['media-assets'] });
    },
    onError: (err: Error) => {
      toast.error(`Subscription failed: ${err.message}`, {
        icon: <AlertTriangle className="text-red-400" />
      });
    }
  });

  const handleSubscribe = (productId: string) => {
    subscribeMutation.mutate(productId);
  };

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleFiltersChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  if (isError) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="text-center">
          <AlertTriangle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-white mb-2">Oops! Something went wrong</h3>
          <p className="text-slate-400 mb-4">{error.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-screen overflow-hidden">
      <AnimatePresence>
        {isModalOpen && selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={() => setIsModalOpen(false)}
            onSubscribe={handleSubscribe}
            isSubscribed={isSubscribed(selectedProduct.id)}
            isSubscribing={subscribeMutation.isPending}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showBanner && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-gradient-to-r from-primary-600 to-primary-500 overflow-hidden"
          >
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-white/20 rounded-lg"><Zap className="w-6 h-6 text-white" /></div>
                  <div>
                    <h2 className="text-xl font-bold text-white mb-1">Pick. Share. Earn.</h2>
                    <p className="text-primary-100">Simple clicks, global commissions. Start earning with AI-powered affiliate marketing.</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium flex items-center space-x-2 transition-colors">
                    <span>Get Started</span><ArrowRight className="w-4 h-4" />
                  </button>
                  <button onClick={() => setShowBanner(false)} className="p-2 text-primary-200 hover:text-white rounded-lg transition-colors">
                    <EyeOff className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-1 overflow-hidden">
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="p-6 border-b border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-white mb-1">Marketplace</h1>
                <p className="text-slate-400">Discover products to promote and earn commissions</p>
              </div>
              <div className="flex items-center space-x-3">
                {!showBanner && <button onClick={() => setShowBanner(true)} className="flex items-center space-x-2 px-4 py-2 text-slate-400 hover:text-white border border-slate-600 hover:border-slate-500 rounded-lg transition-colors"><Eye className="w-4 h-4" /><span>Show Banner</span></button>}
                <button onClick={() => setShowFilters(!showFilters)} className="flex items-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors border border-slate-700">
                  <SlidersHorizontal className="w-4 h-4" /><span>{showFilters ? 'Hide' : 'Show'} Filters</span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 p-6 overflow-y-auto">
            {isLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 12 }).map((_, index) => (
                  <div key={index} className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden animate-pulse">
                    <div className="aspect-video bg-slate-700"></div><div className="p-4 space-y-3"><div className="h-4 bg-slate-700 rounded"></div><div className="h-3 bg-slate-700 rounded w-3/4"></div><div className="flex space-x-2"><div className="h-6 bg-slate-700 rounded w-16"></div><div className="h-6 bg-slate-700 rounded w-12"></div></div><div className="h-9 bg-slate-700 rounded"></div></div>
                  </div>
                ))}
              </div>
            ) : products?.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="p-4 bg-slate-800 rounded-full mb-4"><SlidersHorizontal className="w-8 h-8 text-slate-400" /></div>
                <h3 className="text-lg font-medium text-white mb-2">No products found</h3><p className="text-slate-400 mb-4">Try adjusting your filters to see more results</p>
              </div>
            ) : (
              <AnimatePresence>
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {products?.map((product) => (
                    <ProductCard key={product.id} product={product} onSubscribe={handleSubscribe} onViewDetails={handleViewDetails} isSubscribed={isSubscribed(product.id)} />
                  ))}
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 300, damping: 30 }}>
              <FilterPanel isVisible={true} onClose={() => setShowFilters(false)} onFiltersChange={handleFiltersChange} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
