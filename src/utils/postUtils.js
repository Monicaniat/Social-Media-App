// Debug utility to help track posts refresh
export const debugPosts = (posts, context = '') => {
  if (import.meta.env.DEV) {
    console.log(`🔍 Posts Debug ${context}:`, {
      count: posts.length,
      posts: posts.map(post => ({
        id: post._id || post.id,
        body: post.body?.substring(0, 30) + '...',
        createdAt: post.createdAt || post.created_at,
        author: post.user?.name || post.author?.name || 'Unknown'
      }))
    });
  }
};

// Check if user owns a post
export const isUserPost = (post, userId) => {
  return post.user?._id === userId || 
         post.user?.id === userId || 
         post.author?._id === userId || 
         post.author?.id === userId ||
         post.userId === userId;
};

// Format relative time
export const getRelativeTime = (dateString) => {
  if (!dateString) return 'Unknown time';
  
  const now = new Date();
  const postDate = new Date(dateString);
  const diffInMinutes = Math.floor((now - postDate) / (1000 * 60));
  
  if (diffInMinutes < 1) return 'Just now';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
  return `${Math.floor(diffInMinutes / 1440)}d ago`;
};