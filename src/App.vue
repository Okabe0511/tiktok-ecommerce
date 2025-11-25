<script setup lang="ts">
import ProductFilter from './components/ProductFilter.vue';
import ProductSort from './components/ProductSort.vue';
import ProductList from './components/ProductList.vue';
</script>

<template>
  <a-layout class="layout">
    <a-layout-header>
      <div class="logo">E-Commerce Platform</div>
    </a-layout-header>
    <a-layout-content style="padding: 0 50px">
      <a-breadcrumb style="margin: 16px 0">
        <a-breadcrumb-item>Home</a-breadcrumb-item>
        <a-breadcrumb-item>Products</a-breadcrumb-item>
      </a-breadcrumb>
      <div :style="{ background: '#fff', padding: '24px', minHeight: '280px' }">
        <a-row :gutter="24">
          <a-col :xs="24" :md="6">
            <ProductFilter />
          </a-col>
          <a-col :xs="24" :md="18">
            <ProductSort />
            <ProductList />
          </a-col>
        </a-row>
      </div>
    </a-layout-content>
    <a-layout-footer style="text-align: center">
      E-Commerce Platform ©2025 Created by Vue & Ant Design
    </a-layout-footer>
  </a-layout>
</template>

<style scoped>
.layout {
  min-height: 100vh;
}

.logo {
  float: left;
  width: auto;
  min-width: 120px;
  padding: 0 20px;
  height: 31px;
  margin: 16px 24px 16px 0;
  background: rgba(255, 255, 255, 0.3);
  color: white;
  line-height: 31px;
  text-align: center;
  font-weight: bold;
}
</style>
