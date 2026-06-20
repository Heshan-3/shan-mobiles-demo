import React, { useEffect, useState, Component } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  MessageCircle,
  Shield,
  Check,
  ArrowLeft,
  Battery,
  Info } from
'lucide-react';
import { products } from '../data/mockData';
import { cn } from '../utils/cn';
import { useScreenInit } from '../useScreenInit';
export function ProductDetails() {
  useScreenInit();
  const { id } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();
  const product = products.find((p) => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedStorage, setSelectedStorage] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  useEffect(() => {
    if (product) {
      setSelectedImage(0);
      setSelectedStorage(product.storageOptions[0] || '');
      setSelectedColor(product.colors[0]?.name || '');
    }
  }, [product]);
  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold mb-4">Product not found</h2>
        <button
          onClick={() => navigate('/products')}
          className="text-apple-blue hover:underline">
          
          Return to products
        </button>
      </div>);

  }
  const whatsappMessage = encodeURIComponent(
    `Hi Shan Mobiles, I'm interested in the ${product.name} (${selectedStorage}, ${selectedColor}). Is it available?`
  );
  return (
    <>
      <Helmet>
        <title>{product.name} | Shan Mobiles</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <div className="pt-24 pb-20 bg-white min-h-screen">
        <div className="container mx-auto px-4 md:px-6">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-apple-darkGray mb-8 transition-colors">
            
            <ArrowLeft className="w-4 h-4" /> Back to products
          </Link>

          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            {/* Image Gallery */}
            <div className="w-full lg:w-1/2">
              <div className="bg-gray-50 rounded-3xl p-8 mb-4 aspect-square flex items-center justify-center relative">
                {product.isNew &&
                <span className="absolute top-6 left-6 bg-black text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                    NEW
                  </span>
                }
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-contain mix-blend-multiply" />
                
              </div>

              {product.images.length > 1 &&
              <div className="flex gap-4 overflow-x-auto pb-2">
                  {product.images.map((img, idx) =>
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={cn(
                    'w-20 h-20 rounded-xl bg-gray-50 p-2 shrink-0 border-2 transition-all',
                    selectedImage === idx ?
                    'border-apple-blue' :
                    'border-transparent hover:border-gray-200'
                  )}>
                  
                      <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="w-full h-full object-contain mix-blend-multiply" />
                  
                    </button>
                )}
                </div>
              }
            </div>

            {/* Product Info */}
            <div className="w-full lg:w-1/2 flex flex-col">
              <p className="text-sm text-apple-spaceGray mb-2 uppercase tracking-wider font-medium">
                {product.brand}
              </p>
              <h1 className="text-3xl md:text-5xl font-bold text-apple-darkGray mb-4">
                {product.name}
              </h1>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-2xl font-bold text-apple-darkGray">
                  Rs. {product.price.toLocaleString()}
                </span>
                {product.originalPrice &&
                <span className="text-lg text-gray-400 line-through">
                    Rs. {product.originalPrice.toLocaleString()}
                  </span>
                }
              </div>

              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                {product.description}
              </p>

              {/* Storage Options */}
              {product.storageOptions.length > 0 &&
              <div className="mb-8">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">
                    Storage
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {product.storageOptions.map((storage) =>
                  <button
                    key={storage}
                    onClick={() => setSelectedStorage(storage)}
                    className={cn(
                      'px-6 py-3 rounded-xl border-2 text-sm font-medium transition-all',
                      selectedStorage === storage ?
                      'border-apple-blue text-apple-blue bg-blue-50' :
                      'border-gray-200 text-gray-600 hover:border-gray-300'
                    )}>
                    
                        {storage}
                      </button>
                  )}
                  </div>
                </div>
              }

              {/* Color Options */}
              {product.colors.length > 0 &&
              <div className="mb-8">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">
                    Color -{' '}
                    <span className="text-gray-500 font-normal">
                      {selectedColor}
                    </span>
                  </h3>
                  <div className="flex flex-wrap gap-4">
                    {product.colors.map((color) =>
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={cn(
                      'w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center',
                      selectedColor === color.name ?
                      'border-apple-blue scale-110' :
                      'border-transparent hover:scale-105'
                    )}
                    style={{
                      padding: '2px'
                    }}
                    title={color.name}>
                    
                        <span
                      className="w-full h-full rounded-full border border-black/10"
                      style={{
                        backgroundColor: color.hex
                      }} />
                    
                      </button>
                  )}
                  </div>
                </div>
              }

              {/* Quick Specs */}
              <div className="bg-gray-50 rounded-2xl p-6 mb-8 grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-apple-blue shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500 uppercase">Warranty</p>
                    <p className="font-medium text-sm">{product.warranty}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-apple-blue shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-500 uppercase">Condition</p>
                    <p className="font-medium text-sm">{product.condition}</p>
                  </div>
                </div>
                {product.batteryHealth &&
                <div className="flex items-start gap-3 col-span-2">
                    <Battery className="w-5 h-5 text-apple-blue shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-gray-500 uppercase">
                        Battery Health
                      </p>
                      <p className="font-medium text-sm">
                        {product.batteryHealth}
                      </p>
                    </div>
                  </div>
                }
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a
                  href={`https://wa.me/94771234567?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-[#25D366] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#20bd5a] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-green-500/20">
                  
                  <MessageCircle className="w-6 h-6" />
                  Inquire on WhatsApp
                </a>
              </div>

              {/* Features & In the Box */}
              <div className="border-t border-gray-100 pt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-semibold mb-4">Key Features</h3>
                  <ul className="space-y-3">
                    {product.features.map((feature, idx) =>
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-gray-600 text-sm">
                      
                        <Check className="w-4 h-4 text-apple-blue shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    )}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-4">In the Box</h3>
                  <ul className="space-y-3">
                    {product.includedAccessories.map((item, idx) =>
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-gray-600 text-sm">
                      
                        <div className="w-1.5 h-1.5 rounded-full bg-gray-300 mt-1.5 shrink-0" />
                        {item}
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>);

}