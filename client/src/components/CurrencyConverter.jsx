import { useState, useEffect, useCallback, useRef } from 'react'; 
import { getCurrencyConversion } from '../services/api';

function CurrencyConverter() {
  const [amount, setAmount] = useState(100);
  const [conversion, setConversion] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const isInitialMount = useRef(true);

  const fetchConversion = useCallback(async (amountToConvert) => {
    if (amountToConvert === '' || amountToConvert <= 0) {
      setError('Please enter a valid amount.');
      setConversion(null);
      return;
    }

    setIsLoading(true);
    setError('');
    try {
      const response = await getCurrencyConversion(amountToConvert);
      setConversion(response.data);
    } catch (err) {
      setError('Could not fetch currency data. Please try again.');
      console.error(err);
      setConversion(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isInitialMount.current) {
      fetchConversion(amount);
      isInitialMount.current = false;
    }
  }, [amount, fetchConversion]); 

  return (
    <div className="w-full max-w-xl mx-auto p-4 bg-gray-100 rounded-2xl font-sans">
      <div className="bg-white rounded-xl shadow-lg">
        <div className="p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Currency Converter</h2>
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <div className="grow">
              <label htmlFor="amount-inr" className="block text-sm font-medium text-gray-600 mb-1">Amount in INR (₹)</label>
              <input
                id="amount-inr"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                onKeyUp={(e) => e.key === 'Enter' && fetchConversion(amount)}
                disabled={isLoading}
                className="w-full h-12 border border-gray-300 rounded-lg px-4 py-2 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={() => fetchConversion(amount)}
                disabled={isLoading}
                className="w-full h-12 sm:w-auto bg-green-600 text-white font-semibold py-2 px-8 rounded-lg hover:bg-green-700 transition-all duration-200 transform hover:scale-105 disabled:scale-100 disabled:bg-gray-400 shadow-md cursor-pointer"
              >
                {isLoading ? 'Converting...' : 'Convert'}
              </button>
            </div>
          </div>

          <div className="mt-6 min-h-[120px] flex items-center justify-center">
            {isLoading && <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-4 border-green-600"></div>}
            
            {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg" role="alert">{error}</div>}
            
            {conversion && !isLoading && (
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
                <div className="bg-linear-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200 text-center">
                  <p className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-1">United States Dollar</p>
                  <p className="text-3xl font-bold text-gray-800">${conversion.usd}</p>
                </div>
                <div className="bg-linear-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 border border-yellow-200 text-center">
                  <p className="text-sm font-semibold text-yellow-700 uppercase tracking-wide mb-1">Euro</p>
                  <p className="text-3xl font-bold text-gray-800">€{conversion.eur}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CurrencyConverter;