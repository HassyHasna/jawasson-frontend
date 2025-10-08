import React, { useEffect, useState } from 'react';
import { Award, MapPin, Calendar, Linkedin } from 'lucide-react';
import ceoImg from '../assests/ceo.jpeg';

export const CEO: React.FC<{ forceVisible?: boolean } > = ({ forceVisible = false }) => {
  const [showMore, setShowMore] = useState(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  // Show only when hash is #ceo, unless forceVisible is true
  useEffect(() => {
    if (forceVisible) {
      setIsVisible(true);
      return;
    }
    const updateVisibilityFromHash = () => {
      setIsVisible(window.location.hash === '#ceo');
    };
    const show = () => setIsVisible(true);
    const hide = () => setIsVisible(false);
    updateVisibilityFromHash();
    window.addEventListener('hashchange', updateVisibilityFromHash);
    window.addEventListener('show-ceo', show as EventListener);
    window.addEventListener('hide-ceo', hide as EventListener);
    return () => {
      window.removeEventListener('hashchange', updateVisibilityFromHash);
      window.removeEventListener('show-ceo', show as EventListener);
      window.removeEventListener('hide-ceo', hide as EventListener);
    };
  }, [forceVisible]);

  // After becoming visible, perform a precise smooth scroll to align under the fixed header
  useEffect(() => {
    if (!isVisible) return;
    const section = document.querySelector('#ceo');
    if (!section) return;
    const headerHeight = 48; // matches fixed header height
    const targetPosition = (section as HTMLElement).getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
  }, [isVisible]);

  const ceoText = `Eng. Ihsaan Jawãsson, the visionary Founder / CEO of JAWÃSSON GROUP, hails from Sri Lanka and brings with him a wealth of experience in Civil Engineering, Quantity Surveying, and Architectural Designing. He previously served as a Consultant Project Engineer for a State University in Sri Lanka, playing a key role in major development projects. In addition, he successfully managed his own private consultancy firm, offering services in building construction, Real-estate and Business Consultancy, while establishing strong ties with international Companies across various regions. Driven by ambition and global insight, Eng. Ihsaan relocated to Dubai-UAE, where he immersed himself in the dynamic real estate sector. Today, he is recognized as a specialist in Off-Plan Market and Secondary Market of Dubai-UAE Real Estate. His expertise extends beyond property, he holds in-depth knowledge of building services, business strategies, and investment opportunities specific to the UAE market. With a clear vision to deliver high-quality, integrated services, Eng. Ihsaan founded JAWASSON GROUP. Under his leadership, the company is dedicated to offering professional solutions across Real-estate, Building Services, Business Consultancy, Digital Marketing, Financial Services, Tourism and Project Management Services to clients in Dubai and beyond.`;

  const previewText = `Eng. Ihsaan Jawãsson, the visionary Founder / CEO of JAWÃSSON GROUP, hails from Sri Lanka with vast experience in Civil Engineering, Quantity Surveying, and Architectural Designing. He previously served as a Consultant Project Engineer and managed his consultancy firm. Today, he is a recognized specialist in Dubai-UAE Real Estate...`;

  if (!isVisible) return null;

  return (
    <section className="py-12 bg-white">
      <div className=" mx-auto px-4 sm:px-6 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          {/* CEO Image */}
          <div className="text-left lg:text-left">
            <div className="relative inline-block mb-4">
              <img
                src={ceoImg}
                alt="Eng. Ihsaan Jawãsson"
                className="w-70 h-48 lg:w-100 lg:h-56 rounded-lg object-cover border-4 border-blue-50 shadow-lg mx-auto lg:mx-0"
                loading="lazy"
              />
              <div className="absolute -bottom-3 -right-3 bg-blue-600 text-white p-2 rounded-full shadow-md">
                <Award className="w-5 h-5" />
              </div>
            </div>

            <h3 className="text-2xl font-bold text-gray-900 text-left">Eng. Ihsaan Jawãsson</h3>
            <p className="text-blue-600 italic font-semibold mt-1 text-left">Founder & CEO</p>

            

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 text-gray-600 mt-3 text-sm">
              <div className="flex items-center space-x-1">
                <MapPin className="w-4 h-4" />
                <span>Dubai, United Arab Emirates</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="w-4 h-4" />
                <span>12+ Years Experience</span>
              </div>
            </div>

            {/* Achievements in one row */}
            <div className="flex justify-center lg:justify-start gap-4 mt-6">
              <div className="text-center p-3 bg-white rounded-md shadow-md flex-1">
                <div className="text-lg font-bold text-blue-600">AED 2B+</div>
                <div className="text-xs text-gray-500">Transactions</div>
              </div>
              <div className="text-center p-3 bg-white rounded-md shadow-md flex-1">
                <div className="text-lg font-bold text-green-600">1000+</div>
                <div className="text-xs text-gray-500">Clients</div>
              </div>
              <div className="text-center p-3 bg-white rounded-md shadow-md flex-1">
                <div className="text-lg font-bold text-purple-600">12+</div>
                <div className="text-xs text-gray-500">Years</div>
              </div>
            </div>
          </div>

          {/* CEO Message */}
          <div className="space-y-4">
            <h4 className="text-2xl font-semibold text-gray-900 text-center">About Our Founder & CEO</h4>
            <p className="text-gray-700 leading-relaxed">
              {showMore ? ceoText : previewText}
            </p>
            <button
              onClick={() => setShowMore(!showMore)}
              className="inline-block text-blue-600 font-medium hover:text-blue-700 transition-colors"
            >
              {showMore ? 'Show Less' : 'See More'}
            </button>

            {/* Connect Buttons */}
            <div className="bg-white p-4 rounded-md shadow-md border border-gray-100 mt-4">
              <h5 className="font-semibold text-gray-900 mb-2 text-sm text-center">Connect with our CEO</h5>
              <div className="flex flex-col sm:flex-row gap-2">
                <a
                  href="tel:+971585858303"
                  className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 text-center"
                >
                  Call Now
                </a>
                <a
                  href="mailto:eng.jawasson@gmail.com"
                  className="border border-gray-300 text-gray-700 px-4 py-2 rounded-md text-sm font-medium hover:bg-gray-50 text-center"
                >
                  Send Email
                </a>
                <a
                  href="https://www.linkedin.com/in/ihsaan-jawasson"
                  target="_blank"
                  className="bg-blue-100 text-blue-700 px-4 py-2 rounded-md text-sm font-medium flex items-center justify-center gap-1 hover:bg-blue-200 transition-colors"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};