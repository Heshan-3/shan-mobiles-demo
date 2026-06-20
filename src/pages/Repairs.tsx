import React from 'react';
import { Helmet } from 'react-helmet-async';
import {
  Smartphone,
  Battery,
  Camera,
  Usb,
  ScanFace,
  Droplets,
  MessageCircle,
  Wrench } from
'lucide-react';
import { useScreenInit } from '../useScreenInit';
const repairServices = [
{
  id: 'screen',
  title: 'Screen Replacement',
  description:
  'Cracked or unresponsive screen? We use high-quality OEM parts to restore your display to perfect condition.',
  time: '1-2 Hours',
  icon: Smartphone,
  color: 'bg-blue-50 text-blue-600'
},
{
  id: 'battery',
  title: 'Battery Replacement',
  description:
  'Phone dying too fast? Get a fresh battery installed with proper health calibration.',
  time: '30-45 Mins',
  icon: Battery,
  color: 'bg-green-50 text-green-600'
},
{
  id: 'camera',
  title: 'Camera Repair',
  description:
  'Blurry photos or broken lens? We repair both front and rear camera modules.',
  time: '1-2 Hours',
  icon: Camera,
  color: 'bg-purple-50 text-purple-600'
},
{
  id: 'charging',
  title: 'Charging Port',
  description:
  'Device not charging or loose connection? We can clean or replace the charging assembly.',
  time: '1 Hour',
  icon: Usb,
  color: 'bg-orange-50 text-orange-600'
},
{
  id: 'faceid',
  title: 'Face ID / Touch ID',
  description:
  'Biometrics failing? Our micro-soldering experts can often repair these complex sensors.',
  time: '2-4 Hours',
  icon: ScanFace,
  color: 'bg-indigo-50 text-indigo-600'
},
{
  id: 'water',
  title: 'Water Damage',
  description:
  'Dropped in water? Bring it in immediately for ultrasonic cleaning and board-level diagnostics.',
  time: '24-48 Hours',
  icon: Droplets,
  color: 'bg-cyan-50 text-cyan-600'
}];

export function Repairs() {
  useScreenInit();
  return (
    <>
      <Helmet>
        <title>Expert Repair Services | Shan Mobiles</title>
        <meta
          name="description"
          content="Professional smartphone repair services in Anuradhapura. Screen replacement, battery replacement, and more by certified technicians." />
        
      </Helmet>

      <div className="pt-24 pb-20 bg-white min-h-screen">
        {/* Header */}
        <div className="bg-black text-white py-20 px-4 md:px-6 mb-16">
          <div className="container mx-auto max-w-4xl text-center">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <Wrench className="w-10 h-10 text-apple-blue" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
              Expert Repair Services
            </h1>
            <p className="text-xl text-gray-400 font-light max-w-2xl mx-auto">
              Fast, reliable, and professional repairs by certified technicians
              using premium quality parts.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6">
          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-20">
            {repairServices.map((service) =>
            <div
              key={service.id}
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 group">
              
                <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${service.color} group-hover:scale-110 transition-transform`}>
                
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-apple-darkGray mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-6 line-clamp-3">
                  {service.description}
                </p>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-50">
                  <span className="text-sm font-medium text-gray-500 bg-gray-50 px-3 py-1 rounded-full">
                    Est. {service.time}
                  </span>
                  <a
                  href={`https://wa.me/94771234567?text=Hi, I need a quote for a ${service.title} repair.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-apple-blue font-medium hover:underline flex items-center gap-1">
                  
                    Get Quote
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* CTA Section */}
          <div className="bg-gray-50 rounded-3xl p-10 md:p-16 max-w-5xl mx-auto text-center border border-gray-100">
            <h2 className="text-3xl font-bold text-apple-darkGray mb-4">
              Need a repair not listed here?
            </h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              We handle all types of hardware and software issues for Apple,
              Samsung, and Google devices. Contact us for a free diagnostic.
            </p>
            <a
              href="https://wa.me/94771234567"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#20bd5a] transition-colors">
              
              <MessageCircle className="w-5 h-5" />
              Chat with a Technician
            </a>
          </div>
        </div>
      </div>
    </>);

}