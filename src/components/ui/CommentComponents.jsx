import { useState } from 'react';
import { useComments } from '../../hooks/useComments';
import { useCreateComment } from '../../hooks/useCreateComment';
import { useUserData } from '../../hooks/useUserData';
import { updateComment, deleteComment } from '../../services/commentsService';
import { getAuthToken } from '../../utils/auth';

// Individual comment component
export const CommentCard = ({ comment, onCommentUpdated }) => {
  const { userData } = useUserData();
  const [isEditing, setIsEditing] = useState(false);
  const [editContent, setEditContent] = useState(comment.content || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown date';
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  // Get user info from commentCreator
  const creator = comment.commentCreator;
  const userName = creator?.name || 'Anonymous User';
  const userInitial = userName.charAt(0).toUpperCase();
  const userPhoto = creator?.photo;
  
  // Check if current user owns this comment
  const isOwner = userData && creator && (userData._id === creator._id || userData.id === creator._id);

  const handleEdit = () => {
    setIsEditing(true);
    setEditContent(comment.content || '');
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditContent(comment.content || '');
    setError('');
  };

  const handleSaveEdit = async () => {
    if (!editContent.trim()) {
      setError('Comment cannot be empty');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const token = getAuthToken();
      await updateComment(token, comment._id, { content: editContent });
      setIsEditing(false);
      if (onCommentUpdated) {
        onCommentUpdated();
      }
    } catch (err) {
      setError(err.message || 'Failed to update comment');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }

    setLoading(true);
    try {
      const token = getAuthToken();
      await deleteComment(token, comment._id);
      if (onCommentUpdated) {
        onCommentUpdated();
      }
    } catch (err) {
      setError(err.message || 'Failed to delete comment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
      {/* Comment Header */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-semibold mr-3 overflow-hidden">
            {userPhoto && userPhoto !== 'https://linked-posts.routemisr.com/uploads/undefined' ? (
              <img 
                src={userPhoto} 
                alt={userName}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
            ) : null}
            <span className={userPhoto && userPhoto !== 'https://linked-posts.routemisr.com/uploads/undefined' ? 'hidden' : ''}>
              {userInitial}
            </span>
          </div>
          <div>
            <h4 className="font-medium text-gray-800 text-sm">
              {userName}
              {isOwner && <span className="text-xs text-blue-500 ml-1">(You)</span>}
            </h4>
            <p className="text-xs text-gray-500">
              {formatDate(comment.createdAt || comment.created_at)}
            </p>
          </div>
        </div>

        {/* Action Buttons for Owner */}
        {isOwner && !isEditing && (
          <div className="flex items-center gap-1">
            <button
              onClick={handleEdit}
              disabled={loading}
              className="text-blue-500 hover:text-blue-700 p-1 rounded hover:bg-blue-50 transition-colors disabled:opacity-50"
              title="Edit comment"
            >
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={handleDelete}
              disabled={loading}
              className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-50 transition-colors disabled:opacity-50"
              title="Delete comment"
            >
              {loading ? (
                <div className="w-3 h-3 border-2 border-red-500 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-2 p-2 bg-red-100 border border-red-400 text-red-700 rounded text-sm">
          {error}
        </div>
      )}

      {/* Comment Content */}
      {isEditing ? (
        <div className="ml-11">
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows={2}
            maxLength={500}
          />
          <div className="flex justify-between items-center mt-2">
            <span className="text-xs text-gray-500">{editContent.length}/500</span>
            <div className="flex gap-2">
              <button
                onClick={handleSaveEdit}
                disabled={loading || !editContent.trim()}
                className="bg-blue-500 text-white px-3 py-1 rounded text-xs hover:bg-blue-600 disabled:opacity-50"
              >
                {loading ? 'Saving...' : 'Save'}
              </button>
              <button
                onClick={handleCancelEdit}
                disabled={loading}
                className="bg-gray-500 text-white px-3 py-1 rounded text-xs hover:bg-gray-600 disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-gray-700 text-sm leading-relaxed ml-11">
          {comment.content}
        </p>
      )}
    </div>
  );
};

// Comments section with toggle
export const CommentsSection = ({ postId }) => {
  const [showComments, setShowComments] = useState(false);
  const { comments, loading } = useComments(postId);
  
  // Get actual comments count from fetched data
  const actualCommentsCount = comments?.length || 0;

  return (
    <div className="mt-4 border-t border-gray-200 pt-4">
      <button
        onClick={() => setShowComments(!showComments)}
        className="flex items-center text-gray-600 hover:text-gray-800 transition-colors w-full"
      >
        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.418 8-9 8a9.017 9.017 0 01-5.5-1.897L3 21l2.897-3.5A8.96 8.96 0 013 12c0-4.971 4.029-9 9-9s9 4.029 9 9z" />
        </svg>
        <span className="text-sm font-medium flex-1 text-left">
          {showComments ? 'Hide' : 'Show'} Comments ({loading ? '...' : actualCommentsCount})
        </span>
        <svg 
          className={`w-4 h-4 ml-2 transform transition-transform ${showComments ? 'rotate-180' : ''}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      
      {showComments && (
        <div className="mt-4">
          <CommentsContainer postId={postId} />
        </div>
      )}
    </div>
  );
};

// Main comments container
const CommentsContainer = ({ postId }) => {
  const { comments, loading, error, refreshComments } = useComments(postId);
  const { 
    content, 
    setContent, 
    loading: createLoading, 
    error: createError, 
    success, 
    submitComment 
  } = useCreateComment(postId, refreshComments);

  return (
    <div className="space-y-4">
      {/* Add Comment Form */}
      <form onSubmit={submitComment} className="bg-white rounded-lg p-4 border border-gray-200">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write a comment..."
          className="w-full p-3 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          rows={3}
          maxLength={500}
        />
        
        <div className="flex justify-between items-center mt-2">
          <span className="text-xs text-gray-500">{content.length}/500</span>
          <button
            type="submit"
            disabled={createLoading || !content.trim()}
            className="bg-blue-500 text-white px-4 py-2 rounded text-sm hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {createLoading ? 'Posting...' : 'Comment'}
          </button>
        </div>
        
        {/* Status Messages */}
        {createError && (
          <div className="mt-2 p-2 bg-red-100 border border-red-400 text-red-700 rounded text-sm">
            {createError}
          </div>
        )}
        {success && (
          <div className="mt-2 p-2 bg-green-100 border border-green-400 text-green-700 rounded text-sm">
            {success}
          </div>
        )}
      </form>

      {/* Comments List */}
      {error && (
        <div className="p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          <p className="font-semibold">Error loading comments</p>
          <p className="text-sm">{error}</p>
          <button 
            onClick={refreshComments}
            className="mt-2 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      )}

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 2 }).map((_, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200 animate-pulse">
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 bg-gray-300 rounded-full mr-3"></div>
                <div>
                  <div className="h-3 bg-gray-300 rounded w-20 mb-1"></div>
                  <div className="h-2 bg-gray-300 rounded w-16"></div>
                </div>
              </div>
              <div className="ml-11">
                <div className="h-4 bg-gray-300 rounded w-full mb-1"></div>
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              </div>
            </div>
          ))}
        </div>
      ) : comments.length > 0 ? (
        <div className="space-y-3">
          {comments.map((comment, index) => (
            <CommentCard 
              key={comment._id || comment.id || index} 
              comment={comment}
              onCommentUpdated={refreshComments}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">
          <svg className="w-12 h-12 mx-auto mb-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.418 8-9 8a9.017 9.017 0 01-5.5-1.897L3 21l2.897-3.5A8.96 8.96 0 013 12c0-4.971 4.029-9 9-9s9 4.029 9 9z" />
          </svg>
          <p className="text-sm">No comments yet</p>
          <p className="text-xs text-gray-400 mt-1">Be the first to share your thoughts!</p>
        </div>
      )}
    </div>
  );
};