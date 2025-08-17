import React from 'react';

const PaginationInfo = ({ currentPage, pageSize, totalItems }) => {
  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="text-sm text-gray-700">
      <span>
        Showing <span className="font-medium">{startItem}</span> to{' '}
        <span className="font-medium">{endItem}</span> of{' '}
        <span className="font-medium">{totalItems}</span> results
      </span>
    </div>
  );
};

export default PaginationInfo;