import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-0">
            <div className="flex items-center space-x-3">
             <img 
              src="src/assets/ll.png" 
              alt="NutriScale Labs" 
              className="h-32 w-auto mr-3 transform scale-125" 
            />

              <div>
                <h3 className="text-xl font-bold">NutriScale</h3>
                <p className="text-sm text-gray-400">Labs LLC</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Leading supplement manufacturer providing end-to-end solutions for brands looking to scale rapidly in the nutrition industry.
            </p>
            <div className="flex space-x-4">
              <Facebook size={20} className="text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Twitter size={20} className="text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Linkedin size={20} className="text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Instagram size={20} className="text-gray-400 hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Private Label Manufacturing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Custom Formulations</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Packaging & Design</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Fulfillment Services</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Quality Testing</a></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-bold mb-4">Products</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Protein Powders</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pre-Workout</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Vitamins & Minerals</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Capsules & Tablets</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sports Nutrition</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin size={16} className="text-red-500 mt-1 flex-shrink-0" />
                <p className="text-gray-300 text-sm">
                  1234 Manufacturing Blvd<br />
                  Industrial District<br />
                  Los Angeles, CA 90210
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={16} className="text-red-500" />
                <p className="text-gray-300 text-sm">+1 (555) 123-4567</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={16} className="text-red-500" />
                <p className="text-gray-300 text-sm">info@nutriscalelabs.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2025 NutriScale Labs LLC. All rights reserved.
          </div>
          <div className="flex space-x-6 text-gray-400 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}