import React, { useState } from 'react';
import {
  Home,
  Building,
  TrendingUp,
  Calculator,
  FileText,
  Shield,
  Handshake,
  Search,
  ChevronRight,
  X,
  Briefcase,
  BarChart2,
  Users,
  Coffee,
  Layers,
  DollarSign,
  UserCheck,
  BookOpen,
} from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  longDescription?: string; // Optional longer detail
}

interface ServiceCategory {
  id: string;
  title: string;
  services: Service[];
}

const serviceCategories: ServiceCategory[] = [
  {
    id: 'real-estate-consultancy',
    title: 'Real Estate Consultancy',
    services: [
      {
        id: 'off-plan-market-trends',
        title: 'Consulting on Off-Plan Market Trends',
        description:
          'Analyzing and sharing data on new projects, handover schedules, and developer reliability.',
        icon: 'TrendingUp',
      },
      {
        id: 'market-research-analysis',
        title: 'Real Estate Market Research and Analysis',
        description:
          'Conducting studies on market performance, property trends, and growth forecasts.',
        icon: 'BarChart2',
      },
      {
        id: 'property-price-evaluation',
        title: 'Property Price Evaluation',
        description:
          'Providing pricing opinions based on market data to help you make informed decisions.',
        icon: 'Calculator',
      },
      {
        id: 'investment-feasibility-advice',
        title: 'Real Estate Investment Feasibility Advice',
        description:
          'Analyzing investment potential, capital appreciation, and ROI for properties.',
        icon: 'DollarSign',
      },
      {
        id: 'area-location-advisory',
        title: 'Area and Location Advisory',
        description:
          'Recommending suitable areas for residential, commercial, or industrial use.',
        icon: 'MapPin',
      },
      {
        id: 'property-type-consultation',
        title: 'Property Type Consultation',
        description:
          'Advising on choosing between apartments, villas, plots, and warehouses.',
        icon: 'Building',
      },
      {
        id: 'regulatory-guidance',
        title: 'Regulatory Guidance and Zoning Information',
        description:
          'Providing info on ownership rules, freehold vs leasehold zones, and local regulations.',
        icon: 'FileText',
      },
      {
        id: 'comparative-market-analysis',
        title: 'Comparative Market Analysis Reports',
        description:
          'Preparing reports comparing properties based on location, features, and price.',
        icon: 'BarChart2',
      },
      {
        id: 'property-usage-consultation',
        title: 'Property Usage Consultation',
        description:
          'Helping clients decide on best-use options for a property.',
        icon: 'Home',
      },
      {
        id: 'trends-forecasting',
        title: 'Consultancy on Real Estate Trends and Forecasting',
        description:
          'Advising clients based on future developments, mega projects, and infrastructure plans.',
        icon: 'TrendingUp',
      },
      {
        id: 'rental-market-advisory',
        title: 'Rental Market Advisory',
        description:
          'Providing consultancy on rental values, tenant demand, and lease expectations.',
        icon: 'Handshake',
      },
      {
        id: 'portfolio-review',
        title: 'Portfolio Review for Property Owners',
        description:
          'Evaluating and advising on clients’ property holdings.',
        icon: 'Briefcase',
      },
      {
        id: 'government-policies-info',
        title: 'Information on Government Real Estate Policies',
        description:
          'Keeping clients informed about changes in regulations or market rules.',
        icon: 'FileText',
      },
      {
        id: 'client-education',
        title: 'Client Education on Real Estate Concepts',
        description:
          'Helping clients understand ownership, service charges, ROI, and title deeds.',
        icon: 'Users',
      },
    ],
  },
  {
    id: 'interior-design-consultancy',
    title: 'Interior Design Consultancy',
    services: [
      {
        id: 'concept-creation',
        title: 'Interior Design Concept Creation & Development',
        description:
          'Developing unique interior design concepts tailored to your space and style.',
        icon: 'Layers',
      },
      {
        id: 'residential-design',
        title: 'Residential Space Planning & Design',
        description:
          'Consultancy for homes, apartments, villas including layout and aesthetics.',
        icon: 'Home',
      },
      {
        id: 'commercial-design',
        title: 'Commercial Space Planning & Design',
        description:
          'Expert design consultancy for offices, retail shops, malls, and more.',
        icon: 'Building',
      },
      {
        id: 'healthcare-design',
        title: 'Healthcare Space Planning',
        description:
          'Specialized interior design consultancy for hospitals and clinics.',
        icon: 'UserCheck',
      },
      {
        id: 'educational-design',
        title: 'Educational Space Design',
        description:
          'Design consultancy for schools, universities, and training centers.',
        icon: 'BookOpen',
      },
      {
        id: 'event-stand-design',
        title: 'Exhibition & Event Stand Design',
        description:
          'Creative design services for exhibitions and event stands.',
        icon: 'Coffee',
      },
      {
        id: 'paint-wall-finish',
        title: 'Paint and Wall Finish Selection',
        description:
          'Guidance on paint types, wall textures, panels, and claddings.',
        icon: 'FileText',
      },
      {
        id: 'lighting-fixture',
        title: 'Lighting, Fixture & Fitting Consultancy',
        description:
          'Advice on lighting design and fixture placement for optimal ambiance.',
        icon: 'Lightbulb', // You can import Lightbulb icon if needed
      },
      {
        id: 'furniture-guidance',
        title: 'Furniture and Furnishing Layout Planning',
        description:
          'Expert layout and furnishing recommendations for comfort and style.',
        icon: 'Layers',
      },
      {
        id: '3d-visualization',
        title: '3D Visualization and Interior Rendering',
        description:
          'Providing realistic 3D models and renders for your design projects.',
        icon: 'TrendingUp',
      },
      {
        id: 'sustainable-solutions',
        title: 'Sustainable & Eco-friendly Interior Solutions',
        description:
          'Advising on environmentally responsible design choices.',
        icon: 'Leaf', // Import Leaf icon if needed
      },
      {
        id: 'wall-treatment',
        title: 'Wall Treatment Advisory',
        description:
          'Guidance on panels, textures, and claddings to enhance interiors.',
        icon: 'FileText',
      },
      {
        id: 'ceiling-design',
        title: 'Ceiling Design Concepts',
        description:
          'Ideas for false ceilings, coffered designs, and modern ceiling solutions.',
        icon: 'Layers',
      },
      {
        id: 'flooring-materials',
        title: 'Flooring Design and Material Suggestions',
        description:
          'Expert advice on tiles, parquet, carpet, and other flooring options.',
        icon: 'Layers',
      },
      {
        id: 'window-treatment',
        title: 'Window Treatment Consultancy',
        description:
          'Recommendations for curtains, blinds, and shades for your space.',
        icon: 'Home',
      },
      {
        id: 'kitchen-design',
        title: 'Kitchen Layout and Aesthetic Planning',
        description:
          'Consultancy for functional and stylish kitchen spaces.',
        icon: 'Building',
      },
      {
        id: 'bathroom-design',
        title: 'Bathroom Design Concept Advisory',
        description:
          'Design ideas and plans for modern bathrooms.',
        icon: 'Home',
      },
      {
        id: 'renovation-consultancy',
        title: 'Design Consultancy for Renovations & Remodeling',
        description:
          'Professional guidance on redesigning existing spaces.',
        icon: 'Layers',
      },
      {
        id: 'boq-preparation',
        title: 'Preparation of Bill of Quantities (BOQ)',
        description:
          'Detailed list of quantities for design elements and materials.',
        icon: 'FileText',
      },
    ],
  },
  {
    id: 'project-management-services',
    title: 'Project Management Services',
    services: [
      {
        id: 'project-planning',
        title: 'Project Planning Services',
        description: 'Comprehensive planning to set your project up for success.',
        icon: 'Briefcase',
      },
      {
        id: 'project-coordination',
        title: 'Project Organizing and Coordination',
        description:
          'Managing resources and schedules to keep your project on track.',
        icon: 'Users',
      },
      {
        id: 'resource-management',
        title: 'Project Resource Management',
        description: 'Efficient allocation and use of project resources.',
        icon: 'Layers',
      },
      {
        id: 'budget-management',
        title: 'Project Budget Management',
        description: 'Keeping your project financially healthy and transparent.',
        icon: 'DollarSign',
      },
      {
        id: 'timeline-management',
        title: 'Project Scheduling and Timeline Management',
        description: 'Ensuring timely delivery through expert scheduling.',
        icon: 'Calendar',
      },
      {
        id: 'monitoring-control',
        title: 'Project Monitoring and Control',
        description: 'Ongoing tracking and adjustment for project success.',
        icon: 'TrendingUp',
      },
      {
        id: 'team-leadership',
        title: 'Project Motivation and Team Leadership',
        description: 'Inspiring teams to perform at their best.',
        icon: 'Users',
      },
      {
        id: 'stakeholder-management',
        title: 'Stakeholder Relationship Management',
        description: 'Building and maintaining key stakeholder relationships.',
        icon: 'Handshake',
      },
      {
        id: 'general-consultancy',
        title: 'General Project Management Consultancy',
        description: 'Expert advice for all project management needs.',
        icon: 'Briefcase',
      },
      {
        id: 'organizational-support',
        title: 'Organizational Objectives Achievement Support',
        description: 'Helping organizations meet their strategic goals.',
        icon: 'BarChart2',
      },
    ],
  },
  {
    id: 'marketing-management',
    title: 'Marketing Management',
    services: [
      {
        id: 'marketing-consultancy',
        title: 'Marketing Consultancy',
        description: 'Strategic advice to grow your business.',
        icon: 'BarChart2',
      },
      {
        id: 'promotion-strategies',
        title: 'Product and Service Promotion Strategies',
        description: 'Creating effective promotional plans.',
        icon: 'TrendingUp',
      },
      {
        id: 'customer-attraction',
        title: 'Customer Attraction and Retention Plans',
        description: 'Building loyalty and engagement.',
        icon: 'Users',
      },
      {
        id: 'marketing-plans',
        title: 'Marketing Plans and Campaigns',
        description: 'Developing comprehensive marketing efforts.',
        icon: 'Briefcase',
      },
      {
        id: 'pricing-strategies',
        title: 'Product Pricing Strategies',
        description: 'Optimizing prices for market success.',
        icon: 'DollarSign',
      },
      {
        id: 'sales-channels',
        title: 'Sales Channels and Outlet Planning',
        description: 'Guidance on distribution and sales strategies.',
        icon: 'Building',
      },
      {
        id: 'brand-strategy',
        title: 'Market Positioning and Brand Strategy',
        description: 'Defining your brand in the marketplace.',
        icon: 'Layers',
      },
      {
        id: 'market-research',
        title: 'Customer Behavior and Market Research',
        description: 'Data-driven insights for better decisions.',
        icon: 'BarChart2',
      },
      {
        id: 'performance-evaluation',
        title: 'Marketing Performance and ROI Evaluation',
        description: 'Measuring success of marketing efforts.',
        icon: 'TrendingUp',
      },
      {
        id: 'market-segmentation',
        title: 'Segmentation and Target Market Identification',
        description: 'Focusing your efforts on the right audience.',
        icon: 'Users',
      },
    ],
  },
  {
    id: 'social-media-marketing',
    title: 'Digital Marketing',
    services: [
      {
        id: 'social-media-strategy',
        title: 'Social Media Strategy Development',
        description:
          'Planning for customer engagement and brand building.',
        icon: 'TrendingUp',
      },
      {
        id: 'content-planning',
        title: 'Content Planning and Scheduling',
        description:
          'Organizing posts to maximize reach and engagement.',
        icon: 'Calendar',
      },
      {
        id: 'audience-research',
        title: 'Target Audience Research and Segmentation',
        description: 'Understanding your social media customers.',
        icon: 'Users',
      },
      {
        id: 'ads-campaign',
        title: 'Social Media Advertising Campaigns',
        description: 'Managing paid ads on Facebook, Instagram, etc.',
        icon: 'DollarSign',
      },
      {
        id: 'campaign-monitoring',
        title: 'Campaign Performance Monitoring and Analytics',
        description: 'Tracking ads and engagement metrics.',
        icon: 'BarChart2',
      },
      {
        id: 'community-engagement',
        title: 'Follower Engagement and Community Building',
        description:
          'Creating loyal and interactive social media communities.',
        icon: 'Users',
      },
      {
        id: 'promotions',
        title: 'Promotions, Giveaways & Influencer Collaborations',
        description: 'Boosting visibility and audience growth.',
        icon: 'Handshake',
      },
      {
        id: 'brand-positioning',
        title: 'Social Media Brand Positioning and Messaging',
        description:
          'Defining your voice and presence across platforms.',
        icon: 'Layers',
      },
      {
        id: 'behavior-trends',
        title: 'Customer Behavior Trends Analysis',
        description:
          'Using insights to optimize social media strategy.',
        icon: 'BarChart2',
      },
      {
        id: 'analytics-reports',
        title: 'Social Media Analytics Reporting',
        description: 'Providing performance reports to clients.',
        icon: 'FileText',
      },
      {
        id: 'interactive-content',
        title: 'Interactive Content and Engagement',
        description:
          'Polls, stories, reels and more to boost interaction.',
        icon: 'Coffee',
      },
    ],
  },
  {
    id: 'corporate-services',
    title: 'Corporate Services',
    services: [
      {
        id: 'company-registration',
        title: 'Company Registration Assistance',
        description:
          'Helping with business registration and establishment processes.',
        icon: 'Briefcase',
      },
      {
        id: 'business-establishment',
        title: 'Business Establishment Support',
        description:
          'Assistance in forming partnerships and business setup.',
        icon: 'Handshake',
      },
      {
        id: 'partnership-assistance',
        title: 'Partnership Formation with Foreign Companies',
        description:
          'Connecting local and foreign companies for partnerships.',
        icon: 'Users',
      },
      {
        id: 'secretarial-services',
        title: 'Provision of Secretarial Services',
        description:
          'Professional secretarial and administrative support.',
        icon: 'FileText',
      },
      {
        id: 'admin-services',
        title: 'Provision of Related Administrative Services',
        description: 'Supporting your business administration needs.',
        icon: 'Layers',
      },
    ],
  },
  {
    id: 'human-resources-consultancy',
    title: 'Human Resources Consultancy',
    services: [
      {
        id: 'hr-planning',
        title: 'Human Resources and Manpower Planning',
        description:
          'Strategic HR planning to meet your business needs.',
        icon: 'Users',
      },
      {
        id: 'performance-improvement',
        title: 'Raising Employee Performance Levels',
        description:
          'Identifying and solving employee performance issues.',
        icon: 'TrendingUp',
      },
      {
        id: 'problem-diagnosis',
        title: 'Diagnosing Functional Employee Problems',
        description:
          'Technical, psychological, and behavioral issue resolution.',
        icon: 'FileText',
      },
      {
        id: 'training-programs',
        title: 'Training Program Design and Implementation',
        description:
          'Custom training courses to enhance employee skills.',
        icon: 'UserCheck',
      },
      {
        id: 'analytical-reporting',
        title: 'Analytical Reports and Professional Advice',
        description:
          'Data-driven guidance and reporting for HR improvements.',
        icon: 'BarChart2',
      },
      {
        id: 'employee-support',
        title: 'Helping Employees Overcome Challenges',
        description:
          'Support services to improve workforce wellbeing.',
        icon: 'Users',
      },
    ],
  },
  {
    id: 'tourism-recreation-consultancy',
    title: 'Tourism Consultancy',
    services: [
      {
        id: 'tourism-consulting',
        title: 'Consulting on Tourism and Recreation',
        description:
          'Specialized studies and strategies for tourism projects.',
        icon: 'Coffee',
      },
      {
        id: 'tourism-strategy',
        title: 'Developing Tourism Strategies',
        description:
          'Planning and development of tourism initiatives.',
        icon: 'BarChart2',
      },
      {
        id: 'feasibility-studies',
        title: 'Feasibility and Technical Studies for Tourism Projects',
        description:
          'Comprehensive analysis for successful tourism investments.',
        icon: 'Calculator',
      },
      {
        id: 'new-opportunities',
        title: 'Identifying New Tourist Facilities and Services',
        description:
          'Spotting growth opportunities in the tourism sector.',
        icon: 'TrendingUp',
      },
    ],
  },
  {
    id: 'accounting-bookkeeping-tax',
    title: 'Accounting Consultancy',
    services: [
      {
        id: 'transaction-recording',
        title: 'Recording of Commercial Transactions',
        description: 'Accurate and timely bookkeeping services.',
        icon: 'FileText',
      },
      {
        id: 'financial-account-prep',
        title: 'Preparation and Auditing of Financial Accounts',
        description:
          'Ensuring accuracy and compliance in financial reporting.',
        icon: 'Calculator',
      },
      {
        id: 'tax-returns',
        title: 'Preparation of Personal and Business Tax Returns',
        description: 'Efficient and compliant tax filing services.',
        icon: 'FileText',
      },
      {
        id: 'finance-advisory',
        title: 'Financial and Tax Advisory Services',
        description: 'Expert advice to optimize your financial position.',
        icon: 'DollarSign',
      },
      {
        id: 'client-representation',
        title: 'Representation to Tax Authorities',
        description: 'Professional client representation for tax matters.',
        icon: 'UserCheck',
      },
    ],
  },
  {
    id: 'financial-services-auxiliary',
    title: 'Financial Services',
    services: [
      {
        id: 'investment-advisory',
        title: 'Investment Advisory Services',
        description:
          'Guidance on investments and financial analysis.',
        icon: 'TrendingUp',
      },
      {
        id: 'mortgage-brokerage',
        title: 'Mortgage Brokerage Activities',
        description: 'Helping secure the best mortgage deals.',
        icon: 'Calculator',
      },
      {
        id: 'trustee-services',
        title: 'Trustee and Fiduciary Services',
        description:
          'Professional trustee services on a fee or contract basis.',
        icon: 'Handshake',
      },
      {
        id: 'credit-card-services',
        title: 'Credit Card Transaction Handling',
        description: 'Secure and efficient processing of credit card transactions.',
        icon: 'CreditCard', // Import CreditCard icon if available
      },
    ],
  },
];



