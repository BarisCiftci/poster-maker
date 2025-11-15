
import React from 'react';
import { MovieIcon } from './icons/MovieIcon';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center gap-4 mb-2">
        <MovieIcon className="w-10 h-10 text-indigo-400" />
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight bg-gradient-to-r from-indigo-400 to-cyan-400 text-transparent bg-clip-text">
          PosterMaker
        </h1>
      </div>
      <p className="text-lg text-gray-400">
        Generate stunning movie posters with the power of AI
      </p>
    </header>
  );
};

export default Header;
