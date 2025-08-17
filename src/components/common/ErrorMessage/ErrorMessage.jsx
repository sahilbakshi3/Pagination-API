import React from 'react';
import Button from '../Button/Button';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="flex justify-center items-center p-12 min-h-48">
      <div className="text-center p-8 bg-red-50 border border-red-200 rounded-lg max-w-md">
        <div className="w-16 h-16 mx-auto mb-4 bg-red-100 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        </div>
        <p className="text-red-800 text-lg font-medium mb-4">{message}</p>
        {onRetry && (
          <Button variant="danger" onClick={onRetry}>
            Try Again
          </Button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;
