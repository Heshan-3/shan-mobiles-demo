import React, { useState } from 'react';
import { Send } from 'lucide-react';
export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitted'>('idle');
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setStatus('submitted');
      setTimeout(() => {
        setEmail('');
        setStatus('idle');
      }, 3000);
    }
  };
  return (
    <section className="py-24 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-apple-darkGray mb-4">
            Stay Updated
          </h2>
          <p className="text-apple-spaceGray text-lg mb-8">
            Subscribe to our newsletter to get the latest updates on new
            arrivals, special offers, and tech news.
          </p>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-grow px-6 py-4 rounded-full bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-apple-blue focus:border-transparent transition-shadow" />
            
            <button
              type="submit"
              disabled={status === 'submitted'}
              className="px-8 py-4 bg-apple-darkGray text-white rounded-full font-semibold hover:bg-black transition-colors flex items-center justify-center gap-2 disabled:opacity-70">
              
              {status === 'submitted' ?
              'Subscribed!' :

              <>
                  Subscribe <Send className="w-4 h-4" />
                </>
              }
            </button>
          </form>
        </div>
      </div>
    </section>);

}