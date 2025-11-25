<template>
  <div class="sort-container">
    <span class="sort-label">Sort by:</span>
    <a-select
      v-model:value="selectedSort"
      style="width: 200px"
      @change="handleSortChange"
    >
      <a-select-option value="default">Default</a-select-option>
      <a-select-option value="price-asc">Price: Low to High</a-select-option>
      <a-select-option value="price-desc">Price: High to Low</a-select-option>
      <a-select-option value="date-desc">Newest Arrivals</a-select-option>
    </a-select>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useProductStore } from '../stores/productStore';

const store = useProductStore();
const selectedSort = ref('default');

const handleSortChange = (value: string) => {
  store.setSort(value);
};
</script>

<style scoped>
.sort-container {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  justify-content: flex-end;
}

.sort-label {
  margin-right: 8px;
  font-weight: bold;
}
</style>
