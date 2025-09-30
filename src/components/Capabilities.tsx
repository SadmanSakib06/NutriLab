import { Rocket, Layers, Users, HeartHandshake, Award, Truck, Shield, Clock } from 'lucide-react';

export default function Capabilities() {
  const capabilities = [
    {
      icon: <Rocket className="text-red-600" size={48} />,
      title: "NO STARTED TODAY",
      subtitle: "NLI & Launching Hundreds",
      description: "Starting fast through developing brands for nothing and doing."
    },
    {
      icon: <Layers className="text-red-600" size={48} />,
      title: "DROPSHIPPING/SOS",
      subtitle: "Inventory/Packaging Capabilities",
      description: "Automatic product fulfillment and FREE SHIP US"
    },
    {
      icon: <Users className="text-red-600" size={48} />,
      title: "ANY FORMULATIONS",
      subtitle: "MANUFACTURING ANYWHERE FAST GET TRUE",
      description: "MANUFACTURING ANYWHERE FAST GET TRUE"
    },
    {
      icon: <HeartHandshake className="text-red-600" size={48} />,
      title: "FRESH RELATIONSHIPS",
      subtitle: "Professional relationships to supplement and development experience first solutions and supplemented and focused solutions."
    }
  ];

  const features = [
    {
      icon: <Award size={32} />,
      title: "FDA Registered Facility",
      description: "All our manufacturing meets the highest FDA standards"
    },
    {
      icon: <Shield size={32} />,
      title: "Quality Assurance",
      description: "Third-party tested for purity and potency"
    },
    {
      icon: <Clock size={32} />,
      title: "Fast Turnaround",
      description: "Quick production times without compromising quality"
    },
    {
      icon: <Truck size={32} />,
      title: "Direct Shipping",
      description: "Efficient fulfillment and distribution services"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our Capabilities
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From concept to shelf, we provide end-to-end supplement manufacturing and fulfillment services 
            to help your brand scale rapidly in today's competitive market.
          </p>
        </div>

        {/* Main capabilities grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {capabilities.map((capability, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 text-center group hover:transform hover:scale-105 transition-transform">
              <div className="flex justify-center mb-6 group-hover:scale-110 transition-transform">
                {capability.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {capability.title}
              </h3>
              {capability.subtitle && (
                <h4 className="text-md font-semibold text-red-600 mb-3">
                  {capability.subtitle}
                </h4>
              )}
              <p className="text-gray-600 text-sm leading-relaxed">
                {capability.description}
              </p>
            </div>
          ))}
        </div>

        {/* Additional features */}
        <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Why Choose NutriScale Labs?
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full text-red-600 mb-4 group-hover:bg-red-600 group-hover:text-white transition-colors">
                  {feature.icon}
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-red-600 to-red-700 rounded-2xl p-8 lg:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Scale Your Supplement Brand?
            </h3>
            <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of successful brands who trust NutriScale Labs for their manufacturing and fulfillment needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors">
                Get Your Free Quote
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-red-600 transition-colors">
                Schedule Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}