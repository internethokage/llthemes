import React, { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { getChatCompletion } from '../lib/openai';
import { useBackground } from '../contexts/BackgroundContext';
import llama from '/llama.png';

export function SearchBox() {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState('');
  const [error, setError] = useState('');
  const { activeBackground } = useBackground();

  const handleSearch = async () => {
    if (!query.trim()) return;
    
    setIsLoading(true);
    setError('');
    try {
      const response = await getChatCompletion(query);
      if (response.error) {
        setError(response.error);
        setResult('');
      } else {
        setResult(response.message);
      }
    } catch (error) {
      setError('Failed to get response. Please try again.');
      setResult('');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLucky = async () => {
    if (!query.trim()) return;
    setIsLoading(true);
    setError('');
    try {
      const response = await getChatCompletion(query + " (Please provide a creative and unexpected response)");
      if (response.error) {
        setError(response.error);
        setResult('');
      } else {
        setResult(response.message);
      }
    } catch (error) {
      setError('Failed to get response. Please try again.');
      setResult('');
    } finally {
      setIsLoading(false);
    }
  };

  const getInputClass = () => {
    if (activeBackground) {
      return "w-full px-4 py-3 rounded-full border border-white/30 bg-black/30 text-white placeholder-white/70 focus:outline-none focus:border-white/50 focus:ring-2 focus:ring-white/20 pr-10";
    }
    return "w-full px-4 py-3 rounded-full border border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 pr-10";
  };

  const getButtonClass = () => {
    if (activeBackground) {
      return "px-4 py-2 bg-black/30 text-white rounded hover:bg-black/40 focus:outline-none focus:ring-2 focus:ring-white/20";
    }
    return "px-4 py-2 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:focus:ring-gray-700";
  };

  return (
    <div className="w-full max-w-2xl">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className={getInputClass()}
          placeholder="Ask me anything..."
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        />
        <Search 
          className={`absolute right-3 top-1/2 transform -translate-y-1/2 ${
            activeBackground ? 'text-white/70' : 'text-gray-400'
          } w-5 h-5`}
        />
      </div>
      
      <div className="flex justify-center space-x-4 mt-6">
        <button
          onClick={handleSearch}
          disabled={isLoading}
          className={getButtonClass()}
        >
          AI Search
        </button>
        <button
          onClick={handleLucky}
          disabled={isLoading}
          className={getButtonClass()}
        >
          I'm Feeling Creative
        </button>
      </div>

      {isLoading && (
        <div className="mt-8 text-center">
          <img src={llama} alt="Sparkles" className={`animate-spin h-8 w-8 mx-auto ${
            activeBackground ? 'text-white' : 'text-blue-500'
          }`} />
        </div>
      )}

      {error && (
        <div className={`mt-8 p-4 rounded-lg ${
          activeBackground
            ? 'bg-red-900/30 text-red-200'
            : 'bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 text-red-600 dark:text-red-400'
        }`}>
          {error}
        </div>
      )}

      {result && (
        <div className={`mt-8 p-4 rounded-lg ${
          activeBackground
            ? 'bg-black/30 text-white'
            : 'bg-white dark:bg-gray-800 shadow dark:shadow-gray-900'
        }`}>
          <p className="whitespace-pre-wrap">{result}</p>
        </div>
      )}
    </div>
  );
}