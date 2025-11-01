import { User } from 'lucide-react';

function WelcomePage({ isDark, formData, handleLogout, switchAuthMode }) {
  return (
    <div className={`transition-all duration-500 transform ${
      isDark
        ? 'bg-slate-800/80 border-slate-700/50'
        : 'bg-white/80 border-white/20'
    } backdrop-blur-sm rounded-3xl p-8 shadow-2xl border`} style={{
      boxShadow: isDark
        ? '0 25px 50px -12px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(148, 163, 184, 0.1), inset 0 1px 0 rgba(148, 163, 184, 0.1)'
        : '0 25px 50px -12px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
    }}>
      <div className="flex justify-center mb-6">
        <div className={`w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg ${
          isDark
            ? 'bg-gradient-to-br from-emerald-500 to-emerald-700'
            : 'bg-gradient-to-br from-emerald-400 to-emerald-600'
        }`}>
          <User className="w-10 h-10 text-white" />
        </div>
      </div>

      <h1 className={`text-3xl font-bold text-center mb-4 ${
        isDark ? 'text-white' : 'text-gray-900'
      }`}>
        Welcome to Smart Notes!
      </h1>

      <p className={`text-center mb-8 text-base leading-relaxed ${
        isDark ? 'text-slate-300' : 'text-gray-500'
      }`}>
        {formData.firstName ? `Hi ${formData.firstName}! ` : 'Hi! '}
        You're successfully logged in. Ready to start creating and managing your smart notes?
      </p>

      <div className={`mb-6 p-4 rounded-xl ${
        isDark ? 'bg-slate-700/50' : 'bg-gray-50'
      }`}>
        <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-gray-600'}`}>
          <strong>Email:</strong> {formData.email}
        </p>
        {formData.firstName && (
          <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-gray-600'}`}>
            <strong>Name:</strong> {formData.firstName} {formData.lastName}
          </p>
        )}
      </div>

      <div className="space-y-4">
        <button
          onClick={handleLogout}
          className={`w-full py-4 rounded-xl font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 transform hover:scale-[0.99] active:scale-[0.97] ${
            isDark
              ? 'bg-white text-slate-900 hover:bg-gray-100 focus:ring-white'
              : 'bg-gray-900 text-white hover:bg-gray-800 focus:ring-gray-900'
          }`}
        >
          Sign Out
        </button>

        <div className="text-center">
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
            Want to create another account?{' '}
            <button
              onClick={() => {
                handleLogout();
                switchAuthMode('register');
              }}
              className={`font-semibold transition-colors duration-200 ${
                isDark
                  ? 'text-emerald-400 hover:text-emerald-300'
                  : 'text-emerald-600 hover:text-emerald-500'
              }`}
            >
              Sign up here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

export default WelcomePage;
