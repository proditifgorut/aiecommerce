import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { MetricCard } from '../components/MetricCard';
import { useDashboardMetrics } from '../hooks/useDashboardMetrics';
import { DataTable } from '../components/DataTable';
import { Badge } from '../components/Badge';
import { Product } from '../types';
import { 
  DollarSign, MousePointer, ShoppingCart, CreditCard, Calendar, Target, Award,
  AlertTriangle, Store, Zap, FileText, ArrowRight, TrendingUp
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const { data, isLoading } = useDashboardMetrics(selectedPeriod);

  const { metrics, chartData, topProducts, productPerformance } = data || {};

  const handleQuickAction = (type: 'marketplace' | 'campaign' | 'content') => {
    if (type === 'marketplace') navigate('/marketplace');
    else toast.success(`Coming Soon: ${type === 'campaign' ? 'Campaign Creation' : 'AI Content Generation'}!`, { icon: <AlertTriangle className="text-orange-400" /> });
  };

  const productColumns = [
    { accessor: 'name', header: 'Product', cell: (item: Product) => <span className="font-medium text-white">{item.name}</span> },
    { accessor: 'clicks', header: 'Clicks' },
    { accessor: 'orders', header: 'Orders' },
    { accessor: 'revenue', header: 'Revenue', cell: (item: Product) => `$${item.revenue.toLocaleString()}` },
    { accessor: 'id', header: 'Actions', cell: () => <button className="text-primary-400 hover:text-primary-300 text-xs font-medium">View</button> },
  ];

  if (isLoading || !metrics || !chartData || !topProducts || !productPerformance) {
    return (
      <div className="flex-1 p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-slate-800 rounded w-48"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"><div className="h-32 bg-slate-800 rounded-xl"></div><div className="h-32 bg-slate-800 rounded-xl"></div><div className="h-32 bg-slate-800 rounded-xl"></div><div className="h-32 bg-slate-800 rounded-xl"></div></div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6"><div className="lg:col-span-2 h-80 bg-slate-800 rounded-xl"></div><div className="h-80 bg-slate-800 rounded-xl"></div></div>
          <div className="h-96 bg-slate-800 rounded-xl"></div>
        </div>
      </div>
    );
  }

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.07 } } };
  const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

  return (
    <motion.div className="flex-1 p-6 overflow-y-auto" initial="hidden" animate="visible" variants={containerVariants}>
      <motion.div variants={itemVariants} className="flex items-center justify-between mb-8">
        <div><h1 className="text-2xl font-bold text-white mb-1">Dashboard</h1><p className="text-slate-400">Welcome back! Here's your performance overview.</p></div>
        <div className="flex items-center space-x-2"><Calendar className="w-4 h-4 text-slate-400" /><select value={selectedPeriod} onChange={(e) => setSelectedPeriod(e.target.value)} className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-primary-500"><option value="7d">7 Days</option><option value="30d">30 Days</option><option value="90d">90 Days</option><option value="1y">1 Year</option></select></div>
      </motion.div>
      <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <motion.div variants={itemVariants}><MetricCard title="Total Revenue" value={`$${metrics.totalRevenue.toLocaleString()}`} change={metrics.revenueChange} icon={<DollarSign className="w-6 h-6 text-primary-400" />} /></motion.div>
        <motion.div variants={itemVariants}><MetricCard title="Total Clicks" value={metrics.totalClicks.toLocaleString()} change={metrics.clicksChange} icon={<MousePointer className="w-6 h-6 text-primary-400" />} /></motion.div>
        <motion.div variants={itemVariants}><MetricCard title="Total Orders" value={metrics.totalOrders.toLocaleString()} change={metrics.ordersChange} icon={<ShoppingCart className="w-6 h-6 text-primary-400" />} /></motion.div>
        <motion.div variants={itemVariants}><MetricCard title="Support Fee" value={`$${metrics.supportFee.toFixed(2)}`} change={metrics.supportFeeChange} icon={<CreditCard className="w-6 h-6 text-primary-400" />} /></motion.div>
      </motion.div>
      <motion.div variants={itemVariants} className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl p-6 mb-8"><div className="flex items-center justify-between"><div className="flex items-center space-x-4"><div className="p-3 bg-white/20 rounded-lg"><Target className="w-6 h-6 text-white" /></div><div><h3 className="text-lg font-semibold text-white mb-1">Monthly Sales Goal</h3><p className="text-orange-100">$15,000 / $20,000</p></div></div><button className="bg-white text-orange-600 px-4 py-2 rounded-lg font-medium hover:bg-orange-50 transition-colors flex items-center space-x-2"><Award className="w-4 h-4" /><span>Check Bonus</span></button></div><div className="mt-4"><div className="w-full bg-white/20 rounded-full h-2"><div className="bg-white h-2 rounded-full" style={{ width: '75%' }}/></div><p className="text-orange-100 text-sm mt-2">75% completed • $5,000 remaining</p></div></motion.div>
      <motion.div variants={containerVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <motion.div variants={itemVariants} className="lg:col-span-2 bg-slate-800 border border-slate-700 rounded-xl p-6"><h3 className="text-lg font-semibold text-white mb-6">Revenue Analysis</h3><div className="h-64"><ResponsiveContainer width="100%" height="100%"><LineChart data={chartData}><CartesianGrid strokeDasharray="3 3" stroke="#374151" /><XAxis dataKey="date" stroke="#9ca3af" fontSize={12} tickFormatter={(value) => new Date(value).toLocaleDateString('en', { month: 'short', day: 'numeric' })} /><YAxis stroke="#9ca3af" fontSize={12} /><Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569', borderRadius: '8px' }} formatter={(value: number) => [`$${value.toFixed(2)}`, 'Revenue']} /><Line type="monotone" dataKey="revenue" stroke="#0ea5ff" strokeWidth={2} dot={{ fill: '#0ea5ff', r: 0 }} activeDot={{ r: 6 }} /></LineChart></ResponsiveContainer></div></motion.div>
        <motion.div variants={itemVariants} className="bg-slate-800 border border-slate-700 rounded-xl p-6"><h3 className="text-lg font-semibold text-white mb-6">Top Products</h3><div className="h-48 mb-6"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={topProducts} cx="50%" cy="50%" innerRadius={40} outerRadius={80} dataKey="percentage">{topProducts.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}</Pie><Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} formatter={(value) => [`${value}%`, 'Share']} /></PieChart></ResponsiveContainer></div><div className="space-y-3">{topProducts.slice(0, 3).map((product) => <div key={product.id} className="flex items-center justify-between"><div className="flex items-center space-x-3"><div className="w-3 h-3 rounded-full" style={{ backgroundColor: product.color }} /><span className="text-sm text-slate-300 truncate">{product.name}</span></div><span className="text-sm font-medium text-white">${product.revenue.toLocaleString()}</span></div>)}</div></motion.div>
      </motion.div>
      <motion.div variants={itemVariants} className="mb-8"><h3 className="text-lg font-semibold text-white mb-4">Product Performance</h3><DataTable columns={productColumns} data={productPerformance} /></motion.div>
      <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.button variants={itemVariants} onClick={() => handleQuickAction('marketplace')} className="bg-primary-500 hover:bg-primary-600 text-white p-6 rounded-xl transition-colors text-left"><div className="flex items-center space-x-3 mb-3"><Store className="w-6 h-6" /><h3 className="font-semibold">Go To Marketplace</h3></div><p className="text-primary-100 text-sm">Discover new products to promote</p></motion.button>
        <motion.button variants={itemVariants} onClick={() => handleQuickAction('campaign')} className="bg-orange-500 hover:bg-orange-600 text-white p-6 rounded-xl transition-colors text-left"><div className="flex items-center space-x-3 mb-3"><Zap className="w-6 h-6" /><h3 className="font-semibold">Create Campaign</h3></div><p className="text-orange-100 text-sm">Launch campaigns with AI content</p></motion.button>
        <motion.button variants={itemVariants} onClick={() => handleQuickAction('content')} className="bg-slate-700 hover:bg-slate-600 text-white p-6 rounded-xl transition-colors text-left border border-slate-600"><div className="flex items-center space-x-3 mb-3"><FileText className="w-6 h-6 text-primary-400" /><h3 className="font-semibold">Generate Content</h3></div><p className="text-slate-300 text-sm">Use AI to create marketing materials</p></motion.button>
      </motion.div>
    </motion.div>
  );
};
