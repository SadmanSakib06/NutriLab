import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Top contact bar */}
      <div className="bg-gray-900 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone size={14} />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail size={14} />
              <span>info@nutriscalelabs.com</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span>Serving Supplement Brands Worldwide</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center">
              <img 
                src="src/assets/logo.png" 
                alt="NutriScale Labs" 
                className="h-10 w-auto mr-3 transform scale-150" 
              />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">NutriScale</h1>
                <p className="text-sm text-gray-600">Labs LLC</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <a href="#home" className="text-gray-900 hover:text-red-600 font-medium transition-colors">Home</a>
              <div className="relative group">
                <button className="flex items-center text-gray-900 hover:text-red-600 font-medium transition-colors">
                  Products
                  <ChevronDown size={16} className="ml-1" />
                </button>
              </div>
              <a href="#manufacturing" className="text-gray-900 hover:text-red-600 font-medium transition-colors">Manufacturing</a>
              <a href="#capabilities" className="text-gray-900 hover:text-red-600 font-medium transition-colors">Capabilities</a>
              <a href="#contact" className="text-gray-900 hover:text-red-600 font-medium transition-colors">Contact</a>
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-4">
              <button className="px-4 py-2 text-red-600 border border-red-600 rounded-lg font-medium hover:bg-red-50 transition-colors">
                Get Started
              </button>
              <button className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors">
                Get Quote
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-md text-gray-900"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t">
            <div className="px-4 py-2 space-y-2">
              <a href="#home" className="block px-3 py-2 text-gray-900 hover:bg-red-50 rounded-md">Home</a>
              <a href="#products" className="block px-3 py-2 text-gray-900 hover:bg-red-50 rounded-md">Products</a>
              <a href="#manufacturing" className="block px-3 py-2 text-gray-900 hover:bg-red-50 rounded-md">Manufacturing</a>
              <a href="#capabilities" className="block px-3 py-2 text-gray-900 hover:bg-red-50 rounded-md">Capabilities</a>
              <a href="#contact" className="block px-3 py-2 text-gray-900 hover:bg-red-50 rounded-md">Contact</a>
              <div className="flex flex-col space-y-2 pt-2">
                <button className="px-4 py-2 text-red-600 border border-red-600 rounded-lg font-medium">
                  Get Started
                </button>
                <button className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium">
                  Get Quote
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}