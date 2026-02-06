import React from 'react';
import { Product } from '@/data/products';

interface ProductDetailProps {
  product: Product;
}

export default function ProductDetail({ product }: ProductDetailProps): React.ReactElement {
  return (
    <div>
      <h2>{product.name}</h2>
      <p>Цена: {product.cost} руб.</p>
      <p>Описание: {product.desc}</p>
    </div>
  );
}
