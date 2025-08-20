import React from 'react';
import { ExternalLink, Calendar, Building2 } from 'lucide-react';
import { links, opportunities, getAdminConfig } from '../utils/storage';
import { getIconComponent } from '../utils/icons';

const BioPage: React.FC = () => {
  const socialLinks = links;
  const newopportunities = opportunities;
  const config = getAdminConfig();

  const handleLinkClick = (url: string) => {
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 p-4">
      <div className="max-w-md mx-auto">
        {/* Profile Section */}
        <div className="text-center mb-8 pt-8">
          <div className="w-24 h-24 bg-white rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
            <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
              {config.profileName.charAt(0).toUpperCase()}
            </div>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">{config.profileName}</h1>
          <p className="text-white/80 text-sm leading-relaxed px-4">{config.profileBio}</p>
        </div>

        {/* Social Links */}
        <div className="space-y-3 mb-8">
          {socialLinks.map((link) => {
            const IconComponent = getIconComponent(link.icon);
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.url)}
                className="w-full bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-white hover:bg-white/20 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg flex items-center justify-between group"
              >
                <div className="flex items-center space-x-3">
                  <IconComponent className="w-6 h-6" />
                  <span className="font-medium">{link.platform}</span>
                </div>
                <ExternalLink className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity" />
              </button>
            );
          })}
        </div>

        {/* Opportunities Section */}
        {newopportunities.length > 0 && (
          <div className="mb-8">
            <div className="text-center mb-6 bg-white rounded-2xl p-6 shadow-lg">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">🚀 Career Opportunities</h2>
              <p className="text-gray-600 text-sm font-medium">Latest job openings curated for you</p>
            </div>
            <div className="space-y-4">
              {newopportunities.map((opportunity) => (
                <div
                  key={opportunity.id}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-xl flex items-center justify-center">
                        <Building2 className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-xl text-gray-800">{opportunity.company}</h3>
                        <p className="text-blue-600 text-sm font-medium">Now Hiring</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1 text-xs bg-red-500 text-white px-3 py-1 rounded-full font-medium">
                      <Calendar className="w-3 h-3" />
                      <span>Due: {new Date(opportunity.deadline).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-bold text-gray-800 mb-2 text-lg">{opportunity.position}</h4>
                    {opportunity.description && (
                      <p className="text-gray-600 text-sm leading-relaxed mb-3">
                        {opportunity.description}
                      </p>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-3 border border-purple-200">
                      <div className="flex items-center space-x-2 mb-1">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <p className="text-xs text-purple-700 font-medium">Experience Required</p>
                      </div>
                      <p className="text-sm font-bold text-purple-800">{opportunity.experience}</p>
                    </div>
                    <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl p-3 border border-green-200">
                      <div className="flex items-center space-x-2 mb-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <p className="text-xs text-green-700 font-medium">Salary Package</p>
                      </div>
                      <p className="text-sm font-bold text-green-800">{opportunity.package}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center pb-8">
          <p className="text-white/60 text-xs">
            © 2024 {config.profileName}. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default BioPage;