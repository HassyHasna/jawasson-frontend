import React from 'react';
import { Play, Instagram, Facebook, Youtube, Linkedin } from 'lucide-react';

export const SocialMedia: React.FC = () => {
  const socialVideos = [
    {
      id: 1,
      title: 'Downtown Dubai Property Tour',
      thumbnail: 'https://images.pexels.com/photos/162031/dubai-tower-arab-khalifa-162031.jpeg?auto=compress&cs=tinysrgb&w=400',
      platform: 'youtube',
      views: '15K',
      duration: '3:45'
    },
    {
      id: 2,
      title: 'Marina Walk Luxury Apartments',
      thumbnail: 'https://images.pexels.com/photos/1470502/pexels-photo-1470502.jpeg?auto=compress&cs=tinysrgb&w=400',
      platform: 'instagram',
      views: '8.2K',
      duration: '1:20'
    },
    {
      id: 3,
      title: 'Business Bay Investment Guide',
      thumbnail: 'https://images.pexels.com/photos/1534560/pexels-photo-1534560.jpeg?auto=compress&cs=tinysrgb&w=400',
      platform: 'youtube',
      views: '22K',
      duration: '5:12'
    },
    {
      id: 4,
      title: 'Palm Jumeirah Villa Showcase',
      thumbnail: 'https://images.pexels.com/photos/1591447/pexels-photo-1591447.jpeg?auto=compress&cs=tinysrgb&w=400',
      platform: 'facebook',
      views: '12K',
      duration: '2:30'
    }
  ];

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'youtube': return Youtube;
      case 'instagram': return Instagram;
      case 'facebook': return Facebook;
      default: return Play;
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'youtube': return 'text-red-600';
      case 'instagram': return 'text-pink-600';
      case 'facebook': return 'text-blue-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <section className="py-12 bg-gradient-to-b from-white to-gray-50">
      <div className=" mx-auto px-4 sm:px-6 lg:px-6">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2 tracking-tight">
            Follow Our Journey
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore property insights and virtual tours on our social channels
          </p>
        </div>

        {/* Social Media Links */}
        <div className="flex justify-center space-x-4 mb-8">
          
          <a href="https://www.instagram.com/jawasson_realestate?igsh=OGppam85d2RyZWxn" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-pink-600 hover:text-pink-700 transition-colors">
            <Instagram className="w-5 h-5" />
            <span className="font-medium text-sm">Instagram</span>
          </a>
          <a href="https://www.facebook.com/share/1BkuJV19tM/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 transition-colors">
            <Facebook className="w-5 h-5" />
            <span className="font-medium text-sm">Facebook</span>
          </a>
          <a href="https://www.linkedin.com/company/jawasson/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-blue-700 hover:text-blue-800 transition-colors">
            <Linkedin className="w-5 h-5" />
            <span className="font-medium text-sm">LinkedIn</span>
          </a>
          <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 text-red-600 hover:text-red-700 transition-colors">
            <Youtube className="w-5 h-5" />
            <span className="font-medium text-sm">YouTube</span>
          </a>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {socialVideos.map((video) => {
            const PlatformIcon = getPlatformIcon(video.platform);
            const platformColor = getPlatformColor(video.platform);
            
            return (
              <div key={video.id} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-lg bg-gray-200 aspect-video shadow-md">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                      <Play className="w-5 h-5 text-gray-900 ml-1" />
                    </div>
                  </div>
                  
                  {/* Duration Badge */}
                  <div className="absolute bottom-1 right-1 bg-black bg-opacity-75 text-white text-xs px-1.5 py-0.5 rounded">
                    {video.duration}
                  </div>
                  
                  {/* Platform Badge */}
                  <div className="absolute top-1 left-1 bg-white bg-opacity-90 p-1.5 rounded-full">
                    <PlatformIcon className={`w-4 h-4 ${platformColor}`} />
                  </div>
                </div>
                
                <div className="mt-2">
                  <h3 className="text-base font-semibold text-gray-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {video.title}
                  </h3>
                  <p className="text-xs text-gray-600 mt-1">{video.views} views</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};