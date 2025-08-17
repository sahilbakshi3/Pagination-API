import React, { useState } from 'react';
import TableHeader from './TableHeader';
import TableBody from './TableBody';

const Table = ({ 
  data, 
  columns, 
  onRowClick,
  sortable = true,
  className = '' 
}) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });

  const handleSort = (newSortConfig) => {
    setSortConfig(newSortConfig);
  };

  const sortedData = React.useMemo(() => {
    if (!sortConfig.key || !sortable) return data;

    return [...data].sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [data, sortConfig, sortable]);

  return (
    <div className={`flex flex-col ${className}`}>
      <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
        <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
          <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
              <TableHeader 
                columns={columns}
                sortConfig={sortConfig}
                onSort={handleSort}
              />
              <TableBody 
                data={sortedData}
                columns={columns}
                onRowClick={onRowClick}
              />
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Table;