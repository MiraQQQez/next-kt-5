import React from 'react';
import { notFound } from 'next/navigation';
import ProductDetail from '@/comps/ProductDetail';
import { prods } from '@/data/products';

interface ProductPageProps {
  params: {
    id: string;
  };
}

export default function ProductPage({ params }: ProductPageProps): React.ReactElement {
  const id = parseInt(params.id);
  const product = prods.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    <div>
      <h1>Детали продукта</h1>
      <ProductDetail product={product} />
    </div>
  );
}
