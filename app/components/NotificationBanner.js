'use client';

export default function NotificationBanner({ variant = 'info', message, onClose }) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'success':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'info':
      default:
        return 'bg-blue-100 text-blue-800 border-blue-200';
    }
  };
  
  return (
    <div className={`p-3 rounded-md mb-4 border ${getVariantClasses()} flex justify-between items-center`}>
      <div>{message}</div>
      {onClose && (
        <button 
          onClick={onClose}
          className="ml-2 text-gray-500 hover:text-gray-700"
          aria-label="Close"
        >
          ✕
        </button>
      )}
    </div>
  );
}

