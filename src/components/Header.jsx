import React from 'react';

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6">
        <h1 className="text-4xl font-bold">🍳 QuickBite</h1>
        <p className="text-lg mt-2">Find perfect recipes for busy professionals</p>
      </div>
    </header>
  );
};

export default Header;