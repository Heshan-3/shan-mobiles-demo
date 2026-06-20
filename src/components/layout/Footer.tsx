import React from 'react';
import { Link } from 'react-router-dom';
import {
  Facebook,
  Instagram,
  Twitter,
  MapPin,
  Phone,
  Mail,
  Clock } from
'lucide-react';
export function Footer() {
  return (
    <footer className="bg-apple-darkGray text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link
              to="/"
              className="text-2xl font-bold tracking-tight mb-6 block">
              
              Shan<span className="text-apple-blue">Mobiles</span>
            </Link>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              Premium mobile store in Anuradhapura offering the latest authentic
              smartphones, accessories, and expert repair services.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-apple-blue transition-colors">
                
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-apple-blue transition-colors">
                
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-apple-blue transition-colors">
                
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link
                  to="/products"
                  className="hover:text-white transition-colors">
                  
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  to="/trade-in"
                  className="hover:text-white transition-colors">
                  
                  Trade In
                </Link>
              </li>
              <li>
                <Link
                  to="/repairs"
                  className="hover:text-white transition-colors">
                  
                  Repair Services
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-white transition-colors">
                  
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-white transition-colors">
                  
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Categories</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <Link
                  to="/products?brand=Apple"
                  className="hover:text-white transition-colors">
                  
                  iPhones
                </Link>
              </li>
              <li>
                <Link
                  to="/products?brand=Samsung"
                  className="hover:text-white transition-colors">
                  
                  Samsung Galaxy
                </Link>
              </li>
              <li>
                <Link
                  to="/products?brand=Google"
                  className="hover:text-white transition-colors">
                  
                  Google Pixel
                </Link>
              </li>
              <li>
                <Link
                  to="/products?category=Accessories"
                  className="hover:text-white transition-colors">
                  
                  Accessories
                </Link>
              </li>
              <li>
                <Link
                  to="/products?condition=Used"
                  className="hover:text-white transition-colors">
                  
                  Pre-owned Devices
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-apple-blue shrink-0 mt-0.5" />
                <span>
                  123 Main Street, Anuradhapura,
                  <br />
                  Sri Lanka
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-apple-blue shrink-0" />
                <span>+94 77 123 4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-apple-blue shrink-0" />
                <span>info@shanmobiles.lk</span>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-apple-blue shrink-0 mt-0.5" />
                <span>Mon - Sun: 9:00 AM - 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} Shan Mobiles. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="#" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="#" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>);

}