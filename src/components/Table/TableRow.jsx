import React from 'react';

const TableRow = ({ item, columns, onRowClick, index }) => {
  return (
    <tr 
      className={`${
        index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
      } ${
        onRowClick ? 'hover:bg-blue-50 cursor-pointer transition-colors duration-150' : ''
      }`}
      onClick={() => onRowClick && onRowClick(item)}
    >
      {columns.map(column => (
        <td key={column.key} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
          {column.render ? column.render(item[column.key], item) : item[column.key]}
        </td>
      ))}
    </tr>
  );
};

export default TableRow;
