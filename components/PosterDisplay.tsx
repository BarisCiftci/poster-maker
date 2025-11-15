
import React from 'react';
import { DownloadIcon } from './icons/DownloadIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface PosterDisplayProps {
  isLoading: boolean;
  error: string | null;
  poster: string | null;
}

const PosterDisplay: React.FC<PosterDisplayProps> = ({ isLoading, error, poster }) => {
  const downloadPoster = () => {
    if (poster) {
      const link = document.createElement('a');
      link.href = `data:image/png;base64,${poster}`;
      link.download = 'movie-poster.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg h-full flex items-center justify-center p-6 relative aspect-[2/3] max-w-2xl mx-auto">
      {isLoading && (
        <div className="flex flex-col items-center text-center text-gray-400">
          <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="mt-4 text-lg">Generating your masterpiece...</p>
          <p className="text-sm">This can take a moment.</p>
        </div>
      )}
      {error && !isLoading && (
        <div className="text-center text-red-400">
          <p className="font-bold">An error occurred</p>
          <p>{error}</p>
        </div>
      )}
      {!isLoading && !error && !poster && (
        <div className="text-center text-gray-500">
          <SparklesIcon className="mx-auto h-16 w-16" />
          <p className="mt-4 text-lg font-medium">Your generated poster will appear here</p>
          <p className="text-sm">Fill out the form to get started!</p>
        </div>
      )}
      {poster && !isLoading && (
        <div className="relative w-full h-full group">
          <img
            src={`data:image/png;base64,${poster}`}
            alt="Generated Movie Poster"
            className="object-contain w-full h-full rounded-md"
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center rounded-md">
            <button
              onClick={downloadPoster}
              className="flex items-center gap-2 px-4 py-2 bg-white text-black font-semibold rounded-full opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100 transition-all duration-300"
            >
              <DownloadIcon className="w-5 h-5" />
              Download
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PosterDisplay;
