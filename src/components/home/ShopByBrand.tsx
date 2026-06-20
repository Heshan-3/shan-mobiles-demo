import React from 'react';
import { Link } from 'react-router-dom';
const brands = [
{
  name: 'Apple',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
  path: '/products?brand=Apple'
},
{
  name: 'Samsung',
  logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQ1dNKRigaZDjjxh38byMJdgaDZzPbac_yoX8Sajkt4A&s=10',
  path: '/products?brand=Samsung'
},
{
  name: 'Google',
  logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
  path: '/products?brand=Google'
}];

export function ShopByBrand() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-apple-darkGray mb-4">
            Shop by Brand
          </h2>
          <p className="text-apple-spaceGray text-lg">
            We carry the world's most trusted smartphone brands.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {brands.map((brand) =>
          <Link
            key={brand.name}
            to={brand.path}
            className="group flex flex-col items-center justify-center p-12 rounded-3xl bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-100">
            
              <div className="h-16 flex items-center justify-center mb-6">
                <img
                src={brand.logo}
                alt={brand.name}
                className="max-h-full max-w-[150px] object-contain opacity-70 group-hover:opacity-100 transition-opacity" />
              
              </div>
              <span className="font-medium text-apple-darkGray group-hover:text-apple-blue transition-colors">
                Shop {brand.name}
              </span>
            </Link>
          )}
        </div>
      </div>
    </section>);

}