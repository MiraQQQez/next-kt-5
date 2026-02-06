import React from 'react';
import Link from 'next/link';
import { prods } from '@/data/products';

export default function ProductList(): React.ReactElement {
  return (
    <div>
      <h2>Список продуктов</h2>
      <ul>
        {prods.map((product) => (
          <li key={product.id}>
            <Link href={`/products/${product.id}`}>
              {product.name} - {product.cost} руб.
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
