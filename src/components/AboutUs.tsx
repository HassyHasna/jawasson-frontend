import { useState } from 'react';
import { Award, Users, Globe, TrendingUp } from 'lucide-react';
import logo from '../assests/logo.jpeg'; // adjust path based on file location

export const AboutUs: React.FC = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <section className="py-12 bg-white"> {/* Reduced padding */}
      <div className=" mx-auto px-4 sm:px-6 lg:px-6">
        
        {/* Title */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">About JAWÃSSON GROUP</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            At JAWÃSSON GROUP, we believe <strong>"Quality Makes Trust & Loyalty."</strong>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Content */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-gray-900">
              A New Name. A Clear Vision.
            </h3>

            {/* Show less / Show more */}
            <p className="text-gray-600 leading-relaxed">
              Founded in the heart of Dubai, JAWÃSSON GROUP is focused on helping residents and investors find the right properties.
            </p>

            {showMore && (
              <p className="text-gray-600 leading-relaxed">
                Our team blends fresh insight with a commitment to trust and transparency. We're here to walk with you from search to signature — the JAWÃSSON way.
              </p>
            )}

            <button
              onClick={() => setShowMore(!showMore)}
              className="text-blue-600 text-sm font-medium hover:underline"
            >
              {showMore ? 'See Less' : 'See More'}
            </button>

            {/* Key Stats */}
            <div className="grid grid-cols-2 gap-5 mt-6">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Award className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-900">New</div>
                  <div className="text-xs text-gray-600">Established 2025</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-900">Client First</div>
                  <div className="text-xs text-gray-600">Personalized Service</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Globe className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-900">6+</div>
                  <div className="text-xs text-gray-600">Languages</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <div className="text-lg font-bold text-gray-900">Dubai</div>
                  <div className="text-xs text-gray-600">Based & Growing</div>
                </div>
              </div>
            </div>
          </div>

          {/* Logo */}
          <div className="relative flex items-center justify-center">
            <img
              src={logo}
              alt="Jawasson Group"
              className="w-52 h-52 object-cover rounded-xl shadow-xl" // reduced size
              loading="lazy"
            />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-blue-50 rounded-xl">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Our Mission</h4>
            <p className="text-gray-600 text-sm">
              To guide clients in finding properties that match their goals, budget, and lifestyle.
            </p>
          </div>

          <div className="p-6 bg-green-50 rounded-xl">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Our Vision</h4>
            <p className="text-gray-600 text-sm">
              To become a respected name in Dubai real estate by building long-term relationships.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
