import React from 'react';
import Link from 'next/link';

export default function NotFound(): React.ReactElement {
  return (
    <div>
      <h1>404 - Продукт не найден</h1>
      <p>Извините, запрошенный продукт не существует.</p>
      <Link href="/products">Вернуться к списку продуктов</Link>
    </div>
  );
}
