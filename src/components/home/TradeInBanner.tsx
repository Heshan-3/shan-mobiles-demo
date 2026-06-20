import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RefreshCw } from 'lucide-react';
export function TradeInBanner() {
  return (
    <section className="py-12 px-4 md:px-6">
      <div className="container mx-auto">
        <div className="bg-gradient-to-br from-apple-blue to-blue-800 rounded-3xl overflow-hidden relative">
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>

          <div className="relative z-10 p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white max-w-2xl text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-white/20 px-4 py-2 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
                <RefreshCw className="w-4 h-4" />
                Trade-In Program
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">
                Upgrade your tech. <br className="hidden md:block" />
                Lower your price.
              </h2>
              <p className="text-blue-100 text-lg mb-8">
                Trade in your eligible smartphone for credit toward your next
                purchase. Get an instant valuation in-store.
              </p>
              <Link
                to="/trade-in"
                className="inline-flex items-center gap-2 bg-white text-apple-blue px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition-colors">
                
                Learn More <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="hidden lg:block w-1/3">
              <img
                src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&q=80&w=600"
                alt="Trade in phones"
                className="rounded-2xl shadow-2xl transform rotate-12 hover:rotate-0 transition-transform duration-500" />
              
            </div>
          </div>
        </div>
      </div>
    </section>);

}