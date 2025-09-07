import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard';
import { monsoonReady } from '../data/products'; // make sure monsoonReady is exported from products

const MonsoonReady: React.FC = () => {
  return (
<div className="container mx-auto px-4 pt-20 pb-8">
      <h1 className="text-3xl font-bold mb-6 text-primary-800">Monsoon Ready</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {monsoonReady.map(product => (
          <Link to={`/product/${product.id}`} key={product.id}>
            <ProductCard product={product} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MonsoonReady;
