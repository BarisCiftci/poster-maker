
import React from 'react';
import { GENRES, Genre } from '../constants';
import { UploadIcon } from './icons/UploadIcon';

interface PosterFormProps {
  title: string;
  setTitle: (title: string) => void;
  logline: string;
  setLogline: (logline: string) => void;
  genre: Genre;
  setGenre: (genre: Genre) => void;
  imagePreview: string | null;
  setImageFile: (file: File | null) => void;
  isLoading: boolean;
  onSubmit: () => void;
}

const PosterForm: React.FC<PosterFormProps> = ({
  title,
  setTitle,
  logline,
  setLogline,
  genre,
  setGenre,
  imagePreview,
  setImageFile,
  isLoading,
  onSubmit,
}) => {
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };
  
  const isButtonDisabled = isLoading || !title || !logline || !imagePreview;

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-lg h-full">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit();
        }}
        className="space-y-6"
      >
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-300">
            Movie Title
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="e.g., The Last Starlight"
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="logline" className="block text-sm font-medium text-gray-300">
            Logline
          </label>
          <textarea
            id="logline"
            value={logline}
            onChange={(e) => setLogline(e.target.value)}
            rows={3}
            className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="A short, one-sentence summary of your film."
            disabled={isLoading}
          />
        </div>
        <div>
          <label htmlFor="genre" className="block text-sm font-medium text-gray-300">
            Genre
          </label>
          <select
            id="genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value as Genre)}
            className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            disabled={isLoading}
          >
            {GENRES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-300">
            Reference Image
          </label>
          <div className="mt-1 flex justify-center items-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md h-48 bg-gray-700">
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="max-h-full object-contain" />
            ) : (
              <div className="space-y-1 text-center">
                <UploadIcon className="mx-auto h-12 w-12 text-gray-500" />
                <div className="flex text-sm text-gray-400">
                  <label
                    htmlFor="file-upload"
                    className="relative cursor-pointer bg-gray-700 rounded-md font-medium text-indigo-400 hover:text-indigo-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-gray-800 focus-within:ring-indigo-500"
                  >
                    <span>Upload a file</span>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageChange} accept="image/png, image/jpeg, image/webp" disabled={isLoading}/>
                  </label>
                </div>
                <p className="text-xs text-gray-500">PNG, JPG, WEBP up to 10MB</p>
              </div>
            )}
          </div>
        </div>
        <button
          type="submit"
          disabled={isButtonDisabled}
          className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-indigo-500 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? 'Generating...' : 'Generate Poster'}
        </button>
      </form>
    </div>
  );
};

export default PosterForm;
