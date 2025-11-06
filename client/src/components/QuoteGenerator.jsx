import { useState, useEffect } from 'react';
import { getQuote } from '../services/api';

function QuoteGenerator() {
  const [quote, setQuote] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchQuote = async () => {
    setIsLoading(true);
    setError('');
    try {
      const response = await getQuote();
      setQuote(response.data);
    } catch (err) {
      setError('Could not fetch quote. Please try again.');
      console.error(err);
      setQuote(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className="w-full max-w-xl mx-auto p-4 bg-gray-100 rounded-2xl font-sans">
      <div className="bg-white rounded-xl shadow-lg">
        <div className="bg-white rounded-lg p-6 flex flex-col items-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">Daily Motivation</h2>
          
          {isLoading && <div className="text-center py-4"><div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div></div>}
          
          {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg" role="alert">{error}</div>}
          
          {quote && !isLoading && (
            <div className="text-center space-y-4 animate-fadeIn">
              <p className="text-xl md:text-2xl italic text-gray-700 leading-relaxed mb-0 pb-0">"{quote.text}"</p>
              <p className="text-lg text-end mt-0 pt-0 font-medium text-gray-600">- {quote.author}</p>
            </div>
          )}

          <button
            onClick={fetchQuote}
            disabled={isLoading}
            className="mt-6 bg-linear-to-br from-orange-500 to-pink-500 text-white font-bold py-3 px-6 rounded-lg hover:from-orange-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:from-gray-400 disabled:to-gray-500 shadow-md cursor-pointer"
          >
            {isLoading ? 'Loading...' : 'Get New Quote'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default QuoteGenerator;