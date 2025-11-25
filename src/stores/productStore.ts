import { defineStore } from 'pinia';
import { fetchProducts, type Product } from '../services/mockData';

export const useProductStore = defineStore('product', {
  state: () => ({
    products: [] as Product[],
    loading: false,
    total: 0,
    currentPage: 1,
    pageSize: 12,
    filterCategory: '',
    sortOption: 'default',
  }),
  actions: {
    async loadProducts() {
      this.loading = true;
      try {
        const { data, total } = await fetchProducts(
          this.currentPage,
          this.pageSize,
          this.filterCategory,
          this.sortOption
        );
        this.products = data;
        this.total = total;
      } catch (error) {
        console.error('Failed to load products:', error);
      } finally {
        this.loading = false;
      }
    },
    setPage(page: number) {
      this.currentPage = page;
      this.loadProducts();
    },
    setCategory(category: string) {
      this.filterCategory = category;
      this.currentPage = 1; // Reset to first page on filter change
      this.loadProducts();
    },
    setSort(sort: string) {
      this.sortOption = sort;
      this.loadProducts();
    },
  },
});
