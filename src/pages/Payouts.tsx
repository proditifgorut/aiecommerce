import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { fetchPayouts } from '../api/mockApi';
import { PageHeader } from '../components/PageHeader';
import { DataTable } from '../components/DataTable';
import { Badge } from '../components/Badge';
import { PayoutRecord } from '../types';
import { CreditCard } from 'lucide-react';

export const Payouts: React.FC = () => {
  const { data: payouts, isLoading } = useQuery({
    queryKey: ['payouts'],
    queryFn: fetchPayouts,
  });

  const columns = [
    { accessor: 'date', header: 'Date', cell: (item: PayoutRecord) => new Date(item.date).toLocaleDateString() },
    { accessor: 'amount', header: 'Amount', cell: (item: PayoutRecord) => `$${item.amount.toFixed(2)}` },
    { accessor: 'method', header: 'Method' },
    { accessor: 'status', header: 'Status', cell: (item: PayoutRecord) => (
        <Badge variant={
          item.status === 'completed' ? 'success' :
          item.status === 'pending' ? 'warning' : 'danger'
        }>
          {item.status}
        </Badge>
      )},
  ];
  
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
      <PageHeader
        title="Payout History"
        description="View your past and pending payouts."
      >
        <button className="bg-primary-500 hover:bg-primary-600 text-white font-medium py-2 px-4 rounded-lg transition-colors">
          Request Payout
        </button>
      </PageHeader>
      <div className="flex-1 p-6 overflow-y-auto">
        {isLoading ? (
          <div className="h-96 bg-slate-800 rounded-xl animate-pulse"></div>
        ) : payouts ? (
          <motion.div variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } }}>
            <DataTable columns={columns} data={payouts} />
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="p-4 bg-slate-800 rounded-full mb-4"><CreditCard className="w-8 h-8 text-slate-400" /></div>
            <h3 className="text-lg font-medium text-white mb-2">No Payouts Yet</h3>
            <p className="text-slate-400">Your payouts will be listed here.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};
