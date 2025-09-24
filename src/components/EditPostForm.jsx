import { useState } from 'react';
import { useEditPost } from '../hooks/useEditPost';
import { FormTextarea, FormImageUpload, SubmitButton } from './ui/FormComponents';

const EditPostForm = ({ post, onPostUpdated, onCancel }) => {
  const {
    postData,
    setPostData,
    loading,
    error,
    success,
    updatePost,
    resetForm
  } = useEditPost(post, onPostUpdated);

  const [showImagePreview, setShowImagePreview] = useState(!!post.image);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await updatePost();
    if (success) {
      onCancel(); // Close the edit form after successful update
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPostData(prev => ({ ...prev, image: file }));
      setShowImagePreview(true);
    }
  };

  const removeImage = () => {
    setPostData(prev => ({ ...prev, image: null }));
    setShowImagePreview(false);
    const fileInput = document.querySelector('#edit-image-upload');
    if (fileInput) fileInput.value = '';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-6 border border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Edit Post</h3>
        <button
          onClick={onCancel}
          className="text-gray-500 hover:text-gray-700 text-xl font-bold"
        >
          ×
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Post Content */}
        <FormTextarea
          label="What's on your mind?"
          value={postData.body}
          onChange={(e) => setPostData(prev => ({ ...prev, body: e.target.value }))}
          placeholder="Update your thoughts..."
          rows={4}
          maxLength={500}
        />

        {/* Current Image Preview */}
        {(showImagePreview || post.image) && (
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Image
            </label>
            <div className="relative inline-block">
              <img
                src={postData.image instanceof File 
                  ? URL.createObjectURL(postData.image) 
                  : post.image
                }
                alt="Post preview"
                className="max-w-full h-48 object-cover rounded-lg border border-gray-300"
              />
              <button
                type="button"
                onClick={removeImage}
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* Image Upload */}
        <FormImageUpload
          id="edit-image-upload"
          label={showImagePreview ? "Change Image" : "Add Image"}
          onChange={handleImageChange}
          accept="image/*"
        />

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            <p className="text-sm">{success}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <SubmitButton
            loading={loading}
            loadingText="Updating..."
            className="bg-blue-500 hover:bg-blue-600"
          >
            Update Post
          </SubmitButton>
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors"
            disabled={loading}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={resetForm}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50 transition-colors"
            disabled={loading}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditPostForm;