import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { useSubscription } from '../contexts/SubscriptionContext';
import { fetchMyProducts, subscribeToProduct } from '../api/mockApi';
import { PageHeader } from '../components/PageHeader';
import { ProductCard } from '../components/ProductCard';
import { ProductDetailModal } from '../components/ProductDetailModal';
import { Product } from '../types';
import { Package, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';
import { CheckCircle } from 'lucide-react';

export const MyProducts: React.FC = () => {
  const { subscribedProductIds, subscribe, isSubscribed } = useSubscription();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const { data: products, isLoading } = useQuery({
    queryKey: ['my-products', Array.from(subscribedProductIds)],
    queryFn: () => fetchMyProducts(Array.from(subscribedProductIds)),
  });

  const queryClient = useQueryClient();
  const subscribeMutation = useMutation({
    mutationFn: subscribeToProduct,
    onSuccess: (data, productId) => {
      subscribe(productId);
      toast.success('Successfully subscribed!', { icon: <CheckCircle className="text-green-400" /> });
      queryClient.invalidateQueries({ queryKey: ['my-products'] });
    },
    onError: (err: Error) => {
      toast.error(`Failed: ${err.message}`, { icon: <AlertTriangle className="text-red-400" /> });
    }
  });

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  return (
    <motion.div
      className="flex-1 flex flex-col h-screen overflow-hidden"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <AnimatePresence>
        {isModalOpen && selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={() => setIsModalOpen(false)}
            onSubscribe={(id) => subscribeMutation.mutate(id)}
            isSubscribed={isSubscribed(selectedProduct.id)}
            isSubscribing={subscribeMutation.isPending}
          />
        )}
      </AnimatePresence>
      
      <PageHeader
        title="My Products"
        description="View and manage your subscribed products and affiliate links."
      />

      <div className="flex-1 p-6 overflow-y-auto">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden animate-pulse">
                <div className="aspect-video bg-slate-700"></div>
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-slate-700 rounded"></div>
                  <div className="h-9 bg-slate-700 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSubscribe={(id) => subscribeMutation.mutate(id)}
                onViewDetails={handleViewDetails}
                isSubscribed={isSubscribed(product.id)}
              />
            ))}
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="p-4 bg-slate-800 rounded-full mb-4"><Package className="w-8 h-8 text-slate-400" /></div>
            <h3 className="text-lg font-medium text-white mb-2">No Subscribed Products</h3>
            <p className="text-slate-400">Head to the Marketplace to find products to promote.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};
