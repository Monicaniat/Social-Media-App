import { Link } from 'react-router-dom';
import { Sparkles, ArrowLeft, LogOut, Edit3, Calendar, Mail, User as UserIcon } from 'lucide-react';
import { logout } from '../utils/auth';
import { useUserData } from '../hooks/useUserData';
import { useUserPosts } from '../hooks/useUserPosts';
import { PostCard, PostSkeleton } from './ui/PostComponents';

const ProfilePage = () => {
  const { userData, loading: userLoading, error: userError } = useUserData();
  const { posts, loading: postsLoading, error: postsError, refreshUserPosts } = useUserPosts(userData?.id || userData?._id);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Not specified';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-100">
      {/* Enhanced Header */}
      <header className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 shadow-lg border-b border-purple-200 sticky top-0 z-20 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <Link to="/dashboard" className="text-2xl font-bold text-white tracking-tight hover:text-blue-100 transition-colors">
                  Route Social
                </Link>
                <p className="text-blue-100 text-xs">Your Profile</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Link 
                to="/dashboard"
                className="group bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-xl transition-all duration-200 flex items-center space-x-2 hover:scale-105"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                <span className="hidden sm:inline font-medium">Back to Feed</span>
              </Link>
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
        {/* Enhanced Profile Header */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl p-8 mb-8 border border-white/20">
          <div className="flex items-start space-x-8">
            {/* Enhanced Profile Avatar */}
            <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center text-white text-4xl font-bold overflow-hidden ring-4 ring-white shadow-xl">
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
              <span className={userData?.photo && userData.photo !== 'https://linked-posts.routemisr.com/uploads/undefined' ? 'hidden' : ''}>
                {userData?.name?.charAt(0)?.toUpperCase() || 'U'}
              </span>
            </div>
            
            {/* Profile Info */}
            <div className="flex-1">
              {userLoading ? (
                <div className="animate-pulse">
                  <div className="h-8 bg-gray-300 rounded w-48 mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded w-64 mb-2"></div>
                  <div className="h-4 bg-gray-300 rounded w-32"></div>
                </div>
              ) : userError ? (
                <div className="text-red-600">
                  <p className="font-semibold">Error loading profile</p>
                  <p className="text-sm">{userError}</p>
                </div>
              ) : (
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                        {userData?.name || 'Unknown User'}
                      </h1>
                      <div className="flex items-center space-x-2 text-gray-600 mb-3">
                        <Mail className="w-4 h-4" />
                        <span>{userData?.email || 'No email available'}</span>
                      </div>
                    </div>
                    <Link 
                      to="/profile/edit"
                      className="group bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl transition-all duration-200 flex items-center space-x-2 hover:scale-105 shadow-lg"
                    >
                      <Edit3 className="w-4 h-4 group-hover:scale-110 transition-transform" />
                      <span className="font-medium">Edit Profile</span>
                    </Link>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-100">
                      <div className="flex items-center space-x-3">
                        <Calendar className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="text-sm text-gray-500">Born</p>
                          <p className="font-semibold text-gray-800">{formatDate(userData?.dateOfBirth)}</p>
                        </div>
                      </div>
                    </div>
                    
                    {userData?.gender && (
                      <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-4 border border-purple-100">
                        <div className="flex items-center space-x-3">
                          <UserIcon className="w-5 h-5 text-purple-600" />
                          <div>
                            <p className="text-sm text-gray-500">Gender</p>
                            <p className="font-semibold text-gray-800">{userData.gender.charAt(0).toUpperCase() + userData.gender.slice(1)}</p>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-xl p-4 border border-indigo-100">
                      <div className="flex items-center space-x-3">
                        <Sparkles className="w-5 h-5 text-indigo-600" />
                        <div>
                          <p className="text-sm text-gray-500">Joined</p>
                          <p className="font-semibold text-gray-800">{formatDate(userData?.createdAt)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Posts Section */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800">My Posts</h2>
            <button
              onClick={refreshUserPosts}
              disabled={postsLoading}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-gray-400 transition-colors"
            >
              {postsLoading ? 'Loading...' : 'Refresh'}
            </button>
          </div>

          {/* Posts Error */}
          {postsError && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              <p className="font-semibold">Error loading posts</p>
              <p>{postsError}</p>
              <button 
                onClick={refreshUserPosts}
                className="mt-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Posts Content */}
          <div className="space-y-0">
            {postsLoading ? (
              // Loading skeletons
              Array.from({ length: 3 }).map((_, index) => (
                <PostSkeleton key={index} />
              ))
            ) : posts.length > 0 ? (
              // Posts list
              posts.map((post, index) => (
                <PostCard 
                  key={post._id || post.id || index} 
                  post={post} 
                  onPostUpdated={refreshUserPosts}
                  onPostDeleted={refreshUserPosts}
                />
              ))
            ) : (
              // Empty state
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <div className="text-6xl mb-4">📝</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No posts yet</h3>
                <p className="text-gray-600 mb-4">
                  You haven't created any posts yet. Start sharing your thoughts!
                </p>
                <Link 
                  to="/dashboard"
                  className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600 transition-colors inline-block"
                >
                  Create Your First Post
                </Link>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;