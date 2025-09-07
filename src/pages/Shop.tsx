import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Filter, SlidersHorizontal, X, ChevronDown, GridIcon, List } from 'lucide-react';
import { products, Product } from '../data/products';
import ProductCard from '../components/product/ProductCard';

const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  // Filter states
  const [selectedGender, setSelectedGender] = useState<string>(searchParams.get('category') || '');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [sortOption, setSortOption] = useState(searchParams.get('sort') || 'newest');
  
  // Get unique values for filters
  const types = [...new Set(products.map(p => p.type))];
  const sizes = [...new Set(products.flatMap(p => p.sizes))];

  useEffect(() => {
    // Update title
    document.title = 'Shop Jackets | LayerUp';
    
    // Apply filters
    let result = [...products];
    
    // Gender filter
    if (selectedGender) {
      result = result.filter(p => 
        selectedGender === 'men' ? p.gender === 'men' || p.gender === 'unisex' :
        selectedGender === 'women' ? p.gender === 'women' || p.gender === 'unisex' :
        p.gender === selectedGender
      );
    }
    
    // Type filter
    if (selectedTypes.length > 0) {
      result = result.filter(p => selectedTypes.includes(p.type));
    }
    
    // Size filter
    if (selectedSizes.length > 0) {
      result = result.filter(p => p.sizes.some(size => selectedSizes.includes(size)));
    }
    
    // Price filter
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    
    // Sorting
    switch(sortOption) {
      case 'price-low-high':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high-low':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'bestselling':
        result.sort((a, b) => (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
      default:
        result.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
        break;
    }
    
    setFilteredProducts(result);
  }, [selectedGender, selectedTypes, selectedSizes, priceRange, sortOption]);

  // Handle filter changes
  const handleGenderChange = (gender: string) => {
    setSelectedGender(gender);
    if (gender) {
      searchParams.set('category', gender);
    } else {
      searchParams.delete('category');
    }
    setSearchParams(searchParams);
  };

  const handleTypeChange = (type: string) => {
    setSelectedTypes(prev => 
      prev.includes(type) 
        ? prev.filter(t => t !== type) 
        : [...prev, type]
    );
  };

  const handleSizeChange = (size: string) => {
    setSelectedSizes(prev => 
      prev.includes(size) 
        ? prev.filter(s => s !== size) 
        : [...prev, size]
    );
  };

  const handleSortChange = (sort: string) => {
    setSortOption(sort);
    if (sort) {
      searchParams.set('sort', sort);
    } else {
      searchParams.delete('sort');
    }
    setSearchParams(searchParams);
  };

  const handlePriceChange = (event: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = parseInt(event.target.value);
    setPriceRange(prev => {
      const newRange = [...prev] as [number, number];
      newRange[index] = value;
      return newRange;
    });
  };

  const resetFilters = () => {
    setSelectedGender('');
    setSelectedTypes([]);
    setSelectedSizes([]);
    setPriceRange([0, 500]);
    setSortOption('newest');
    setSearchParams({});
  };

  const toggleMobileFilters = () => {
    setMobileFiltersOpen(!mobileFiltersOpen);
  };

  const FilterAccordion = ({ title, children }: { title: string; children: React.ReactNode }) => {
    const [isOpen, setIsOpen] = useState(true);
    
    return (
      <div className="border-b border-secondary-200 py-4">
        <button 
          className="flex items-center justify-between w-full text-left"
          onClick={() => setIsOpen(!isOpen)}
        >
          <h3 className="text-lg font-medium text-primary-800">{title}</h3>
          <ChevronDown 
            size={18} 
            className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`} 
          />
        </button>
        <div className={`mt-2 ${isOpen ? 'block' : 'hidden'}`}>
          {children}
        </div>
      </div>
    );
  };

  return (
    <div className="pt-20 pb-16 bg-white">
      <div className="container-custom">
        {/* Page header */}
        <div className="py-8">
          <h1 className="text-center">Shop All Jackets</h1>
        </div>
        
        {/* Mobile filter button */}
        <div className="lg:hidden mb-4 flex justify-between items-center">
          <button
            onClick={toggleMobileFilters}
            className="flex items-center space-x-1 bg-secondary-100 hover:bg-secondary-200 px-4 py-2 rounded-md text-secondary-800"
          >
            <Filter size={18} />
            <span>Filters</span>
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="relative">
              <select
                value={sortOption}
                onChange={(e) => handleSortChange(e.target.value)}
                className="appearance-none bg-white border border-secondary-300 text-secondary-700 py-2 px-4 pr-8 rounded-md"
              >
                <option value="newest">Newest</option>
                <option value="price-low-high">Price: Low to High</option>
                <option value="price-high-low">Price: High to Low</option>
                <option value="bestselling">Bestselling</option>
                <option value="rating">Top Rated</option>
              </select>
              <ChevronDown size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-secondary-500" />
            </div>
            
            <div className="flex border border-secondary-300 rounded-md">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-secondary-100 text-primary-800' : 'text-secondary-500'}`}
                aria-label="Grid view"
              >
                <GridIcon size={18} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-secondary-100 text-primary-800' : 'text-secondary-500'}`}
                aria-label="List view"
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col lg:flex-row">
          {/* Sidebar filters - desktop */}
          <div className="hidden lg:block w-64 flex-shrink-0 pr-8">
            <div className="sticky top-24">
              <div className="mb-6 flex justify-between items-center">
                <h2 className="text-xl font-semibold text-primary-800">Filters</h2>
                <button 
                  onClick={resetFilters}
                  className="text-sm text-primary-600 hover:text-primary-800"
                >
                  Reset All
                </button>
              </div>
              
              <FilterAccordion title="Category">
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input 
                      type="radio" 
                      checked={selectedGender === ''} 
                      onChange={() => handleGenderChange('')}
                      className="text-primary-600 focus:ring-primary-500 h-4 w-4" 
                    />
                    <span className="ml-2 text-secondary-700">All</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="radio" 
                      checked={selectedGender === 'men'} 
                      onChange={() => handleGenderChange('men')}
                      className="text-primary-600 focus:ring-primary-500 h-4 w-4" 
                    />
                    <span className="ml-2 text-secondary-700">Men</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="radio" 
                      checked={selectedGender === 'women'} 
                      onChange={() => handleGenderChange('women')}
                      className="text-primary-600 focus:ring-primary-500 h-4 w-4" 
                    />
                    <span className="ml-2 text-secondary-700">Women</span>
                  </label>
                  <label className="flex items-center">
                    <input 
                      type="radio" 
                      checked={selectedGender === 'unisex'} 
                      onChange={() => handleGenderChange('unisex')}
                      className="text-primary-600 focus:ring-primary-500 h-4 w-4" 
                    />
                    <span className="ml-2 text-secondary-700">Unisex</span>
                  </label>
                </div>
              </FilterAccordion>
              
              <FilterAccordion title="Type">
                <div className="space-y-2 max-h-60 overflow-auto">
                  {types.map(type => (
                    <label key={type} className="flex items-center">
                      <input 
                        type="checkbox" 
                        checked={selectedTypes.includes(type)} 
                        onChange={() => handleTypeChange(type)}
                        className="text-primary-600 focus:ring-primary-500 h-4 w-4 rounded" 
                      />
                      <span className="ml-2 text-secondary-700 capitalize">{type.replace('-', ' ')}</span>
                    </label>
                  ))}
                </div>
              </FilterAccordion>
              
              <FilterAccordion title="Size">
                <div className="flex flex-wrap gap-2">
                  {sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => handleSizeChange(size)}
                      className={`px-3 py-1 rounded-md text-sm font-medium ${
                        selectedSizes.includes(size)
                          ? 'bg-primary-600 text-white'
                          : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </FilterAccordion>
              
              <FilterAccordion title="Price">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-secondary-700">${priceRange[0]}</span>
                    <span className="text-secondary-700">${priceRange[1]}</span>
                  </div>
                  <div className="flex space-x-4">
                    <input
                      type="range"
                      min="0"
                      max="500"
                      step="10"
                      value={priceRange[0]}
                      onChange={(e) => handlePriceChange(e, 0)}
                      className="w-full"
                    />
                    <input
                      type="range"
                      min="0"
                      max="500"
                      step="10"
                      value={priceRange[1]}
                      onChange={(e) => handlePriceChange(e, 1)}
                      className="w-full"
                    />
                  </div>
                </div>
              </FilterAccordion>
            </div>
          </div>
          
          {/* Mobile filters sidebar */}
          <motion.div
            className={`fixed inset-0 bg-black bg-opacity-50 z-50 lg:hidden ${mobileFiltersOpen ? 'block' : 'hidden'}`}
            onClick={toggleMobileFilters}
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3 }}
              className="absolute top-0 left-0 bottom-0 w-4/5 max-w-sm bg-white overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-4 border-b border-secondary-200 flex justify-between items-center">
                <h2 className="text-xl font-semibold text-primary-800">Filters</h2>
                <button onClick={toggleMobileFilters}>
                  <X size={24} className="text-secondary-500" />
                </button>
              </div>
              
              <div className="p-4">
                <div className="mb-4 flex justify-end">
                  <button 
                    onClick={resetFilters}
                    className="text-sm text-primary-600 hover:text-primary-800"
                  >
                    Reset All
                  </button>
                </div>
                
                <FilterAccordion title="Category">
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input 
                        type="radio" 
                        checked={selectedGender === ''} 
                        onChange={() => handleGenderChange('')}
                        className="text-primary-600 focus:ring-primary-500 h-4 w-4" 
                      />
                      <span className="ml-2 text-secondary-700">All</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="radio" 
                        checked={selectedGender === 'men'} 
                        onChange={() => handleGenderChange('men')}
                        className="text-primary-600 focus:ring-primary-500 h-4 w-4" 
                      />
                      <span className="ml-2 text-secondary-700">Men</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="radio" 
                        checked={selectedGender === 'women'} 
                        onChange={() => handleGenderChange('women')}
                        className="text-primary-600 focus:ring-primary-500 h-4 w-4" 
                      />
                      <span className="ml-2 text-secondary-700">Women</span>
                    </label>
                    <label className="flex items-center">
                      <input 
                        type="radio" 
                        checked={selectedGender === 'unisex'} 
                        onChange={() => handleGenderChange('unisex')}
                        className="text-primary-600 focus:ring-primary-500 h-4 w-4" 
                      />
                      <span className="ml-2 text-secondary-700">Unisex</span>
                    </label>
                  </div>
                </FilterAccordion>
                
                <FilterAccordion title="Type">
                  <div className="space-y-2 max-h-40 overflow-auto">
                    {types.map(type => (
                      <label key={type} className="flex items-center">
                        <input 
                          type="checkbox" 
                          checked={selectedTypes.includes(type)} 
                          onChange={() => handleTypeChange(type)}
                          className="text-primary-600 focus:ring-primary-500 h-4 w-4 rounded" 
                        />
                        <span className="ml-2 text-secondary-700 capitalize">{type.replace('-', ' ')}</span>
                      </label>
                    ))}
                  </div>
                </FilterAccordion>
                
                <FilterAccordion title="Size">
                  <div className="flex flex-wrap gap-2">
                    {sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => handleSizeChange(size)}
                        className={`px-3 py-1 rounded-md text-sm font-medium ${
                          selectedSizes.includes(size)
                            ? 'bg-primary-600 text-white'
                            : 'bg-secondary-100 text-secondary-700 hover:bg-secondary-200'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </FilterAccordion>
                
                <FilterAccordion title="Price">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-secondary-700">${priceRange[0]}</span>
                      <span className="text-secondary-700">${priceRange[1]}</span>
                    </div>
                    <div className="flex space-x-4">
                      <input
                        type="range"
                        min="0"
                        max="500"
                        step="10"
                        value={priceRange[0]}
                        onChange={(e) => handlePriceChange(e, 0)}
                        className="w-full"
                      />
                      <input
                        type="range"
                        min="0"
                        max="500"
                        step="10"
                        value={priceRange[1]}
                        onChange={(e) => handlePriceChange(e, 1)}
                        className="w-full"
                      />
                    </div>
                  </div>
                </FilterAccordion>
              </div>
              
              <div className="p-4 border-t border-secondary-200">
                <button
                  onClick={toggleMobileFilters}
                  className="w-full btn-primary"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </motion.div>
          
          {/* Main content */}
          <div className="flex-1">
            {/* Sort and view options - desktop */}
            <div className="hidden lg:flex justify-between items-center mb-6">
              <p className="text-secondary-600">
                Showing {filteredProducts.length} results
              </p>
              
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <label className="mr-2 text-secondary-700">Sort by:</label>
                  <select
                    value={sortOption}
                    onChange={(e) => handleSortChange(e.target.value)}
                    className="appearance-none bg-white border border-secondary-300 text-secondary-700 py-2 px-4 pr-8 rounded-md"
                  >
                    <option value="newest">Newest</option>
                    <option value="price-low-high">Price: Low to High</option>
                    <option value="price-high-low">Price: High to Low</option>
                    <option value="bestselling">Bestselling</option>
                    <option value="rating">Top Rated</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-secondary-500" />
                </div>
                
                <div className="flex border border-secondary-300 rounded-md">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-secondary-100 text-primary-800' : 'text-secondary-500'}`}
                    aria-label="Grid view"
                  >
                    <GridIcon size={18} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-secondary-100 text-primary-800' : 'text-secondary-500'}`}
                    aria-label="List view"
                  >
                    <List size={18} />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Active filters */}
            <div className="mb-6">
              <div className="flex flex-wrap gap-2">
                {selectedGender && (
                  <div className="bg-secondary-100 text-secondary-800 px-3 py-1 rounded-full text-sm flex items-center">
                    <span className="capitalize">{selectedGender}</span>
                    <button onClick={() => handleGenderChange('')} className="ml-2">
                      <X size={14} />
                    </button>
                  </div>
                )}
                
                {selectedTypes.map(type => (
                  <div key={type} className="bg-secondary-100 text-secondary-800 px-3 py-1 rounded-full text-sm flex items-center">
                    <span className="capitalize">{type.replace('-', ' ')}</span>
                    <button onClick={() => handleTypeChange(type)} className="ml-2">
                      <X size={14} />
                    </button>
                  </div>
                ))}
                
                {selectedSizes.map(size => (
                  <div key={size} className="bg-secondary-100 text-secondary-800 px-3 py-1 rounded-full text-sm flex items-center">
                    <span>Size: {size}</span>
                    <button onClick={() => handleSizeChange(size)} className="ml-2">
                      <X size={14} />
                    </button>
                  </div>
                ))}
                
                {(priceRange[0] > 0 || priceRange[1] < 500) && (
                  <div className="bg-secondary-100 text-secondary-800 px-3 py-1 rounded-full text-sm flex items-center">
                    <span>${priceRange[0]} - ${priceRange[1]}</span>
                    <button onClick={() => setPriceRange([0, 500])} className="ml-2">
                      <X size={14} />
                    </button>
                  </div>
                )}
                
                {(selectedGender || selectedTypes.length > 0 || selectedSizes.length > 0 || priceRange[0] > 0 || priceRange[1] < 500) && (
                  <button 
                    onClick={resetFilters}
                    className="text-primary-600 hover:text-primary-800 text-sm underline"
                  >
                    Clear all
                  </button>
                )}
              </div>
            </div>
            
            {/* Products grid/list */}
            {filteredProducts.length > 0 ? (
              viewMode === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                  {filteredProducts.map(product => (
                    <div key={product.id} className="flex flex-col sm:flex-row bg-white rounded-lg shadow-md overflow-hidden">
                      <div className="sm:w-1/3 h-64 sm:h-auto">
                        <img 
                          src={product.colors[0].images[0]} 
                          alt={product.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-6 sm:w-2/3 flex flex-col">
                        <h3 className="text-xl font-medium text-primary-800 mb-2">{product.name}</h3>
                        <div className="flex items-center mb-2">
                          <div className="flex items-center text-yellow-500">
                            <Star size={16} fill="currentColor" />
                            <span className="ml-1 text-sm text-secondary-700">{product.rating}</span>
                          </div>
                          <span className="mx-2 text-secondary-300">|</span>
                          <span className="text-sm text-secondary-500">{product.reviewCount} reviews</span>
                        </div>
                        <p className="text-secondary-600 mb-4 flex-grow">{product.description.slice(0, 120)}...</p>
                        <div className="flex flex-wrap gap-2 mb-4">
                          <span className="text-sm text-secondary-600">Available sizes:</span>
                          {product.sizes.map(size => (
                            <span key={size} className="px-2 py-1 text-xs bg-secondary-100 rounded-md">{size}</span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            {product.onSale && product.compareAtPrice ? (
                              <>
                                <span className="text-accent-400 font-semibold text-xl">${product.price.toFixed(2)}</span>
                                <span className="ml-2 text-secondary-400 text-sm line-through">${product.compareAtPrice.toFixed(2)}</span>
                              </>
                            ) : (
                              <span className="text-primary-800 font-semibold text-xl">${product.price.toFixed(2)}</span>
                            )}
                          </div>
                          <a 
                            href={`/product/${product.id}`}
                            className="btn-primary"
                          >
                            View Details
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )
            ) : (
              <div className="text-center py-12">
                <SlidersHorizontal size={48} className="mx-auto mb-4 text-secondary-400" />
                <h3 className="text-xl font-medium text-primary-800 mb-2">No products found</h3>
                <p className="text-secondary-600 mb-6">Try adjusting your filters to find what you're looking for.</p>
                <button 
                  onClick={resetFilters}
                  className="btn-primary"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;