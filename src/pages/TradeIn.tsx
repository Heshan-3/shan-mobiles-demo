import React, { useState, Component } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  RefreshCw,
  CheckCircle2,
  ArrowRight,
  Smartphone,
  ShieldCheck,
  DollarSign } from
'lucide-react';
import { useScreenInit } from '../useScreenInit';
export function TradeIn() {
  useScreenInit();
  const [model, setModel] = useState('');
  const [storage, setStorage] = useState('');
  const [condition, setCondition] = useState('');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = encodeURIComponent(
      `Hi, I want to trade in my ${model} (${storage}, ${condition} condition). What is the estimated value?`
    );
    window.open(`https://wa.me/94771234567?text=${message}`, '_blank');
  };
  return (
    <>
      <Helmet>
        <title>Trade In Your Device | Shan Mobiles</title>
        <meta
          name="description"
          content="Trade in your old smartphone for credit toward a new one. Get the best valuation in Anuradhapura." />
        
      </Helmet>

      <div className="pt-24 pb-20 bg-white min-h-screen">
        {/* Hero */}
        <div className="bg-apple-gray py-20 px-4 md:px-6 mb-16">
          <div className="container mx-auto max-w-5xl flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm font-medium mb-6 text-apple-blue shadow-sm">
                <RefreshCw className="w-4 h-4" />
                Trade-In Program
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-apple-darkGray">
                Turn the device you have into the one you want.
              </h1>
              <p className="text-xl text-gray-600 font-light mb-8">
                Trade in your eligible smartphone for instant store credit. It's
                good for you and the planet.
              </p>
            </div>
            <div className="flex-1 w-full max-w-md">
              <img
                src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&q=80&w=800"
                alt="Phones"
                className="rounded-3xl shadow-2xl" />
              
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 max-w-6xl mx-auto">
            {/* How it works */}
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-apple-darkGray mb-8">
                How it works
              </h2>

              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-apple-blue flex items-center justify-center shrink-0 font-bold text-xl">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      Get an estimate
                    </h3>
                    <p className="text-gray-600">
                      Tell us about your device using the form or visit our
                      store. We'll give you an estimated trade-in value.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-apple-blue flex items-center justify-center shrink-0 font-bold text-xl">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Bring it in</h3>
                    <p className="text-gray-600">
                      Bring your device to Shan Mobiles. Our experts will
                      inspect it to verify its condition.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-blue-50 text-apple-blue flex items-center justify-center shrink-0 font-bold text-xl">
                    3
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">
                      Get instant credit
                    </h3>
                    <p className="text-gray-600">
                      Accept the offer and get instant store credit to use
                      towards your new purchase.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-12 grid grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-2xl">
                  <ShieldCheck className="w-8 h-8 text-apple-blue mb-3" />
                  <h4 className="font-semibold mb-1">Data Secure</h4>
                  <p className="text-sm text-gray-500">
                    We help you securely wipe all your data.
                  </p>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl">
                  <DollarSign className="w-8 h-8 text-apple-blue mb-3" />
                  <h4 className="font-semibold mb-1">Best Value</h4>
                  <p className="text-sm text-gray-500">
                    Competitive rates based on current market value.
                  </p>
                </div>
              </div>
            </div>

            {/* Estimate Form */}
            <div className="flex-1">
              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-apple-blue to-blue-400"></div>

                <h2 className="text-2xl font-bold text-apple-darkGray mb-2">
                  Get a quick estimate
                </h2>
                <p className="text-gray-500 mb-8">
                  Fill out this form to get an estimated value via WhatsApp.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Device Model
                    </label>
                    <input
                      type="text"
                      required
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      placeholder="e.g. iPhone 13 Pro"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-apple-blue focus:border-transparent outline-none transition-all" />
                    
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Storage Capacity
                    </label>
                    <select
                      required
                      value={storage}
                      onChange={(e) => setStorage(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-apple-blue focus:border-transparent outline-none transition-all bg-white">
                      
                      <option value="">Select storage</option>
                      <option value="64GB">64GB</option>
                      <option value="128GB">128GB</option>
                      <option value="256GB">256GB</option>
                      <option value="512GB">512GB</option>
                      <option value="1TB">1TB</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Condition
                    </label>
                    <select
                      required
                      value={condition}
                      onChange={(e) => setCondition(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-apple-blue focus:border-transparent outline-none transition-all bg-white">
                      
                      <option value="">Select condition</option>
                      <option value="Flawless">
                        Flawless (Looks brand new, no scratches)
                      </option>
                      <option value="Good">
                        Good (Minor scratches, fully functional)
                      </option>
                      <option value="Fair">
                        Fair (Heavy scratches, dents, fully functional)
                      </option>
                      <option value="Broken">
                        Broken (Cracked screen, functional issues)
                      </option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-apple-darkGray text-white py-4 rounded-xl font-semibold hover:bg-black transition-colors flex items-center justify-center gap-2 mt-4">
                    
                    Get Estimate on WhatsApp <ArrowRight className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>);

}