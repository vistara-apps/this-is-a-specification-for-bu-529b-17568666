'use client';

export default function ProgressBar({ percentage, variant = 'green' }) {
  const getVariantClass = () => {
    switch (variant) {
      case 'green':
        return 'bg-green-500';
      default:
        return 'bg-primary';
    }
  };
  
  return (
    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
      <div 
        className={`h-full ${getVariantClass()}`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}

