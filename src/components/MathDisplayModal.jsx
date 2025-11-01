import React, { useState, useEffect } from 'react';
import { X, Calculator } from 'lucide-react';
import { THEMES } from '../types/canvas';


const MathDisplayModal = ({ isOpen, onClose, theme }) => {
  const [equation, setEquation] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('calculator'); // 'calculator' or 'notation'
  const [mathNotation, setMathNotation] = useState('');
  const [copiedNotation, setCopiedNotation] = useState(false);


  useEffect(() => {
    if (!isOpen) {
      setEquation('');
      setResult(null);
      setError('');
      setMathNotation('');
    }
  }, [isOpen]);


  const evaluateEquation = (expr) => {
    try {
      // Remove any '=' and '?' from the expression
      let cleanExpr = expr.replace(/[=?]/g, '').trim();
      
      // Security: Only allow numbers, operators, parentheses, and whitespace
      if (!/^[\d+\-*/().\s]+$/.test(cleanExpr)) {
        throw new Error('Invalid characters in equation');
      }


      // Use Function constructor for safer evaluation than eval
      const result = new Function('return ' + cleanExpr)();
      
      if (typeof result !== 'number' || !isFinite(result)) {
        throw new Error('Invalid result');
      }


      return result;
    } catch (err) {
      throw new Error('Invalid equation');
    }
  };


  const handleSolve = () => {
    if (!equation.trim()) {
      setError('Please enter an equation');
      return;
    }


    try {
      const answer = evaluateEquation(equation);
      setResult(answer);
      setError('');
      
      // Add to history
      const newEntry = {
        equation: equation.trim(),
        answer: answer,
        timestamp: new Date().toLocaleTimeString()
      };
      setHistory(prev => [newEntry, ...prev].slice(0, 10)); // Keep last 10
    } catch (err) {
      setError(err.message || 'Error solving equation');
      setResult(null);
    }
  };


  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSolve();
    }
  };


  const handleClear = () => {
    setEquation('');
    setResult(null);
    setError('');
  };


  const handleClearHistory = () => {
    setHistory([]);
  };


  const insertFromHistory = (expr) => {
    setEquation(expr);
    setResult(null);
    setError('');
  };


  // ✅ NEW: Handle Math Notation Copy
  const handleCopyNotation = () => {
    navigator.clipboard.writeText(mathNotation);
    setCopiedNotation(true);
    setTimeout(() => setCopiedNotation(false), 2000);
  };


  // ✅ NEW: Format Math Notation Display
  const formatMathNotation = (notation) => {
    let formatted = notation;
    
    // Convert common patterns
    const patterns = {
      '\\^': '^',
      '\\sqrt': '√',
      'sqrt': '√',
      '\\pi': 'π',
      'pi': 'π',
      '\\infty': '∞',
      'infty': '∞'
    };
    
    for (const [key, value] of Object.entries(patterns)) {
      formatted = formatted.replace(new RegExp(key, 'g'), value);
    }
    
    return formatted;
  };


  if (!isOpen) return null;


  const isDark = theme === THEMES.DARK;


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div 
        className={`relative w-full max-w-2xl mx-4 rounded-xl shadow-2xl ${
          isDark ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
        }`}
      >
        {/* Header */}
        <div className={`flex items-center justify-between p-6 border-b ${
          isDark ? 'border-gray-700' : 'border-gray-200'
        }`}>
          <div className="flex items-center gap-3">
            <Calculator className={isDark ? 'text-blue-400' : 'text-blue-600'} size={24} />
            <h2 className="text-2xl font-bold">Math Tools</h2>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg transition-colors ${
              isDark 
                ? 'hover:bg-gray-700 text-gray-400 hover:text-white' 
                : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
            }`}
          >
            <X size={24} />
          </button>
        </div>


        {/* ✅ NEW: Tab Navigation */}
        <div className={`flex border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
          <button
            onClick={() => setActiveTab('calculator')}
            className={`flex-1 px-6 py-3 font-semibold transition-colors ${
              activeTab === 'calculator'
                ? isDark 
                  ? 'bg-blue-600 text-white border-b-2 border-blue-500'
                  : 'bg-blue-50 text-blue-600 border-b-2 border-blue-500'
                : isDark
                  ? 'text-gray-400 hover:text-white'
                  : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            🧮 Calculator
          </button>
          <button
            onClick={() => setActiveTab('notation')}
            className={`flex-1 px-6 py-3 font-semibold transition-colors ${
              activeTab === 'notation'
                ? isDark 
                  ? 'bg-blue-600 text-white border-b-2 border-blue-500'
                  : 'bg-blue-50 text-blue-600 border-b-2 border-blue-500'
                : isDark
                  ? 'text-gray-400 hover:text-white'
                  : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            📐 Math Notation
          </button>
        </div>


        {/* Content */}
        <div className="p-6 space-y-6">
          
          {/* ✅ CALCULATOR TAB */}
          {activeTab === 'calculator' && (
            <>
              {/* Input Section */}
              <div className="space-y-3">
                <label className={`block text-sm font-medium ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Enter your equation:
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={equation}
                    onChange={(e) => setEquation(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="e.g., 3+2, 10*5-3, (4+6)/2"
                    className={`flex-1 px-4 py-3 rounded-lg border text-lg focus:outline-none focus:ring-2 transition-all ${
                      isDark
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-blue-500'
                        : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-blue-500'
                    }`}
                    autoFocus
                  />
                  <button
                    onClick={handleSolve}
                    className={`px-6 py-3 rounded-lg font-semibold transition-colors ${
                      isDark
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-blue-500 hover:bg-blue-600 text-white'
                    }`}
                  >
                    Solve
                  </button>
                  <button
                    onClick={handleClear}
                    className={`px-4 py-3 rounded-lg font-semibold transition-colors ${
                      isDark
                        ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                    }`}
                  >
                    Clear
                  </button>
                </div>
                
                {/* Error Message */}
                {error && (
                  <p className="text-red-500 text-sm mt-2">
                    ⚠️ {error}
                  </p>
                )}
              </div>


              {/* Result Display */}
              {result !== null && (
                <div className={`p-6 rounded-lg border-2 ${
                  isDark
                    ? 'bg-gray-700 border-green-500'
                    : 'bg-green-50 border-green-400'
                }`}>
                  <div className="space-y-2">
                    <p className={`text-lg ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                      <span className="font-semibold">Equation:</span> {equation.replace(/[=?]/g, '')}
                    </p>
                    <p className={`text-3xl font-bold ${
                      isDark ? 'text-green-400' : 'text-green-600'
                    }`}>
                      = {result}
                    </p>
                  </div>
                </div>
              )}


              {/* History Section */}
              {history.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className={`text-lg font-semibold ${
                      isDark ? 'text-gray-300' : 'text-gray-700'
                    }`}>
                      History
                    </h3>
                    <button
                      onClick={handleClearHistory}
                      className={`text-sm px-3 py-1 rounded transition-colors ${
                        isDark
                          ? 'text-gray-400 hover:text-white hover:bg-gray-700'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                      }`}
                    >
                      Clear History
                    </button>
                  </div>
                  <div className={`max-h-48 overflow-y-auto space-y-2 p-3 rounded-lg ${
                    isDark ? 'bg-gray-700' : 'bg-gray-50'
                  }`}>
                    {history.map((entry, index) => (
                      <div
                        key={index}
                        onClick={() => insertFromHistory(entry.equation)}
                        className={`p-3 rounded cursor-pointer transition-colors ${
                          isDark
                            ? 'hover:bg-gray-600 border border-gray-600'
                            : 'hover:bg-white border border-gray-200'
                        }`}
                      >
                        <div className="flex justify-between items-center">
                          <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>
                            {entry.equation} = <span className="font-bold">{entry.answer}</span>
                          </span>
                          <span className={`text-xs ${
                            isDark ? 'text-gray-500' : 'text-gray-400'
                          }`}>
                            {entry.timestamp}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}


              {/* Instructions */}
              <div className={`text-sm space-y-1 p-4 rounded-lg ${
                isDark ? 'bg-gray-700 text-gray-400' : 'bg-gray-50 text-gray-600'
              }`}>
                <p><strong>Supported operations:</strong></p>
                <ul className="list-disc list-inside space-y-1 ml-2">
                  <li>Addition (+), Subtraction (-), Multiplication (*), Division (/)</li>
                  <li>Parentheses for grouping: (4+6)/2</li>
                  <li>Decimals: 3.5 + 2.7</li>
                  <li>Press Enter to solve</li>
                </ul>
              </div>
            </>
          )}


          {/* ✅ NEW: MATH NOTATION TAB */}
          {activeTab === 'notation' && (
            <>
              <div className="space-y-3">
                <label className={`block text-sm font-medium ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Enter math notation:
                </label>
                <input
                  type="text"
                  value={mathNotation}
                  onChange={(e) => setMathNotation(e.target.value)}
                  placeholder="e.g., x^2, sqrt(x), pi, infinity"
                  className={`w-full px-4 py-3 rounded-lg border text-lg focus:outline-none focus:ring-2 transition-all ${
                    isDark
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-blue-500'
                      : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-blue-500'
                  }`}
                  autoFocus
                />
              </div>


              {/* Notation Display */}
              {mathNotation && (
                <div className={`p-6 rounded-lg border-2 ${
                  isDark
                    ? 'bg-gray-700 border-purple-500'
                    : 'bg-purple-50 border-purple-400'
                }`}>
                  <div className="space-y-2">
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      Input:
                    </p>
                    <p className={`text-2xl font-mono font-bold ${
                      isDark ? 'text-purple-300' : 'text-purple-700'
                    }`}>
                      {mathNotation}
                    </p>
                    <p className={`text-sm mt-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                      Formatted:
                    </p>
                    <p className={`text-3xl font-bold ${
                      isDark ? 'text-purple-400' : 'text-purple-600'
                    }`}>
                      {formatMathNotation(mathNotation)}
                    </p>
                  </div>
                </div>
              )}


              {/* Examples */}
              <div className={`text-sm space-y-2 p-4 rounded-lg ${
                isDark ? 'bg-gray-700 text-gray-400' : 'bg-gray-50 text-gray-600'
              }`}>
                <p><strong>Common notations:</strong></p>
                <div className="grid grid-cols-2 gap-2 ml-2 text-xs">
                  <div><code>x^2</code> → x²</div>
                  <div><code>x_1</code> → x₁</div>
                  <div><code>sqrt(x)</code> → √x</div>
                  <div><code>pi</code> → π</div>
                  <div><code>infinity</code> → ∞</div>
                  <div><code>2/3</code> → fraction</div>
                </div>
              </div>
            </>
          )}
        </div>


        {/* Footer */}
        <div className={`flex justify-end gap-3 p-6 border-t ${
          isDark ? 'border-gray-700' : 'border-gray-200'
        }`}>
          {activeTab === 'notation' && mathNotation && (
            <button
              onClick={handleCopyNotation}
              className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
                isDark
                  ? 'bg-purple-600 hover:bg-purple-700 text-white'
                  : 'bg-purple-500 hover:bg-purple-600 text-white'
              }`}
            >
              {copiedNotation ? '✓ Copied!' : '📋 Copy'}
            </button>
          )}
          <button
            onClick={onClose}
            className={`px-6 py-2 rounded-lg font-semibold transition-colors ${
              isDark
                ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
            }`}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};


export default MathDisplayModal;
