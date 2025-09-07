import React from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../components/product/ProductCard";

// Import actual product data arrays
import {
  winterEssentials,
  streetwearJackets,
  travellight,
  monsoonReady,
  layerupLuxe,
  Product, // import Product type if needed
} from "../data/products";

// Map URL names to product arrays
const productCollections: Record<string, Product[]> = {
  "winter-essentials": winterEssentials,
  "streetwear-jackets": streetwearJackets,
  "travel-light": travellight,
  "monsoon-ready": monsoonReady,
  "layerup-luxe": layerupLuxe,
};

const Collections: React.FC = () => {
  const { collectionName } = useParams();

  // Get product array based on collection name from URL
  const products = productCollections[collectionName ?? ""] ?? [];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 capitalize text-primary-800">
        {collectionName?.replace(/-/g, " ") || "Collection"}
      </h1>

      {products.length === 0 ? (
        <p className="text-gray-500">No items found in this collection.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Collections;
