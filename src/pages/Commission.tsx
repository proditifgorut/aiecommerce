import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { fetchCommissions } from '../api/mockApi';
import { PageHeader } from '../components/PageHeader';
import { DataTable } from '../components/DataTable';
import { Badge } from '../components/Badge';
import { CommissionRecord } from '../types';
import { DollarSign } from 'lucide-react';

export const Commission: React.FC = () => {
  const { data: commissions, isLoading } = useQuery({
    queryKey: ['commissions'],
    queryFn: fetchCommissions,
  });

  const columns = [
    { accessor: 'date', header: 'Date', cell: (item: CommissionRecord) => new Date(item.date).toLocaleDateString() },
    { accessor: 'productName', header: 'Product', cell: (item: CommissionRecord) => <span className="font-medium text-white">{item.productName}</span> },
    { accessor: 'amount', header: 'Amount', cell: (item: CommissionRecord) => `$${item.amount.toFixed(2)}` },
    { accessor: 'status', header: 'Status', cell: (item: CommissionRecord) => (
        <Badge variant={
          item.status === 'paid' ? 'success' :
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
        title="Commission History"
        description="Track all your earnings from promoted products."
      />
      <div className="flex-1 p-6 overflow-y-auto">
        {isLoading ? (
          <div className="h-96 bg-slate-800 rounded-xl animate-pulse"></div>
        ) : commissions ? (
          <motion.div variants={{ hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } }}>
            <DataTable columns={columns} data={commissions} />
          </motion.div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="p-4 bg-slate-800 rounded-full mb-4"><DollarSign className="w-8 h-8 text-slate-400" /></div>
            <h3 className="text-lg font-medium text-white mb-2">No Commissions Yet</h3>
            <p className="text-slate-400">Your earnings will appear here once you make a sale.</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};
