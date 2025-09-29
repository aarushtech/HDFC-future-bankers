
import React from 'react';

interface ErrorProps {
  message: string;
  onRetry: () => void;
}

const Error: React.FC<ErrorProps> = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-2xl shadow-xl border-2 border-red-200">
      <div className="text-5xl text-red-500 mb-4">
        <i className="fa-solid fa-circle-exclamation"></i>
      </div>
      <h2 className="text-2xl font-bold text-red-700 mb-2">An Error Occurred</h2>
      <p className="text-gray-600 max-w-md mb-6">
        {message}
      </p>
      <button
        onClick={onRetry}
        className="px-6 py-2 bg-red-600 text-white font-semibold rounded-lg shadow-sm hover:bg-red-700 transition-colors"
      >
        Try Again
      </button>
    </div>
  );
};

export default Error;
