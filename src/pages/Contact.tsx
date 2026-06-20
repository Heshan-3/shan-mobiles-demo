import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageCircle,
  ChevronDown } from
'lucide-react';
import { faqs } from '../data/mockData';
import { cn } from '../utils/cn';
import { useScreenInit } from '../useScreenInit';
export function Contact() {
  useScreenInit();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formStatus, setFormStatus] = useState<
    'idle' | 'submitting' | 'success'>(
    'idle');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };
  return (
    <>
      <Helmet>
        <title>Contact Us | Shan Mobiles</title>
        <meta
          name="description"
          content="Get in touch with Shan Mobiles in Anuradhapura. Find our location, contact details, and frequently asked questions." />
        
      </Helmet>

      <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-apple-darkGray mb-6">
              Get in touch
            </h1>
            <p className="text-xl text-gray-600">
              Have a question about a product, repair, or trade-in? We're here
              to help.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto mb-24">
            {/* Contact Info */}
            <div className="w-full lg:w-1/3 space-y-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold mb-6">Contact Information</h3>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0 text-apple-blue">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Store Address</h4>
                      <p className="text-gray-600 text-sm">
                        123 Main Street,
                        <br />
                        Anuradhapura,
                        <br />
                        Sri Lanka
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0 text-apple-blue">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Phone</h4>
                      <p className="text-gray-600 text-sm">
                        +94 77 123 4567
                        <br />
                        +94 25 123 4567
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0 text-apple-blue">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Email</h4>
                      <p className="text-gray-600 text-sm">
                        info@shanmobiles.lk
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0 text-apple-blue">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Business Hours</h4>
                      <p className="text-gray-600 text-sm">
                        Monday - Sunday
                        <br />
                        9:00 AM - 8:00 PM
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-100">
                  <a
                    href="https://wa.me/94771234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#25D366] text-white py-3 rounded-xl font-semibold hover:bg-[#20bd5a] transition-colors flex items-center justify-center gap-2">
                    
                    <MessageCircle className="w-5 h-5" /> Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="w-full lg:w-2/3">
              <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100">
                <h3 className="text-2xl font-bold mb-6">Send us a message</h3>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-apple-blue focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" />
                      
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-apple-blue focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" />
                      
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-apple-blue focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" />
                      
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-apple-blue focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" />
                      
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-apple-blue focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white resize-none">
                    </textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={formStatus !== 'idle'}
                    className="bg-apple-darkGray text-white px-8 py-4 rounded-xl font-semibold hover:bg-black transition-colors flex items-center justify-center gap-2 disabled:opacity-70 w-full md:w-auto">
                    
                    {formStatus === 'submitting' ?
                    'Sending...' :
                    formStatus === 'success' ?
                    'Message Sent!' :

                    <>
                        Send Message <Send className="w-4 h-4" />
                      </>
                    }
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="max-w-6xl mx-auto mb-24 rounded-3xl overflow-hidden h-96 bg-gray-200 relative border border-gray-100 shadow-sm">
            <div className="absolute inset-0 flex items-center justify-center flex-col text-gray-500">
              <MapPin className="w-12 h-12 mb-4 text-gray-400" />
              <p className="font-medium">Google Maps Integration</p>
              <p className="text-sm">123 Main Street, Anuradhapura</p>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-apple-darkGray mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600">
                Can't find the answer you're looking for? Reach out to our
                support team.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) =>
              <div
                key={index}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300">
                
                  <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none">
                  
                    <span className="font-semibold text-apple-darkGray pr-8">
                      {faq.question}
                    </span>
                    <ChevronDown
                    className={cn(
                      'w-5 h-5 text-gray-400 transition-transform duration-300 shrink-0',
                      openFaq === index && 'rotate-180'
                    )} />
                  
                  </button>
                  <div
                  className={cn(
                    'px-6 overflow-hidden transition-all duration-300 ease-in-out',
                    openFaq === index ?
                    'max-h-40 pb-5 opacity-100' :
                    'max-h-0 opacity-0'
                  )}>
                  
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>);

}