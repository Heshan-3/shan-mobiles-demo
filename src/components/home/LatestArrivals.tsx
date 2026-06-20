import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { ArrowRight } from 'lucide-react';
import { products } from '../../data/mockData';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
export function LatestArrivals() {
  const latestProducts = products.filter((p) => p.isNew).slice(0, 5);
  return (
    <section className="py-24 bg-apple-gray">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-apple-darkGray mb-4">
              Latest Arrivals
            </h2>
            <p className="text-apple-spaceGray text-lg">
              The newest technology, now available in store.
            </p>
          </div>
          <Link
            to="/products"
            className="hidden md:flex items-center gap-2 text-apple-blue font-medium hover:text-apple-blueHover transition-colors">
            
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          pagination={{
            clickable: true,
            dynamicBullets: true
          }}
          breakpoints={{
            640: {
              slidesPerView: 2
            },
            1024: {
              slidesPerView: 3
            },
            1280: {
              slidesPerView: 4
            }
          }}
          className="pb-16">
          
          {latestProducts.map((product) =>
          <SwiperSlide key={product.id}>
              <Link
              to={`/products/${product.id}`}
              className="block group h-full">
              
                <div className="bg-white rounded-3xl p-6 h-full flex flex-col transition-shadow hover:shadow-xl border border-gray-100">
                  <div className="relative aspect-square mb-6 overflow-hidden rounded-2xl bg-gray-50 flex items-center justify-center">
                    <span className="absolute top-3 left-3 bg-black text-white text-xs font-bold px-3 py-1 rounded-full z-10">
                      NEW
                    </span>
                    <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-4/5 h-4/5 object-contain group-hover:scale-105 transition-transform duration-500" />
                  
                  </div>
                  <div className="flex-grow flex flex-col">
                    <p className="text-sm text-apple-spaceGray mb-1">
                      {product.brand}
                    </p>
                    <h3 className="text-xl font-semibold text-apple-darkGray mb-2 line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="mt-auto pt-4 border-t border-gray-100">
                      <p className="text-lg font-bold text-apple-darkGray">
                        Rs. {product.price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </SwiperSlide>
          )}
        </Swiper>

        <div className="mt-8 text-center md:hidden">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-apple-blue font-medium">
            
            View All Products <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>);

}