import React from 'react';
import { Product } from '../types';
import { Modal } from './ui/Modal';
import { Badge } from './Badge';
import { ExternalLink, Copy, Share2, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onSubscribe: (productId: string) => void;
  isSubscribed: boolean;
  isSubscribing: boolean;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product, onClose, onSubscribe, isSubscribed, isSubscribing,
}) => {
  const affiliateLink = `https://svo.ai/ref/alex?product=${product.id}`;

  const copyLink = () => {
    navigator.clipboard.writeText(affiliateLink);
    toast.success('Affiliate link copied to clipboard!', { icon: <Copy className="text-primary-400" /> });
  };

  return (
    <Modal isOpen={true} onClose={onClose} title={product.name}>
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-1/3 flex-shrink-0">
          <img src={product.image} alt={product.name} className="w-full rounded-lg aspect-video object-cover mb-4" />
          <div className="space-y-3">
            <h4 className="font-semibold text-white">Performance</h4>
            <div className="flex justify-between p-3 bg-slate-700/50 rounded-lg"><span className="text-slate-400 text-sm">Clicks</span><span className="font-medium text-white">{product.clicks.toLocaleString()}</span></div>
            <div className="flex justify-between p-3 bg-slate-700/50 rounded-lg"><span className="text-slate-400 text-sm">Orders</span><span className="font-medium text-white">{product.orders.toLocaleString()}</span></div>
            <div className="flex justify-between p-3 bg-slate-700/50 rounded-lg"><span className="text-slate-400 text-sm">Revenue</span><span className="font-medium text-white">${product.revenue.toLocaleString()}</span></div>
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-4">
            <Badge variant="secondary">{product.category}</Badge>
            <Badge variant="outline">{product.country}</Badge>
            {product.isNew && <Badge variant="success">New</Badge>}
            {product.isHot && <Badge variant="warning">Hot</Badge>}
          </div>
          <p className="text-slate-300 mb-6">{product.description}</p>
          <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 mb-6">
            <h4 className="font-semibold text-white mb-2">Commission Details</h4>
            <div className="flex items-baseline">
              <span className="text-3xl font-bold text-orange-500">{product.commissionType === 'percentage' ? `${product.commission}%` : `$${product.commission}`}</span>
              <span className="text-slate-400 ml-2">{product.commissionType === 'percentage' ? 'of sale value' : 'per sale'}</span>
            </div>
          </div>
          {isSubscribed ? (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Your Affiliate Link</label>
              <div className="flex gap-2">
                <input type="text" readOnly value={affiliateLink} className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-300" />
                <button onClick={copyLink} className="p-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"><Copy className="w-4 h-4 text-white" /></button>
                <button className="p-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"><Share2 className="w-4 h-4 text-white" /></button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => onSubscribe(product.id)}
              disabled={isSubscribing}
              className="w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium text-base transition-colors bg-orange-500 hover:bg-orange-600 text-white disabled:bg-orange-500/50"
            >
              {isSubscribing ? <Loader2 className="w-5 h-5 animate-spin" /> : <ExternalLink className="w-5 h-5" />}
              <span>{isSubscribing ? 'Subscribing...' : 'Get Affiliate Link'}</span>
            </button>
          )}
        </div>
      </div>
    </Modal>
  );
};
