import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Filter, ChevronDown, Check } from 'lucide-react';
import { products } from '../data/mockData';
import { cn } from '../utils/cn';
import { useScreenInit } from '../useScreenInit';
export function Products() {
  useScreenInit();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  // Filters state
  const initialBrand = searchParams.get('brand') || 'All';
  const [selectedBrand, setSelectedBrand] = useState(initialBrand);
  const [sortBy, setSortBy] = useState('latest');
  const brands = ['All', 'Apple', 'Samsung', 'Google'];
  const sortOptions = [
  {
    value: 'latest',
    label: 'Latest Arrivals'
  },
  {
    value: 'price-low',
    label: 'Price: Low to High'
  },
  {
    value: 'price-high',
    label: 'Price: High to Low'
  }];

  // Filter and sort logic
  const filteredProducts = useMemo(() => {
    let result = [...products];
    if (selectedBrand !== 'All') {
      result = result.filter((p) => p.brand === selectedBrand);
    }
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'latest':
      default:
        // Assuming mock data is ordered by latest, or we use isNew
        result.sort((a, b) => a.isNew === b.isNew ? 0 : a.isNew ? -1 : 1);
        break;
    }
    return result;
  }, [selectedBrand, sortBy]);
  return (
    <>
      <Helmet>
        <title>All Products | Shan Mobiles</title>
        <meta
          name="description"
          content="Browse our wide selection of premium smartphones, including Apple, Samsung, and Google devices." />
        
      </Helmet>

      <div className="pt-24 pb-16 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 md:px-6">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-apple-darkGray mb-4">
              All Products
            </h1>
            <p className="text-apple-spaceGray">
              Discover our collection of premium devices.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar Filters (Desktop) */}
            <div className="hidden lg:block w-64 shrink-0">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-28">
                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                  <Filter className="w-5 h-5" /> Filters
                </h3>

                <div className="mb-6">
                  <h4 className="font-medium text-sm text-gray-500 mb-3 uppercase tracking-wider">
                    Brand
                  </h4>
                  <div className="space-y-2">
                    {brands.map((brand) =>
                    <button
                      key={brand}
                      onClick={() => setSelectedBrand(brand)}
                      className={cn(
                        'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between',
                        selectedBrand === brand ?
                        'bg-apple-gray text-apple-darkGray font-medium' :
                        'text-gray-600 hover:bg-gray-50'
                      )}>
                      
                        {brand}
                        {selectedBrand === brand &&
                      <Check className="w-4 h-4" />
                      }
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Filter Toggle */}
            <div className="lg:hidden flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="flex items-center gap-2 font-medium">
                
                <Filter className="w-5 h-5" /> Filters
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-none text-sm font-medium focus:ring-0 cursor-pointer">
                
                {sortOptions.map((opt) =>
                <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                )}
              </select>
            </div>

            {/* Mobile Filters Dropdown */}
            {isFilterOpen &&
            <div className="lg:hidden bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-4 animate-fade-in">
                <h4 className="font-medium text-sm text-gray-500 mb-3 uppercase tracking-wider">
                  Brand
                </h4>
                <div className="flex flex-wrap gap-2">
                  {brands.map((brand) =>
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  className={cn(
                    'px-4 py-2 rounded-full text-sm transition-colors border',
                    selectedBrand === brand ?
                    'bg-apple-darkGray text-white border-apple-darkGray' :
                    'bg-white text-gray-600 border-gray-200 hover:border-gray-300'
                  )}>
                  
                      {brand}
                    </button>
                )}
                </div>
              </div>
            }

            {/* Product Grid */}
            <div className="flex-grow">
              {/* Desktop Sort */}
              <div className="hidden lg:flex justify-end mb-6">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-500">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-white border border-gray-200 rounded-lg px-3 py-1.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-apple-blue cursor-pointer">
                    
                    {sortOptions.map((opt) =>
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    )}
                  </select>
                </div>
              </div>

              {filteredProducts.length === 0 ?
              <div className="bg-white p-12 rounded-2xl text-center border border-gray-100">
                  <h3 className="text-xl font-semibold mb-2">
                    No products found
                  </h3>
                  <p className="text-gray-500">
                    Try adjusting your filters to find what you're looking for.
                  </p>
                  <button
                  onClick={() => setSelectedBrand('All')}
                  className="mt-4 text-apple-blue font-medium hover:underline">
                  
                    Clear all filters
                  </button>
                </div> :

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredProducts.map((product) =>
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className="block group">
                  
                      <div className="bg-white rounded-2xl p-6 h-full flex flex-col transition-all duration-300 hover:shadow-xl border border-gray-100 hover:border-transparent">
                        <div className="relative aspect-square mb-6 overflow-hidden rounded-xl bg-gray-50 flex items-center justify-center p-4">
                          {product.isNew &&
                      <span className="absolute top-3 left-3 bg-black text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                              NEW
                            </span>
                      }
                          <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500" />
                      
                        </div>
                        <div className="flex-grow flex flex-col">
                          <p className="text-xs text-apple-spaceGray mb-1 uppercase tracking-wider">
                            {product.brand}
                          </p>
                          <h3 className="text-lg font-semibold text-apple-darkGray mb-2 line-clamp-1">
                            {product.name}
                          </h3>

                          <div className="flex flex-wrap gap-2 mb-4">
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
                              {product.condition}
                            </span>
                            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
                              {product.storageOptions[0] || 'Standard'}
                            </span>
                          </div>

                          <div className="mt-auto pt-4 border-t border-gray-100 flex items-end justify-between">
                            <div>
                              {product.originalPrice &&
                          <p className="text-sm text-gray-400 line-through mb-0.5">
                                  Rs. {product.originalPrice.toLocaleString()}
                                </p>
                          }
                              <p className="text-xl font-bold text-apple-darkGray">
                                Rs. {product.price.toLocaleString()}
                              </p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-apple-blue group-hover:text-white transition-colors">
                              <ChevronDown className="w-4 h-4 -rotate-90" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                )}
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    </>);

}