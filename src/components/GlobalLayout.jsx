import React from 'react';

const GlobalLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-background font-sans text-gray-900 overflow-x-hidden antialiased">
        {/* Placeholder for Header if needed later */}
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      {/* Placeholder for Footer if needed later */}
    </div>
  );
};

export default GlobalLayout;
