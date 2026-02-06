import React from 'react';
import ProductList from '@/comps/ProductList';

export default function ProductsPage(): React.ReactElement {
  return (
    <div>
      <h1>Наши продукты</h1>
      <ProductList />
    </div>
  );
}
