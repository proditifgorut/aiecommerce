export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'affiliate' | 'brand' | 'admin';
  isProMember: boolean;
  onboardingProgress: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  category: string;
  commission: number;
  commissionType: 'percentage' | 'fixed';
  country: string;
  isHot?: boolean;
  isNew?: boolean;
  clicks: number;
  orders: number;
  revenue: number;
}

export interface DashboardMetrics {
  totalRevenue: number;
  totalClicks: number;
  totalOrders: number;
  supportFee: number;
  revenueChange: number;
  clicksChange: number;
  ordersChange: number;
  supportFeeChange: number;
}

export interface ChartData {
  date: string;
  revenue: number;
}

export interface TopProduct {
  id: string;
  name: string;
  revenue: number;
  percentage: number;
  color: string;
}

export interface CommissionRecord {
  id: string;
  productName: string;
  productId: string;
  date: string;
  amount: number;
  status: 'pending' | 'paid' | 'refunded';
}

export interface PayoutRecord {
  id: string;
  date: string;
  amount: number;
  method: string;
  status: 'completed' | 'pending' | 'failed';
}

export interface MediaAsset {
  id: string;
  productId: string;
  productName: string;
  type: 'image' | 'video';
  title: string;
  thumbnailUrl: string;
  url: string;
}
