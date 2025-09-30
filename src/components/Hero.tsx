import { ArrowRight, Star, Users, Award, Truck } from 'lucide-react';

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-red-600 to-red-700 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-black bg-opacity-10"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Scale Your Brand with the
                <span className="text-yellow-300"> #1 Supplement </span>
                Manufacturer in North America
              </h1>
              <p className="text-xl lg:text-2xl text-red-100">
                From ingredients to marketing, we power products that fuel & 
                transformation across serving & The Land — Launching brands into their products 
                most of them fast paced you grow.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center group">
                GET STARTED TODAY
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-red-600 transition-colors">
                CALL'S FREE NOW
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Users className="text-yellow-300" size={24} />
                </div>
                <div className="text-2xl font-bold">500+</div>
                <div className="text-red-200 text-sm">Brands Launched</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Star className="text-yellow-300" size={24} />
                </div>
                <div className="text-2xl font-bold">15+</div>
                <div className="text-red-200 text-sm">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Award className="text-yellow-300" size={24} />
                </div>
                <div className="text-2xl font-bold">FDA</div>
                <div className="text-red-200 text-sm">Registered</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Truck className="text-yellow-300" size={24} />
                </div>
                <div className="text-2xl font-bold">48h</div>
                <div className="text-red-200 text-sm">Fast Shipping</div>
              </div>
            </div>
          </div>

          {/* Right content - Product showcase */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4 lg:gap-6">
              {/* Product bottles */}
              {/* <div className="space-y-4">
                <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105">
                  <div className="w-20 h-32 bg-gradient-to-b from-amber-400 to-amber-600 rounded-lg mb-4 mx-auto shadow-lg"></div>
                  <h3 className="font-bold text-center">Protein Powder</h3>
                  <p className="text-red-200 text-sm text-center">Premium Quality</p>
                </div>
                <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105">
                  <div className="w-20 h-32 bg-gradient-to-b from-red-500 to-red-700 rounded-lg mb-4 mx-auto shadow-lg"></div>
                  <h3 className="font-bold text-center">Pre-Workout</h3>
                  <p className="text-red-200 text-sm text-center">Energy Boost</p>
                </div>
              </div> */}

              <div className="space-y-4">
                <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105">
                  <img src="src/assets/img11.png" alt="Protein Powder" className="w-64 h-32 object-cover rounded-lg mb-4 mx-auto shadow-lg" />
                  <h3 className="font-bold text-center">Protein Powder</h3>
                  <p className="text-red-200 text-sm text-center">Premium Quality</p>
                </div>
                <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105">
                  <img src="src/assets/img12.png" alt="Pre-Workout" className="w-64 h-32 object-cover rounded-lg mb-4 mx-auto shadow-lg" />
                  <h3 className="font-bold text-center">Pre-Workout</h3>
                  <p className="text-red-200 text-sm text-center">Energy Boost</p>
                </div>
              </div>

              <div className="space-y-4 mt-8">
                <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105">
                  <img src="src/assets/img13.png" alt="Pre-Workout" className="w-64 h-32 object-cover rounded-lg mb-4 mx-auto shadow-lg" />
                  <h3 className="font-bold text-center">Vitamins</h3>
                  <p className="text-red-200 text-sm text-center">Daily Health</p>
                </div>
                <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 hover:bg-opacity-20 transition-all duration-300 transform hover:scale-105">
                  <img src="src/assets/img14.png" alt="Pre-Workout" className="w-64 h-32 object-cover rounded-lg mb-4 mx-auto shadow-lg" />
                  <h3 className="font-bold text-center">Capsules</h3>
                  <p className="text-red-200 text-sm text-center">Custom Formula</p>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
              <Star className="text-red-600" size={24} />
            </div>
            <div className="absolute bottom-4 -left-4 w-12 h-12 bg-white bg-opacity-20 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}