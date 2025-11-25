export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  date: string;
}

const categories = ['Electronics', 'Clothing', 'Books', 'Sports'];

const generateProducts = (count: number): Product[] => {
  const products: Product[] = [];
  for (let i = 1; i <= count; i++) {
    const category = categories[(i - 1) % categories.length] || 'General';
    products.push({
      id: i,
      name: `Product-${i}`,
      price: parseFloat((Math.random() * 1000).toFixed(2)),
      category: category,
      image: `/images/products/${i}.svg`,
      date: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString().split('T')[0] || '',
    });
  }
  return products;
};

export const mockProducts = generateProducts(30);

export const fetchProducts = (
  page: number = 1,
  pageSize: number = 10,
  filterCategory: string = '',
  sortOption: string = 'default'
): Promise<{ data: Product[]; total: number }> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      let filtered = [...mockProducts];

      if (filterCategory) {
        filtered = filtered.filter((p) => p.category === filterCategory);
      }

      if (sortOption === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (sortOption === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
      } else if (sortOption === 'date-desc') {
        filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      }

      const total = filtered.length;
      const start = (page - 1) * pageSize;
      const end = start + pageSize;
      const data = filtered.slice(start, end);

      resolve({ data, total });
    }, 500); // Simulate network delay
  });
};
