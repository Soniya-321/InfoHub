// src/App.jsx
import { useState } from 'react';
import WeatherModule from './components/WeatherModule';
import CurrencyConverter from './components/CurrencyConverter';
import QuoteGenerator from './components/QuoteGenerator';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('Weather');
  const [city, setCity] = useState('New York');

  const renderActiveModule = () => {
    switch (activeTab) {
      case 'Weather':
        return <WeatherModule city={city} setCity={setCity} />;
      case 'Converter':
        return <CurrencyConverter />;
      case 'Quotes':
        return <QuoteGenerator />;
      default:
        return <WeatherModule city={city} setCity={setCity} />;
    }
  };

  return (
    <div className="h-screen w-screen bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50 font-sans antialiased flex flex-col">
      <div className="grow flex flex-col bg-white/80 backdrop-blur-lg">
        <header className="p-2 md:p-8 text-center border-b border-gray-200/50 shrink-0">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-linear-to-br from-blue-600 to-purple-600 bg-clip-text text-transparent">
            InfoHub
          </h1>
          <p className="text-lg text-gray-500 mt-2">Your daily information dashboard</p>
          <nav className="flex justify-center mt-6">
            <div className="inline-flex p-1 bg-gray-100 rounded-lg">
              <button
                onClick={() => setActiveTab('Weather')}
                className={`px-4 py-2 md:px-6 md:py-3 rounded-md font-medium text-sm transition-all duration-300 ease-out flex items-center gap-2 cursor-pointer ${
                  activeTab === 'Weather'
                    ? 'bg-white text-blue-600 shadow-md transform scale-105'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <span className="text-lg">☁️</span>
                Weather
              </button>
              <button
                onClick={() => setActiveTab('Converter')}
                className={`px-4 py-2 md:px-6 md:py-3 rounded-md font-medium text-sm transition-all duration-300 ease-out flex items-center gap-2 cursor-pointer ${
                  activeTab === 'Converter'
                    ? 'bg-white text-green-600 shadow-md transform scale-105'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <span className="text-lg">$</span>
                Converter
              </button>
              <button
                onClick={() => setActiveTab('Quotes')}
                className={`px-4 py-2 md:px-6 md:py-3 rounded-md font-medium text-sm transition-all duration-300 ease-out flex items-center gap-2 cursor-pointer ${
                  activeTab === 'Quotes'
                    ? 'bg-white text-orange-600 shadow-md transform scale-105'
                    : 'text-gray-600 hover:text-gray-800'
                }`}
              >
                <span className="text-lg">💡</span>
                Quotes
              </button>
            </div>
          </nav>
        </header>
        
        <main className="grow flex items-start justify-center p-2 md:p-3 overflow-y-auto">
          <div className="w-full animate-fadeIn">
            {renderActiveModule()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;