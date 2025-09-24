import { useState } from 'react';
import { Edit3, Trash2, Calendar, User } from 'lucide-react';
import { isUserPost } from '../../utils/postUtils';
import { useUserData } from '../../hooks/useUserData';
import { useDeletePost } from '../../hooks/useDeletePost';
import EditPostForm from '../EditPostForm';
import { CommentsSection } from './CommentComponents';

// Post card component
const PostCard = ({ post, onPostUpdated, onPostDeleted }) => {
  const { userData } = useUserData();
  const { loading: deleteLoading, error: deleteError, deletePost } = useDeletePost(onPostDeleted);
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteError, setShowDeleteError] = useState(false);
  
  const isOwner = userData && isUserPost(post, userData._id || userData.id);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handlePostUpdated = () => {
    setIsEditing(false);
    if (onPostUpdated) {
      onPostUpdated();
    }
  };

  const handleDelete = async () => {
    const success = await deletePost(post._id || post.id);
    if (!success && deleteError) {
      setShowDeleteError(true);
      setTimeout(() => setShowDeleteError(false), 5000);
    }
  };

  // Show edit form if editing
  if (isEditing) {
    return (
      <EditPostForm
        post={post}
        onPostUpdated={handlePostUpdated}
        onCancel={handleCancelEdit}
      />
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 p-6 mb-6 border border-gray-100">
      {/* Delete Error */}
      {showDeleteError && deleteError && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <p className="text-sm">{deleteError}</p>
        </div>
      )}

      {/* Post Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold overflow-hidden ring-2 ring-white shadow-lg">
            {post.user?.photo && post.user.photo !== 'https://linked-posts.routemisr.com/uploads/undefined' ? (
              <img 
                src={post.user.photo} 
                alt={post.user.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
            ) : null}
            <span className={post.user?.photo && post.user.photo !== 'https://linked-posts.routemisr.com/uploads/undefined' ? 'hidden' : ''}>
              {post.user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </span>
          </div>
          <div className="ml-4">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-400" />
              <h3 className="font-semibold text-gray-900">
                {post.user?.name || 'Unknown User'}
              </h3>
            </div>
            <div className="flex items-center gap-2 mt-1">
              <Calendar className="w-3 h-3 text-gray-400" />
              <p className="text-sm text-gray-500">
                {post.createdAt ? formatDate(post.createdAt) : 'Unknown date'}
              </p>
            </div>
          </div>
        </div>

        {/* Action Buttons for Owner */}
        {isOwner && (
          <div className="flex items-center gap-1">
            <button
              onClick={handleEdit}
              className="text-gray-400 hover:text-blue-600 p-2 rounded-lg hover:bg-blue-50 transition-all duration-200 group"
              title="Edit post"
            >
              <Edit3 className="w-4 h-4 group-hover:scale-110 transition-transform" />
            </button>
            <button
              onClick={handleDelete}
              disabled={deleteLoading}
              className="text-gray-400 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition-all duration-200 disabled:opacity-50 group"
              title="Delete post"
            >
              {deleteLoading ? (
                <div className="w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <Trash2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
              )}
            </button>
          </div>
        )}
      </div>

      {/* Post Content */}
      <div className="mb-6">
        <p className="text-gray-700 text-base leading-relaxed font-normal">
          {post.body || post.content || 'No content available'}
        </p>
      </div>

      {/* Post Image (if exists) */}
      {post.image && (
        <div className="mb-6">
          <img 
            src={post.image} 
            alt="Post content" 
            className="w-full rounded-xl max-h-96 object-cover shadow-sm border border-gray-100"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        </div>
      )}



      {/* Comments Section */}
      <CommentsSection 
        postId={post._id || post.id} 
      />
    </div>
  );
};

// Loading skeleton component
const PostSkeleton = () => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6 mb-6 border border-gray-100 animate-pulse">
      <div className="flex items-center mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full ring-2 ring-white shadow-lg"></div>
        <div className="ml-4">
          <div className="h-4 bg-gray-300 rounded-lg w-32 mb-2"></div>
          <div className="h-3 bg-gray-200 rounded-lg w-24"></div>
        </div>
      </div>
      <div className="mb-6">
        <div className="h-4 bg-gray-300 rounded-lg w-full mb-3"></div>
        <div className="h-4 bg-gray-200 rounded-lg w-3/4 mb-3"></div>
        <div className="h-4 bg-gray-200 rounded-lg w-1/2"></div>
      </div>
      <div className="h-px bg-gray-100 mb-4"></div>
      <div className="h-8 bg-gray-100 rounded-lg"></div>
    </div>
  );
};

export { PostCard, PostSkeleton };