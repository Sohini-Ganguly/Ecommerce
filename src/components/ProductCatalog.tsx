// import React, { useState } from 'react';

// interface Product {
//   id: number;
//   name: string;
//   description: string;
//   price: number;
//   compareAtPrice?: number;
//   category: string;
//   type: string;
//   gender: string;
//   collections: string[];
//   rating: number;
//   reviews: number;
//   colors: string[];
//   sizes: string[];
//   isBestSeller: boolean;
//   isOnSale: boolean;
//   isNewArrival: boolean;
// }

// const products: Product[] = [
//   {
//     id: 1,
//     name: "Men's Down Jacket",
//     description: "Warm and lightweight down jacket for men.",
//     price: 149.99,
//     compareAtPrice: 199.99,
//     category: "Outerwear",
//     type: "Jacket",
//     gender: "Men",
//     collections: ["Winter", "Best Sellers"],
//     rating: 4.5,
//     reviews: 120,
//     colors: ["Black", "Navy", "Olive"],
//     sizes: ["S", "M", "L", "XL"],
//     isBestSeller: true,
//     isOnSale: true,
//     isNewArrival: false,
//   },
//   {
//     id: 2,
//     name: "Women's Parka",
//     description: "Stylish and insulated parka for women.",
//     price: 189.99,
//     compareAtPrice: 249.99,
//     category: "Outerwear",
//     type: "Parka",
//     gender: "Women",
//     collections: ["Winter", "New Arrivals"],
//     rating: 4.8,
//     reviews: 95,
//     colors: ["Red", "Black", "White"],
//     sizes: ["XS", "S", "M", "L"],
//     isBestSeller: false,
//     isOnSale: true,
//     isNewArrival: true,
//   },
//   {
//     id: 3,
//     name: "Unisex Rain Jacket",
//     description: "Waterproof and breathable rain jacket for all genders.",
//     price: 99.99,
//     category: "Outerwear",
//     type: "Rain Jacket",
//     gender: "Unisex",
//     collections: ["Spring", "Essentials"],
//     rating: 4.3,
//     reviews: 60,
//     colors: ["Yellow", "Blue", "Green"],
//     sizes: ["XS", "S", "M", "L", "XL"],
//     isBestSeller: false,
//     isOnSale: false,
//     isNewArrival: true,
//   },
//   {
//     id: 4,
//     name: "Men's Wool Coat",
//     description: "Classic wool coat for men, perfect for formal occasions.",
//     price: 199.99,
//     category: "Outerwear",
//     type: "Coat",
//     gender: "Men",
//     collections: ["Fall", "Formal"],
//     rating: 4.6,
//     reviews: 45,
//     colors: ["Charcoal", "Camel"],
//     sizes: ["M", "L", "XL"],
//     isBestSeller: true,
//     isOnSale: false,
//     isNewArrival: false,
//   },
//   {
//     id: 5,
//     name: "Women's Trench Coat",
//     description: "Elegant trench coat for women with a tailored fit.",
//     price: 159.99,
//     compareAtPrice: 199.99,
//     category: "Outerwear",
//     type: "Trench Coat",
//     gender: "Women",
//     collections: ["Spring", "Best Sellers"],
//     rating: 4.7,
//     reviews: 78,
//     colors: ["Beige", "Navy"],
//     sizes: ["XS", "S", "M"],
//     isBestSeller: true,
//     isOnSale: true,
//     isNewArrival: false,
//   },
// ];

// const ProductCatalog: React.FC = () => {
//   const [searchTerm, setSearchTerm] = useState('');

//   const filteredProducts = products.filter((product) =>
//     product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     product.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     product.type.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="p-4 max-w-7xl mx-auto">
//       <input
//         type="text"
//         placeholder="Search products..."
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//         className="w-full p-3 border border-gray-300 rounded-lg mb-6"
//       />

//       {filteredProducts.length === 0 ? (
//         <p className="text-center text-gray-500">No products found.</p>
//       ) : (
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//           {filteredProducts.map((product) => (
//             <div
//               key={product.id}
//               className="border rounded-lg p-4 shadow hover:shadow-md transition"
//             >
//               <h2 className="text-xl font-semibold">{product.name}</h2>
//               <p className="text-gray-600">{product.description}</p>
//               <div className="mt-2">
//                 <span className="text-blue-600 font-bold text-lg">
//                   ${product.price.toFixed(2)}
//                 </span>
//                 {product.compareAtPrice && (
//                   <span className="ml-2 text-sm text-gray-400 line-through">
//                     ${product.compareAtPrice.toFixed(2)}
//                   </span>
//                 )}
//               </div>
//               <p className="text-sm text-gray-500 mt-1">
//                 {product.category} • {product.type}
//               </p>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProductCatalog;
