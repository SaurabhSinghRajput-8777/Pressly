import React, { useState } from 'react';
import type { Product } from '../../data/products';
import { WhatsAppButton } from '../ui/WhatsAppButton';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [selectedSize, setSelectedSize] = useState(product.defaultSize);

  return (
    <article className="group flex flex-col justify-between rounded-[20px] bg-bg-elevated border border-line-subtle p-6 sm:p-7 shadow-[0_4px_20px_-2px_rgba(22,34,20,0.06)] hover:shadow-[0_12px_30px_-4px_rgba(22,34,20,0.12)] transition-shadow duration-300">
      <div>
        <div
          className={`relative overflow-hidden rounded-[14px] aspect-[16/10] mb-5 border border-line-subtle ${product.accentTone}`}
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            width={640}
            height={400}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute top-3 left-3 inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-bg-primary/95 text-ink-accent border border-brand-amber/30">
            {product.badge}
          </span>
        </div>

        <h3 className="font-display text-[clamp(1.375rem,1.8vw,1.625rem)] leading-[1.25] font-semibold text-ink-primary">
          {product.name}
        </h3>
        <p className="mt-2 text-sm sm:text-base leading-[1.6] text-ink-secondary line-clamp-2">
          {product.description}
        </p>
      </div>

      <div className="mt-6 pt-5 border-t border-line-subtle space-y-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-muted mb-2.5">
            Select Pack Size
          </p>
          <div className="flex flex-wrap gap-2" role="group" aria-label={`${product.name} pack sizes`}>
            {product.sizes.map((size) => {
              const isActive = size === selectedSize;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-pressed={isActive}
                  className={`px-3.5 py-1.5 rounded-[10px] text-sm font-semibold border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary ${
                    isActive
                      ? 'bg-brand-primary text-ink-inverse border-brand-primary'
                      : 'bg-bg-primary text-ink-primary border-line-strong hover:bg-bg-secondary'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        <WhatsAppButton
          label={`Enquire on WhatsApp (${selectedSize})`}
          productName={product.name}
          size={selectedSize}
          mode="product"
          variant="card"
          fullWidth
        />
      </div>
    </article>
  );
};

export default ProductCard;
