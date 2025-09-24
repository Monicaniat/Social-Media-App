import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, RefreshCw, LogOut, ArrowUp, Sparkles } from 'lucide-react';
import { logout } from '../utils/auth';
import { useUserData } from '../hooks/useUserData';
import { usePosts } from '../hooks/usePosts';
import { PostCard, PostSkeleton } from './ui/PostComponents';
import CreatePostForm from './CreatePostForm';

const Dashboard = () => {
  const { userData } = useUserData();
  const { posts, loading, error, refreshPosts } = usePosts();
  const [notification, setNotification] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
    }
  };

  const handlePostCreated = async () => {
    setNotification('Post created successfully! Refreshing feed...');
    // Force immediate refresh to show the new post
    await refreshPosts();
    // Add a small delay then refresh again to ensure the new post appears
    setTimeout(async () => {
      await refreshPosts();
      setNotification('✅ Feed updated! Your post should appear at the top.');
      setTimeout(() => setNotification(''), 3000);
    }, 1500);
  };

  const handlePostUpdated = async () => {
    setNotification('✅ Post updated successfully! Refreshing feed...');
    await refreshPosts();
    setTimeout(() => setNotification(''), 3000);
  };

  const handlePostDeleted = async () => {
    setNotification('✅ Post deleted successfully! Refreshing feed...');
    await refreshPosts();
    setTimeout(() => setNotification(''), 3000);
  };

  // Auto-dismiss notification
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // Back to top button visibility
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setShowBackToTop(scrollTop > 400); // Show button after scrolling 400px
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Header */}
      <header className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 shadow-lg border-b border-purple-200 sticky top-0 z-20 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            {/* Logo/Brand */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">
                  Route Social
                </h1>
                <p className="text-blue-100 text-xs hidden sm:block">
                  Connect & Share
                </p>
              </div>
            </div>

            {/* User Info & Navigation */}
            <div className="flex items-center space-x-2">
              {/* Welcome Message with Avatar */}
              <div className="hidden md:flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mr-2">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center overflow-hidden">
                  {userData?.photo && userData.photo !== 'https://linked-posts.routemisr.com/uploads/undefined' ? (
                    <img 
                      src={userData.photo} 
                      alt={userData.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <span className={userData?.photo && userData.photo !== 'https://linked-posts.routemisr.com/uploads/undefined' ? 'hidden' : 'text-white text-sm font-semibold'}>
                    {userData?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </span>
                </div>
                <span className="text-white font-medium text-sm">
                  {userData?.name || 'User'}
                </span>
              </div>

              {/* Navigation Buttons */}
              <Link 
                to="/profile"
                className="group bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-xl transition-all duration-200 flex items-center space-x-2 hover:scale-105"
              >
                <User className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="hidden sm:inline font-medium">Profile</span>
              </Link>
              
              <button
                onClick={refreshPosts}
                disabled={loading}
                className="group bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-xl transition-all duration-200 flex items-center space-x-2 disabled:opacity-50 hover:scale-105"
              >
                <RefreshCw className={`w-4 h-4 transition-transform ${loading ? 'animate-spin' : 'group-hover:rotate-180'}`} />
                <span className="hidden sm:inline font-medium">
                  {loading ? 'Loading...' : 'Refresh'}
                </span>
              </button>
              
              <button
                onClick={handleLogout}
                className="group bg-red-500/20 hover:bg-red-500/30 backdrop-blur-sm text-white px-4 py-2 rounded-xl transition-all duration-200 flex items-center space-x-2 hover:scale-105"
              >
                <LogOut className="w-4 h-4 group-hover:scale-110 transition-transform" />
                <span className="hidden sm:inline font-medium">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* Posts Header */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-3xl font-bold text-gray-800">Social Feed</h2>
            <span className="text-sm text-gray-500">
              {loading ? 'Loading...' : `${posts.length} posts`}
            </span>
          </div>
          <p className="text-gray-600">
            Share your thoughts and discover what's happening in your community
          </p>
        </div>

        {/* Notification */}
        {notification && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6 flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            {notification}
          </div>
        )}

        {/* Create Post Form */}
        <CreatePostForm onPostCreated={handlePostCreated} />

        {/* Error State */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            <p className="font-semibold">Error loading posts</p>
            <p>{error}</p>
            <button 
              onClick={refreshPosts}
              className="mt-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Posts Content */}
        <div className="space-y-0">
          {loading ? (
            // Loading skeletons
            Array.from({ length: 5 }).map((_, index) => (
              <PostSkeleton key={index} />
            ))
          ) : posts.length > 0 ? (
            // Posts list
            posts.map((post, index) => (
              <PostCard 
                key={post._id || post.id || index} 
                post={post} 
                onPostUpdated={handlePostUpdated}
                onPostDeleted={handlePostDeleted}
              />
            ))
          ) : (
            // Empty state
            <div className="bg-white rounded-lg shadow-md p-8 text-center">
              <div className="text-6xl mb-4">�</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No posts yet</h3>
              <p className="text-gray-600 mb-4">
                Be the first to share something with the community!
              </p>
              <button className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors">
                Create Your First Post
              </button>
            </div>
          )}
        </div>

        {/* Load More (for future pagination) */}
        {posts.length > 0 && !loading && (
          <div className="text-center mt-8">
            <button className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors">
              Load More Posts
            </button>
          </div>
        )}
      </main>

      {/* Enhanced Back to Top Button */}
      {showBackToTop && (
        <div className="fixed bottom-6 right-6 z-50">
          <button
            onClick={scrollToTop}
            className="group bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white p-3 rounded-full shadow-xl transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-purple-300 backdrop-blur-sm"
            title="Back to top - New Post Form"
            aria-label="Scroll to top and new post form"
          >
            <ArrowUp className="w-6 h-6 group-hover:translate-y-[-2px] transition-transform" />
          </button>
          
          {/* Enhanced Tooltip */}
          <div className="absolute bottom-full right-0 mb-3 px-3 py-2 bg-gradient-to-r from-gray-800 to-gray-900 text-white text-sm rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-200 whitespace-nowrap backdrop-blur-sm">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-3 h-3" />
              <span>Back to New Post Form</span>
            </div>
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;