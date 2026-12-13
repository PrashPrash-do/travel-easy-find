
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold">T</div>
              <h2 className="text-xl font-bold">TravelNest</h2>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Making travel simple and accessible for everyone, with reliable transportation and great destinations.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#top" className="text-gray-300 hover:text-white text-sm">Home</a></li>
              <li><a href="#destinations" className="text-gray-300 hover:text-white text-sm">Destinations</a></li>
              <li><a href="#transport" className="text-gray-300 hover:text-white text-sm">Transport Options</a></li>
              <li><a href="#short-distance" className="text-gray-300 hover:text-white text-sm">Short Distance</a></li>
            </ul>
          </div>
          
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-6 text-sm text-gray-400 flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} TravelNest. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
