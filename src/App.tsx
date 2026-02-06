import React from 'react';
import { Bot } from 'lucide-react';
import { SearchBox } from './components/SearchBox';
import { ThemeToggle } from './components/ThemeToggle';
import { BackgroundSelector } from './components/BackgroundSelector';
import { useBackground } from './contexts/BackgroundContext';
import llama from '/llama.png';

function App() {
  const { activeBackground } = useBackground();

  return (
    <div className={`min-h-screen flex flex-col items-center pt-20 ${
      activeBackground 
        ? 'text-white' 
        : 'bg-white dark:bg-gray-900'
    }`}>
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2">
        <BackgroundSelector />
        {!activeBackground && <ThemeToggle />}
      </div>
      
      <div className="flex items-center mb-2">
        <Bot className="w-12 h-12 text-blue-500 mr-2" />
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          AI Chatbot
        </h1>
      </div>
      
      <h2 className={`text-xl mb-8 text-center px-4 ${
        activeBackground 
          ? 'text-white' 
          : 'text-gray-600 dark:text-gray-400'
      }`}>
        Let me AI Chatbot that for you
      </h2>
      
      <div className="w-full px-4">
        <SearchBox />
      </div>
      
      <p className={`mt-8 text-sm text-center px-4 ${
        activeBackground 
          ? 'text-gray-200' 
          : 'text-gray-500 dark:text-gray-400'
      }`}>
        Type a question, click a button.
      </p>
    </div>
  );
}

export default App;