import React from 'react';
import { Product } from '../types';
import { Badge } from './Badge';
import { ExternalLink, TrendingUp } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
  onSubscribe: (productId: string) => void;
  onViewDetails: (product: Product) => void;
  isSubscribed?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  onSubscribe,
  onViewDetails,
  isSubscribed = false 
}) => {
  const handleSubscribe = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent card click when clicking the button
    onSubscribe(product.id);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      onClick={() => onViewDetails(product)}
      className="group bg-slate-800 rounded-xl border border-slate-700 overflow-hidden hover:border-primary-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/10 cursor-pointer"
    >
      {/* Product Image */}
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {product.isNew && <Badge variant="success">New</Badge>}
          {product.isHot && <Badge variant="warning">Hot</Badge>}
        </div>

        {/* Commission Badge */}
        <div className="absolute top-3 right-3">
          <div className="bg-orange-500 text-white px-2 py-1 rounded-lg text-sm font-medium">
            {product.commissionType === 'percentage' 
              ? `${product.commission}%` 
              : `$${product.commission}`
            }
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-medium text-white line-clamp-2 group-hover:text-primary-400 transition-colors mb-2">
          {product.name}
        </h3>

        <p className="text-sm text-slate-400 mb-3 line-clamp-2">
          {product.description}
        </p>

        {/* Category & Country */}
        <div className="flex items-center space-x-2 mb-4">
          <Badge variant="secondary">{product.category}</Badge>
          <Badge variant="outline">{product.country}</Badge>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
          <div className="flex items-center space-x-4">
            <span>{product.clicks.toLocaleString()} clicks</span>
            <span>{product.orders} orders</span>
          </div>
          <div className="flex items-center space-x-1">
            <TrendingUp className="w-3 h-3" />
            <span>${product.revenue.toLocaleString()}</span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleSubscribe}
          disabled={isSubscribed}
          className={clsx(
            'w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-lg font-medium text-sm transition-colors',
            isSubscribed
              ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
              : 'bg-orange-500 hover:bg-orange-600 text-white'
          )}
        >
          <ExternalLink className="w-4 h-4" />
          <span>{isSubscribed ? 'Subscribed' : 'Get Link'}</span>
        </button>
      </div>
    </motion.div>
  );
};
