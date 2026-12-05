import React from 'react';
import type { Product } from '../../data/products';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <article className="group overflow-hidden rounded-[14px] sm:rounded-[20px] border border-line-subtle bg-bg-elevated shadow-[0_4px_20px_-2px_rgba(22,34,20,0.06)] hover:shadow-[0_12px_30px_-4px_rgba(22,34,20,0.12)] transition-shadow duration-300">
      <div className={`relative overflow-hidden aspect-[9/16] ${product.accentTone}`}>
        <img
          src={product.image}
          alt={product.imageAlt}
          width={600}
          height={800}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
    </article>
  );
};

export default ProductCard;
