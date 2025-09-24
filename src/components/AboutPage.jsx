import { Link } from 'react-router-dom';
import { Sparkles, ArrowLeft, Users, MessageCircle, Heart, Shield, Zap, Globe } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100">
      {/* Enhanced Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-lg border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent hover:from-blue-700 hover:to-purple-700 transition-all">
              Route Social
            </Link>
          </div>
        </div>
      </nav>
      
      <div className="max-w-6xl mx-auto px-4 py-20">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30 mb-8">
            <Heart className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-gray-700">About Our Platform</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent leading-tight">
            About Route Social
          </h1>
          
          <p className="text-xl md:text-2xl mb-12 text-gray-600 max-w-4xl mx-auto leading-relaxed">
            A modern social media platform designed to foster authentic connections, meaningful conversations, and inspiring content sharing in a beautiful, user-friendly environment.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          <div className="group bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-white/30 hover:bg-white/70 transition-all duration-200 hover:scale-105">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Connect</h3>
            <p className="text-gray-600 leading-relaxed">
              Build meaningful relationships with people who share your interests, values, and passions. Our platform emphasizes quality connections over quantity.
            </p>
          </div>
          
          <div className="group bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-white/30 hover:bg-white/70 transition-all duration-200 hover:scale-105">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Communicate</h3>
            <p className="text-gray-600 leading-relaxed">
              Engage in thoughtful discussions through posts and comments. Share your thoughts, experiences, and perspectives in a respectful environment.
            </p>
          </div>
          
          <div className="group bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-white/30 hover:bg-white/70 transition-all duration-200 hover:scale-105">
            <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Stay Safe</h3>
            <p className="text-gray-600 leading-relaxed">
              Your privacy and security matter to us. We've built Route Social with modern security practices to keep your data and interactions protected.
            </p>
          </div>
          
          <div className="group bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-white/30 hover:bg-white/70 transition-all duration-200 hover:scale-105">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Fast & Modern</h3>
            <p className="text-gray-600 leading-relaxed">
              Built with cutting-edge web technologies including React, our platform delivers a lightning-fast, responsive experience across all devices.
            </p>
          </div>
          
          <div className="group bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-white/30 hover:bg-white/70 transition-all duration-200 hover:scale-105">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Globe className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Global Community</h3>
            <p className="text-gray-600 leading-relaxed">
              Join a diverse, worldwide community of individuals sharing ideas, cultures, and experiences from every corner of the globe.
            </p>
          </div>
          
          <div className="group bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-white/30 hover:bg-white/70 transition-all duration-200 hover:scale-105">
            <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Made with Love</h3>
            <p className="text-gray-600 leading-relaxed">
              Every feature, every interaction, and every design decision is crafted with care to create the best possible social media experience.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-white/50 backdrop-blur-sm p-12 rounded-2xl border border-white/30 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Ready to Join?
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Experience the future of social media. Connect authentically, share meaningfully, and discover endlessly.
            </p>
            <Link 
              to="/" 
              className="group bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 inline-flex items-center space-x-2 hover:scale-105 shadow-xl"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;