import { Link } from 'react-router-dom';
import { Sparkles, LogIn, UserPlus, ArrowRight, Users, MessageCircle, Share2, Heart } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100">
      {/* Enhanced Navigation */}
      <nav className="bg-white/80 backdrop-blur-md shadow-lg border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Route Social
                </h1>
                <p className="text-xs text-gray-500">Connect & Share</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Link 
                to="/login" 
                className="group bg-white/50 hover:bg-white/70 backdrop-blur-sm text-gray-700 px-6 py-2 rounded-xl transition-all duration-200 flex items-center space-x-2 hover:scale-105 border border-white/30"
              >
                <LogIn className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="font-medium">Login</span>
              </Link>
              <Link 
                to="/register" 
                className="group bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-2 rounded-xl transition-all duration-200 flex items-center space-x-2 hover:scale-105 shadow-lg"
              >
                <UserPlus className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="font-medium">Sign Up</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30 mb-8">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <span className="text-sm font-medium text-gray-700">Welcome to the Future of Social Connection</span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent leading-tight">
            Connect, Share,
            <br />Inspire
          </h1>
          
          <p className="text-xl md:text-2xl mb-12 text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Join our vibrant community where authentic connections flourish. Share your story, discover new perspectives, and build meaningful relationships.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              to="/register" 
              className="group bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 flex items-center space-x-2 hover:scale-105 shadow-xl hover:shadow-2xl"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/about" 
              className="group bg-white/50 hover:bg-white/70 backdrop-blur-sm text-gray-700 px-8 py-4 rounded-xl text-lg font-semibold transition-all duration-200 flex items-center space-x-2 hover:scale-105 border border-white/30"
            >
              <span>Learn More</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="group bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-white/30 hover:bg-white/70 transition-all duration-200 hover:scale-105">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Connect</h3>
            <p className="text-gray-600 leading-relaxed">
              Build authentic relationships with people who share your interests and passions.
            </p>
          </div>
          
          <div className="group bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-white/30 hover:bg-white/70 transition-all duration-200 hover:scale-105">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MessageCircle className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Share</h3>
            <p className="text-gray-600 leading-relaxed">
              Express yourself through posts, photos, and meaningful conversations.
            </p>
          </div>
          
          <div className="group bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-white/30 hover:bg-white/70 transition-all duration-200 hover:scale-105">
            <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Heart className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Inspire</h3>
            <p className="text-gray-600 leading-relaxed">
              Discover new ideas, get inspired by others, and inspire others in return.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;