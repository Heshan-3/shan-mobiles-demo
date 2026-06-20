import React from 'react';
import { Star } from 'lucide-react';
import { reviews } from '../../data/mockData';
export function CustomerReviews() {
  return (
    <section className="py-24 bg-apple-gray">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-apple-darkGray mb-4">
            What Our Customers Say
          </h2>
          <p className="text-apple-spaceGray text-lg">
            Don't just take our word for it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review) =>
          <div
            key={review.id}
            className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
            
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) =>
              <Star
                key={i}
                className={`w-5 h-5 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />

              )}
              </div>
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="font-semibold text-apple-darkGray">
                  {review.name}
                </span>
                <span className="text-sm text-gray-400">
                  {new Date(review.date).toLocaleDateString('en-US', {
                  month: 'short',
                  year: 'numeric'
                })}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}