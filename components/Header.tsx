
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-800">
        Banker's Edge Mock Test
      </h1>
      <p className="mt-2 text-lg text-gray-600">
        AI-Powered Preparation for the HDFC Bank Future Bankers Program
      </p>
    </header>
  );
};

export default Header;
