
import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-12 bg-white rounded-2xl shadow-xl">
      <div className="w-16 h-16 border-8 border-dashed rounded-full animate-spin border-blue-600"></div>
      <p className="mt-6 text-xl font-semibold text-gray-700">Generating Your Test...</p>
      <p className="mt-2 text-gray-500">The AI is crafting your questions. Please wait a moment.</p>
    </div>
  );
};

export default Loader;
