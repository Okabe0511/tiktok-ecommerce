<template>
  <a-card title="Filters" class="filter-card">
    <a-form layout="vertical">
      <a-form-item label="Category">
        <a-select
          v-model:value="selectedCategory"
          placeholder="Select a category"
          @change="handleCategoryChange"
          allowClear
        >
          <a-select-option value="Electronics">Electronics</a-select-option>
          <a-select-option value="Clothing">Clothing</a-select-option>
          <a-select-option value="Books">Books</a-select-option>
          <a-select-option value="Sports">Sports</a-select-option>
        </a-select>
      </a-form-item>
    </a-form>
  </a-card>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useProductStore } from '../stores/productStore';

const store = useProductStore();
const selectedCategory = ref<string | undefined>(undefined);

const handleCategoryChange = (value: string) => {
  store.setCategory(value || '');
};
</script>

<style scoped>
.filter-card {
  margin-bottom: 16px;
}
</style>
