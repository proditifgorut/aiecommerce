import { faker } from '@faker-js/faker';
import { Product, DashboardMetrics, ChartData, TopProduct, CommissionRecord, PayoutRecord, MediaAsset } from '../types';
import { FilterState } from '../components/FilterPanel';

const categories = [
  'Health & Wellness',
  'Technology',
  'Fashion',
  'Home & Garden',
  'Sports & Fitness',
  'Beauty',
  'Travel',
  'Food & Beverage',
];

const countries = [
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'Germany',
  'France',
  'Japan',
  'Singapore',
];

const allProducts: Product[] = Array.from({ length: 100 }, (_, index): Product => ({
  id: `product-${index + 1}`,
  name: faker.commerce.productName(),
  description: faker.commerce.productDescription(),
  image: `https://picsum.photos/400/240?random=${index + 1}`,
  category: faker.helpers.arrayElement(categories),
  commission: faker.number.int({ min: 5, max: 50 }),
  commissionType: faker.helpers.arrayElement(['percentage', 'fixed']) as 'percentage' | 'fixed',
  country: faker.helpers.arrayElement(countries),
  isHot: faker.datatype.boolean(0.2),
  isNew: faker.datatype.boolean(0.15),
  clicks: faker.number.int({ min: 100, max: 10000 }),
  orders: faker.number.int({ min: 5, max: 500 }),
  revenue: faker.number.float({ min: 100, max: 5000, fractionDigits: 2 }),
}));

// --- API Functions ---

export const fetchProducts = async (filters: FilterState): Promise<Product[]> => {
  console.log('Fetching products with filters:', filters);
  await new Promise(resolve => setTimeout(resolve, 800));

  let filteredProducts = allProducts.filter(product => {
    if (filters.search && !product.name.toLowerCase().includes(filters.search.toLowerCase())) return false;
    if (filters.category !== 'All Categories' && product.category !== filters.category) return false;
    if (filters.country !== 'All Countries' && product.country !== filters.country) return false;
    if (product.commission < filters.minCommission || product.commission > filters.maxCommission) return false;
    return true;
  });

  switch (filters.sortBy) {
    case 'commission_desc': filteredProducts.sort((a, b) => b.commission - a.commission); break;
    case 'commission_asc': filteredProducts.sort((a, b) => a.commission - b.commission); break;
    case 'orders_desc': filteredProducts.sort((a, b) => b.orders - a.orders); break;
    case 'clicks_desc': filteredProducts.sort((a, b) => b.clicks - a.clicks); break;
    case 'newest': filteredProducts.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
  }

  return filteredProducts;
};

export const fetchMyProducts = async (subscribedIds: string[]): Promise<Product[]> => {
  console.log('Fetching my products for ids:', subscribedIds);
  await new Promise(resolve => setTimeout(resolve, 500));
  return allProducts.filter(p => subscribedIds.includes(p.id));
};

export const fetchDashboardData = async (period: string = '30d') => {
  await new Promise(resolve => setTimeout(resolve, 600));
  const metrics: DashboardMetrics = {
    totalRevenue: faker.number.float({ min: 1000, max: 50000, fractionDigits: 2 }),
    totalClicks: faker.number.int({ min: 1000, max: 100000 }),
    totalOrders: faker.number.int({ min: 50, max: 2000 }),
    supportFee: faker.number.float({ min: 50, max: 500, fractionDigits: 2 }),
    revenueChange: faker.number.float({ min: -15, max: 25, fractionDigits: 1 }),
    clicksChange: faker.number.float({ min: -10, max: 30, fractionDigits: 1 }),
    ordersChange: faker.number.float({ min: -20, max: 40, fractionDigits: 1 }),
    supportFeeChange: faker.number.float({ min: -5, max: 15, fractionDigits: 1 }),
  };
  const days = period === '7d' ? 7 : period === '30d' ? 30 : period === '90d' ? 90 : 365;
  const chartData: ChartData[] = Array.from({ length: days }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (days - 1 - i));
    return { date: date.toISOString().split('T')[0], revenue: faker.number.float({ min: 100, max: 2000, fractionDigits: 2 }) };
  });
  const colors = ['#0ea5ff', '#ff7a18', '#10b981', '#8b5cf6', '#f59e0b'];
  const topProducts: TopProduct[] = allProducts.slice(0, 5).map((p, i) => ({ id: p.id, name: p.name, revenue: p.revenue, percentage: faker.number.float({ min: 10, max: 40, fractionDigits: 1 }), color: colors[i] }));
  return { metrics, chartData, topProducts, productPerformance: allProducts.slice(0, 10) };
};

export const subscribeToProduct = async (productId: string): Promise<{ success: boolean }> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  if (Math.random() > 0.1) return { success: true };
  throw new Error('Network error: Could not subscribe.');
};

export const fetchCommissions = async (): Promise<CommissionRecord[]> => {
  await new Promise(resolve => setTimeout(resolve, 700));
  return Array.from({ length: 50 }, (_, i) => {
    const product = faker.helpers.arrayElement(allProducts);
    return {
      id: `comm-${i}`,
      productName: product.name,
      productId: product.id,
      date: faker.date.recent({ days: 90 }).toISOString(),
      amount: faker.number.float({ min: 5, max: 150, fractionDigits: 2 }),
      status: faker.helpers.arrayElement(['paid', 'pending', 'refunded']),
    };
  });
};

export const fetchPayouts = async (): Promise<PayoutRecord[]> => {
  await new Promise(resolve => setTimeout(resolve, 700));
  return Array.from({ length: 12 }, (_, i) => ({
    id: `payout-${i}`,
    date: faker.date.past({ years: 1 }).toISOString(),
    amount: faker.number.float({ min: 500, max: 5000, fractionDigits: 2 }),
    method: 'Stripe',
    status: faker.helpers.arrayElement(['completed', 'pending', 'failed']),
  }));
};

export const fetchMediaAssets = async (subscribedIds: string[]): Promise<MediaAsset[]> => {
  await new Promise(resolve => setTimeout(resolve, 900));
  if (subscribedIds.length === 0) return [];
  const assets: MediaAsset[] = [];
  subscribedIds.forEach(productId => {
    const product = allProducts.find(p => p.id === productId);
    if (product) {
      for (let i = 0; i < 5; i++) {
        const type = faker.helpers.arrayElement(['image', 'video']);
        assets.push({
          id: `media-${productId}-${i}`,
          productId,
          productName: product.name,
          type,
          title: type === 'image' ? faker.lorem.words(3) + ' Ad Creative' : faker.lorem.words(3) + ' Video Ad',
          thumbnailUrl: `https://picsum.photos/300/200?random=media${productId}${i}`,
          url: '#',
        });
      }
    }
  });
  return assets;
};
