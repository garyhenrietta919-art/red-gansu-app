import React from 'react';
import type { Feature } from './types';
import Header from './components/Header';
import FeatureTabs from './components/FeatureTabs';
import Chatbot from './components/Chatbot';
import StoryGenerator from './components/StoryGenerator';
import ImageStudio from './components/ImageStudio';
import { APIKeyProvider, useApiKey } from './contexts/APIKeyContext';
import APIKeyManager from './components/APIKeyManager';

const AppContent: React.FC = () => {
  const { apiKey } = useApiKey();
  const [activeFeature, setActiveFeature] = React.useState<Feature>('chatbot');

  const renderFeature = () => {
    switch (activeFeature) {
      case 'chatbot':
        return <Chatbot />;
      case 'story':
        return <StoryGenerator />;
      case 'image':
        return <ImageStudio />;
      default:
        return <Chatbot />;
    }
  };

  if (!apiKey) {
    return <APIKeyManager />;
  }

  return (
    <div className="w-full max-w-4xl mx-auto z-10 flex flex-col flex-grow">
      <Header />
      <FeatureTabs activeFeature={activeFeature} setActiveFeature={setActiveFeature} />
      <main className="flex-grow bg-slate-800/50 backdrop-blur-md rounded-b-lg p-4 md:p-8 shadow-2xl shadow-red-900/20">
        {renderFeature()}
      </main>
    </div>
  );
}


const App: React.FC = () => {
  return (
    <APIKeyProvider>
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center p-4 selection:bg-red-500/30">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10" 
          style={{backgroundImage: "url('https://picsum.photos/seed/gansu/1920/1080')"}}
        ></div>
        <AppContent />
        <footer className="w-full text-center p-4 text-slate-500 z-10 mt-auto">
            <p>“红色甘肃”数字交互产品</p>
        </footer>
      </div>
    </APIKeyProvider>
  );
};

export default App;