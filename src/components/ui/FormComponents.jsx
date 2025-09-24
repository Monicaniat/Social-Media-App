// Input field component for forms
const FormInput = ({ 
  type = 'text', 
  name, 
  value, 
  onChange, 
  placeholder, 
  disabled = false,
  error = ''
}) => {
  return (
    <div className="mb-4">
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full p-3 bg-gray-50 rounded border text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          error ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

// Select dropdown component for forms
const FormSelect = ({ 
  name, 
  value, 
  onChange, 
  options, 
  placeholder = 'Select...', 
  disabled = false,
  error = ''
}) => {
  return (
    <div className="mb-4">
      <select
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`w-full p-3 bg-gray-50 rounded border text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          error ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <option value="">{placeholder}</option>
        {options.map(option => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

// Alert message component
const Alert = ({ type = 'info', message, className = '' }) => {
  const alertStyles = {
    error: 'bg-red-100 border-red-400 text-red-700',
    success: 'bg-green-100 border-green-400 text-green-700',
    info: 'bg-blue-100 border-blue-400 text-blue-700'
  };

  return (
    <div className={`mb-4 p-3 border rounded ${alertStyles[type]} ${className}`}>
      {message}
    </div>
  );
};

// Textarea component for forms
const FormTextarea = ({ 
  name, 
  value, 
  onChange, 
  placeholder, 
  disabled = false,
  error = '',
  rows = 4,
  maxLength,
  label
}) => {
  return (
    <div className="mb-4">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        rows={rows}
        maxLength={maxLength}
        className={`w-full p-3 bg-gray-50 rounded border text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-vertical ${
          error ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      />
      {maxLength && (
        <p className="mt-1 text-sm text-gray-500 text-right">
          {value.length}/{maxLength}
        </p>
      )}
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

// Image upload component for forms
const FormImageUpload = ({ 
  id,
  name, 
  onChange, 
  accept = 'image/*',
  disabled = false,
  error = '',
  label = 'Upload Image'
}) => {
  return (
    <div className="mb-4">
      <label htmlFor={id || name} className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <input
        type="file"
        id={id || name}
        name={name}
        onChange={onChange}
        accept={accept}
        disabled={disabled}
        className={`w-full p-3 bg-gray-50 rounded border text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 ${
          error ? 'border-red-300 focus:ring-red-500' : 'border-gray-300'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      />
      {error && (
        <p className="mt-1 text-sm text-red-600">{error}</p>
      )}
    </div>
  );
};

// Submit button component
const SubmitButton = ({ loading, children, className = '', loadingText = 'Processing...' }) => {
  return (
    <button 
      type="submit"
      disabled={loading}
      className={`w-full py-3 rounded font-medium transition-colors disabled:cursor-not-allowed ${
        loading 
          ? 'bg-gray-400 text-gray-600' 
          : 'bg-green-500 text-white hover:bg-green-600'
      } ${className}`}
    >
      {loading ? loadingText : children}
    </button>
  );
};

export { FormInput, FormSelect, FormTextarea, FormImageUpload, Alert, SubmitButton };