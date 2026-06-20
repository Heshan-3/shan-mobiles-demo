import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Shield, Users, Award, Clock } from 'lucide-react';
import { useScreenInit } from '../useScreenInit';
export function About() {
  useScreenInit();
  return (
    <>
      <Helmet>
        <title>About Us | Shan Mobiles</title>
        <meta
          name="description"
          content="Learn about Shan Mobiles, Anuradhapura's most trusted premium mobile store." />
        
      </Helmet>

      <div className="pt-24 pb-20 bg-white min-h-screen">
        {/* Hero */}
        <div className="container mx-auto px-4 md:px-6 mb-20">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-apple-darkGray mb-6">
              Setting the standard for mobile retail in Anuradhapura.
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Since our inception, Shan Mobiles has been dedicated to providing
              the highest quality authentic smartphones, expert repairs, and
              unparalleled customer service to our community.
            </p>
          </div>
        </div>

        {/* Image Grid */}
        <div className="container mx-auto px-4 md:px-6 mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcO5jXF9884-oSUfL_CRhJBM1z2gxn4Dhxg57gai_SXhSrbfbuzkb4MvBl&s=10"
              alt="Store interior"
              className="w-full h-80 object-cover rounded-3xl" />
            
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=600"
              alt="Customer service"
              className="w-full h-80 object-cover rounded-3xl md:mt-12" />
            
            <img
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600"
              alt="Repair service"
              className="w-full h-80 object-cover rounded-3xl" />
            
          </div>
        </div>

        {/* Stats */}
        <div className="bg-black text-white py-20 mb-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto text-center">
              <div>
                <div className="text-4xl md:text-5xl font-bold text-apple-blue mb-2">
                  5+
                </div>
                <div className="text-gray-400">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-apple-blue mb-2">
                  10k+
                </div>
                <div className="text-gray-400">Happy Customers</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-apple-blue mb-2">
                  15k+
                </div>
                <div className="text-gray-400">Devices Sold</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold text-apple-blue mb-2">
                  5k+
                </div>
                <div className="text-gray-400">Repairs Done</div>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-apple-darkGray mb-4">
              Our Core Values
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              What drives us to be the best every single day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="flex gap-6">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-apple-blue flex items-center justify-center shrink-0">
                <Shield className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">
                  Authenticity Guaranteed
                </h3>
                <p className="text-gray-600">
                  We never compromise on quality. Every device we sell is 100%
                  genuine and comes with official warranties.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-apple-blue flex items-center justify-center shrink-0">
                <Users className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Customer First</h3>
                <p className="text-gray-600">
                  Your satisfaction is our priority. We provide honest advice to
                  help you find the perfect device for your needs.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-apple-blue flex items-center justify-center shrink-0">
                <Award className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Expertise</h3>
                <p className="text-gray-600">
                  Our staff and technicians are highly trained and stay updated
                  with the latest technological advancements.
                </p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 text-apple-blue flex items-center justify-center shrink-0">
                <Clock className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Efficiency</h3>
                <p className="text-gray-600">
                  Whether it's a quick purchase or a complex repair, we value
                  your time and strive for fast turnarounds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>);

}