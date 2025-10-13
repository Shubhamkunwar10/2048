import React from 'react';

// Init Homepage component
// It sets up a warm, inviting background and centers the main title.
const HomePage = () => {
  return (
    // Use min-h-screen, flex, and centering utilities to make it full-page and responsive
    <div className="min-h-screen bg-amber-50 flex items-center justify-center p-4">
      <div className="text-center">
        {/* The main title for the game */}
        <h1 className="text-8xl font-black text-amber-900 tracking-tighter mb-8 sm:text-9xl">
          2048
        </h1>

        {/* Placeholder for where the actual game board will be rendered */}
        <div className="mt-8 w-full max-w-sm mx-auto p-4 bg-amber-200/70 border-4 border-amber-300 rounded-xl shadow-2xl shadow-amber-300/50">
          <p className="text-lg text-amber-800 font-semibold">
            Game board initialization area...
          </p>
          <p className="text-sm text-amber-700 mt-2">
            (The grid and tile logic will be implemented here.)
          </p>
        </div>

        <p className="mt-8 text-sm text-gray-500 font-medium">
          Use the arrow keys to play!
        </p>
      </div>
    </div>
  );
};

export default HomePage;
