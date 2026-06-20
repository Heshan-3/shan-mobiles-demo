import React from 'react';
import { ShieldCheck, Wrench, BadgeDollarSign, ThumbsUp } from 'lucide-react';
const features = [
{
  icon: ShieldCheck,
  title: '100% Genuine Products',
  description:
  'We only sell authentic devices with official manufacturer warranties.'
},
{
  icon: Wrench,
  title: 'Expert Repairs',
  description:
  'Certified technicians using high-quality parts for all your repair needs.'
},
{
  icon: BadgeDollarSign,
  title: 'Best Prices in Town',
  description:
  'Competitive pricing and excellent trade-in values for your old devices.'
},
{
  icon: ThumbsUp,
  title: 'Trusted Service',
  description:
  'Years of experience serving the Anuradhapura community with thousands of happy customers.'
}];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-black text-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose Shan Mobiles
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            We are committed to providing the best products and services to our
            customers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, index) =>
          <div key={index} className="text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mb-6 text-apple-blue">
                <feature.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>);

}