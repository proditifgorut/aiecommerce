import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from '../api/mockApi';
import { FilterState } from '../components/FilterPanel';

export const useProducts = (filters: FilterState) => {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: () => fetchProducts(filters),
    keepPreviousData: true, // To avoid UI flickering while new data is loading
  });
};
