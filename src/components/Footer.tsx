import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
} from 'lucide-react';
import Logo from '../assests/logo.jpeg';

export const Footer: React.FC = () => {
  
  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto px-4 sm:px-6 lg:px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-40 items-start">
          {/* Left: Logo and company text */}
          <div className="flex flex-col pl-6">
            <img src={Logo} alt="JAWÃSSON GROUP Logo" className="w-32 h-32 object-contain mb-3" />
            <h3 className="text-xl font-bold text-blue-200">JAWÃSSON GROUP</h3>
            <p className="text-gray-300 text-sm mt-1">"Quality Makes Trust & Loyalty"</p>
          </div>

          {/* Center: Contact + Social */}
          <div className="flex flex-col items-start text-left">
            <h4 className="text-sm font-semibold mb-2 text-blue-200">Contact Us</h4>
            <div className="space-y-2 text-gray-300 text-sm">
              <div className="flex items-center justify-start space-x-2">
                <MapPin className="w-4 h-4 text-blue-400" />
                <p>Dubai - United Arab Emirates </p>
              </div>
              <div className="flex items-center justify-start space-x-2">
                <Phone className="w-4 h-4 text-blue-400" />
                <p>+971-585 585 101</p>
              </div>
              <div className="flex items-center justify-start space-x-2">
                <Mail className="w-4 h-4 text-blue-400" />
                <p>jawassongroup@gmail.com</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 mt-4">
              <a href="https://www.facebook.com/share/1BkuJV19tM/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com/jawasson_realestate?igsh=OGppam85d2RyZWxn" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-pink-600 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/company/jawasson/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Business hours detailed */}
          <div className="text-left">
            <h5 className="font-semibold text-sm mb-2 text-blue-200">Business Hours</h5>
            <div className="text-xs text-gray-300 space-y-1">
              <p>Monday : 9:00 AM - 8:00 PM</p>
              <p>Tuesday : 9:00 AM - 8:00 PM</p>
              <p>Wednesday : 9:00 AM - 8:00 PM</p>
              <p>Thursday : 9:00 AM - 8:00 PM</p>
              <p>Friday : 9:00 AM - 8:00 PM</p>
              <p>Saturday : 10:00 AM - 6:00 PM</p>
              <p>Sunday : 10:00 AM - 6:00 PM</p>
              <p className="text-green-400">24/7 Emergency Support</p>
            </div>
          </div>
        </div>

        {/* Bottom centered copyright */}
        <div className="border-t border-gray-800 mt-16 pt-2">
          <div className="flex justify-center items-center text-xs text-gray-400">
            <div>© 2024 JAWÃSSON GROUP. All rights reserved.</div>
          </div>
        </div>
      </div>
    </footer>
   );
};