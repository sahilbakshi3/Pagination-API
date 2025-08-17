import React from 'react';

const PaginationButton = ({ 
  page, 
  currentPage, 
  onClick, 
  disabled = false,
  children,
  variant = 'default'
}) => {
  const isActive = page === currentPage;
  
  const baseClasses = 'relative inline-flex items-center px-4 py-2 text-sm font-medium transition-colors duration-200 focus:z-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2';
  
  const variantClasses = {
    default: isActive
      ? 'z-10 bg-blue-600 border-blue-600 text-white'
      : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50 hover:text-gray-700',
    arrow: 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50 hover:text-gray-700'
  };
  
  const disabledClasses = disabled 
    ? 'opacity-50 cursor-not-allowed' 
    : 'cursor-pointer';

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${disabledClasses} border`}
      onClick={() => !disabled && onClick(page)}
      disabled={disabled}
    >
      {children || page}
    </button>
  );
};

export default PaginationButton;