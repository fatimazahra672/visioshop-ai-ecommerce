import React from 'react';
import ProductCard from './ProductCard';
import SkeletonCard from './SkeletonCard';

const ProductGrid = ({
  products = [],
  isLoading = false,
  title,
  subtitle
}) => {
  return (
    <section className="w-full">
      {(title || subtitle) && (
        <div className="mb-6">
          {title && (
            <h2 className="text-2xl font-bold text-foreground">{title}</h2>
          )}
          {subtitle && (
            <p className="text-muted-foreground mt-1">{subtitle}</p>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {isLoading
          ? [...Array(10)].map((_, i) => <SkeletonCard key={i} />)
          : products.map((product, index) => (
              <ProductCard key={product.id || index} product={product} />
            ))
        }
      </div>
    </section>
  );
};

export default ProductGrid;