const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Home,
  Building,
  TrendingUp,
  Calculator,
  FileText,
  Shield,
  Handshake,
  Search,
  ChevronRight,
  X,
  Briefcase,
  BarChart2,
  Users,
  Coffee,
  Layers,
  DollarSign,
  UserCheck,
  BookOpen,
};

export const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>(serviceCategories[0].id);

  const getIcon = (iconName: string) => {
    return iconMap[iconName] || Search;
  };

  const selectedCategory = serviceCategories.find((cat) => cat.id === activeCategory);

  return (
    <section className="py-6 bg-gray-50"> {/* ↓ smaller padding */}
      <div className=" mx-auto px-4"> {/* max-w-7xl */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Our Professional Services</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive consulting solutions tailored for your business and property needs.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {serviceCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 ease-in-out
        ${activeCategory === category.id
                  ? 'bg-gradient-to-r from-[#005F99] to-[#0377B1] text-white shadow-lg transform scale-105'
                  : 'bg-[#A3D8F4] text-gray-700 hover:bg-gradient-to-r hover:from-[#005F99] hover:to-[#0377B1] hover:text-white hover:shadow-lg hover:transform hover:scale-105'
                }`}
              aria-pressed={activeCategory === category.id}
              style={{ minWidth: '120px' }} // Fallback to ensure button size
            >
              {category.title}
            </button>
          ))}
        </div>

        {/* Services List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {selectedCategory?.services.map((service) => (
            <div
              key={service.id}
              onClick={() => setSelectedService(service)}
              className="bg-white p-3 rounded-md shadow-sm hover:shadow-md transition cursor-pointer flex items-center gap-2"
            >
              <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
                {React.createElement(getIcon(service.icon), { className: 'w-5 h-5 text-blue-600' })}
              </div>
              <h3 className="text-sm font-semibold text-gray-900 truncate">{service.title}</h3>
            </div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center p-6 z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-title"
          aria-describedby="service-description"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-md w-full p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700"
              aria-label="Close service details"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center mb-4 space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded flex items-center justify-center">
                {React.createElement(getIcon(selectedService.icon), { className: 'w-6 h-6 text-blue-600' })}
              </div>
              <h3 id="service-title" className="text-xl font-bold text-gray-900">
                {selectedService.title}
              </h3>
            </div>

            <p id="service-description" className="text-gray-700 text-sm leading-relaxed">
              {selectedService.longDescription || selectedService.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
