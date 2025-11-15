
import React, { useState, useCallback, useEffect } from 'react';
import { generatePoster, fileToBase64 } from './services/geminiService';
import { GENRES, Genre } from './constants';
import Header from './components/Header';
import PosterForm from './components/PosterForm';
import PosterDisplay from './components/PosterDisplay';

const App: React.FC = () => {
  const [title, setTitle] = useState<string>('');
  const [logline, setLogline] = useState<string>('');
  const [genre, setGenre] = useState<Genre>(GENRES[0]);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [generatedPoster, setGeneratedPoster] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!imageFile) {
      setImagePreview(null);
      return;
    }
    const objectUrl = URL.createObjectURL(imageFile);
    setImagePreview(objectUrl);
    
    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  const handleSubmit = useCallback(async () => {
    if (!title || !logline || !imageFile) {
      setError('Please fill in all fields and upload an image.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedPoster(null);

    try {
      const base64Image = await fileToBase64(imageFile);
      const mimeType = imageFile.type;
      
      const prompt = `Transform this image into a high-quality cinematic movie poster.
        Title: ${title}.
        Logline: ${logline}.
        Genre: ${genre}.
        The visual style should match the genre and look professional, like real studio marketing art. Include dramatic lighting, polished composition, and striking typography for the title.`;
      
      const result = await generatePoster(prompt, base64Image, mimeType);
      setGeneratedPoster(result);
    } catch (err) {
      console.error(err);
      setError('Failed to generate poster. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [title, logline, imageFile, genre]);

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-7xl mx-auto">
        <Header />
        <main className="mt-8 w-full flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-2/5 lg:w-1/3">
            <PosterForm
              title={title}
              setTitle={setTitle}
              logline={logline}
              setLogline={setLogline}
              genre={genre}
              setGenre={setGenre}
              imagePreview={imagePreview}
              setImageFile={setImageFile}
              isLoading={isLoading}
              onSubmit={handleSubmit}
            />
          </div>
          <div className="w-full md:w-3/5 lg:w-2/3">
            <PosterDisplay
              isLoading={isLoading}
              error={error}
              poster={generatedPoster}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
