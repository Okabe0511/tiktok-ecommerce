<template>
  <div>
    <div v-if="store.loading" class="loading-container">
      <a-spin size="large" />
    </div>
    <div v-else>
      <a-row :gutter="[16, 16]">
        <a-col :xs="24" :sm="12" :md="8" :lg="6" v-for="product in store.products" :key="product.id">
          <a-card hoverable class="product-card">
            <template #cover>
              <img :alt="product.name" :src="product.image" />
            </template>
            <a-card-meta :title="product.name">
              <template #description>
                <div class="product-info">
                  <span class="price">${{ product.price }}</span>
                  <span class="category">{{ product.category }}</span>
                </div>
                <div class="date">{{ product.date }}</div>
              </template>
            </a-card-meta>
          </a-card>
        </a-col>
      </a-row>
      <div class="pagination-container">
        <a-pagination
          v-model:current="store.currentPage"
          :total="store.total"
          :pageSize="store.pageSize"
          @change="handlePageChange"
          show-less-items
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useProductStore } from '../stores/productStore';

const store = useProductStore();

const handlePageChange = (page: number) => {
  store.setPage(page);
};

onMounted(() => {
  store.loadProducts();
});
</script>

<style scoped>
.loading-container {
  display: flex;
  justify-content: center;
  padding: 50px;
}

.product-card {
  height: 100%;
}

.product-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
}

.price {
  font-weight: bold;
  color: #f50;
  font-size: 1.1em;
}

.category {
  color: #888;
  font-size: 0.9em;
}

.date {
  margin-top: 4px;
  font-size: 0.8em;
  color: #aaa;
  text-align: right;
}

.pagination-container {
  margin-top: 24px;
  display: flex;
  justify-content: center;
}
</style>
