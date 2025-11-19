import React, { useState } from 'react';
import Chatbot from './components/Chatbot';
import ImageGenerator from './components/ImageGenerator';
import { ChatIcon, ImageIcon } from './components/Icons';

type ActiveView = 'chat' | 'image';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ActiveView>('image');

  const navButtonClasses = (view: ActiveView) => 
    `flex items-center justify-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-bg focus:ring-brand-primary ${
      activeView === view
        ? 'bg-brand-primary text-white shadow-lg shadow-red-900/50'
        : 'bg-dark-surface text-dark-text-secondary hover:bg-dark-border hover:text-white'
    }`;

  return (
    <div className="flex flex-col h-screen bg-dark-bg text-dark-text-primary font-sans selection:bg-brand-primary selection:text-white">
      <header className="bg-dark-surface border-b border-dark-border p-4 shadow-md shadow-red-900/20 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold text-center text-red-500 tracking-wider uppercase drop-shadow-md">Estudio de Terror IA</h1>
          <nav className="mt-4 grid grid-cols-2 gap-4">
            <button onClick={() => setActiveView('image')} className={navButtonClasses('image')}>
              <ImageIcon className="w-5 h-5 mr-2" />
              Generador de Pesadillas
            </button>
            <button onClick={() => setActiveView('chat')} className={navButtonClasses('chat')}>
              <ChatIcon className="w-5 h-5 mr-2" />
              Chat Paranormal
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-4 md:p-6 scrollbar-thin scrollbar-thumb-brand-primary scrollbar-track-dark-bg">
        <div className="max-w-4xl mx-auto h-full">
          {activeView === 'image' && <ImageGenerator />}
          {activeView === 'chat' && <Chatbot />}
        </div>
      </main>
    </div>
  );
};

export default App;