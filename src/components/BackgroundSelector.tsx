import React, { useState } from 'react';
import { Image } from 'lucide-react';
import { useBackground } from '../contexts/BackgroundContext';

const backgrounds = [
  {
    id: 'mountains',
    url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80&w=100',
    name: 'Mountains'
  },
  {
    id: 'ocean',
    url: 'https://images.unsplash.com/photo-1505144808419-1957a94ca61e?auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1505144808419-1957a94ca61e?auto=format&fit=crop&q=80&w=100',
    name: 'Ocean'
  },
  {
    id: 'forest',
    url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80',
    thumbnail: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=100',
    name: 'Forest'
  }
];

export function BackgroundSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const { activeBackground, setActiveBackground } = useBackground();

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        aria-label="Select background"
      >
        <Image className="w-5 h-5 text-gray-600 dark:text-gray-400" />
      </button>
      
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 bg-transparent" 
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
            <div className="p-2">
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => {
                    setActiveBackground(null);
                    setIsOpen(false);
                  }}
                  className={`p-1 rounded ${!activeBackground ? 'ring-2 ring-blue-500' : ''}`}
                >
                  <div className="w-full aspect-square bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center">
                    <span className="text-xs">None</span>
                  </div>
                </button>
                {backgrounds.map((bg) => (
                  <button
                    key={bg.id}
                    onClick={() => {
                      setActiveBackground(bg.url);
                      setIsOpen(false);
                    }}
                    className={`p-1 rounded ${activeBackground === bg.url ? 'ring-2 ring-blue-500' : ''}`}
                  >
                    <img
                      src={bg.thumbnail}
                      alt={bg.name}
                      className="w-full aspect-square object-cover rounded"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}