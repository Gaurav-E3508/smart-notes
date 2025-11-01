import { Mail, Lock, Eye, EyeOff, LogIn, UserPlus, ArrowLeft } from 'lucide-react';
import SocialLoginButtons from './SocialLoginButtons';

function AuthForm({
  authMode,
  isDark,
  formData,
  errors,
  loading,
  showPassword,
  showConfirmPassword,
  handleInputChange,
  handleSubmit,
  togglePasswordVisibility,
  toggleConfirmPasswordVisibility,
  switchAuthMode
}) {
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

      {authMode === 'register' && (
        <button
          onClick={() => switchAuthMode('login')}
          className={`mb-4 p-2 rounded-lg transition-colors duration-200 ${
            isDark
              ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
              : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
          }`}
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
      )}

      <div className="flex justify-center mb-6">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg ${
          authMode === 'login'
            ? isDark
              ? 'bg-gradient-to-br from-sky-500 to-sky-700'
              : 'bg-gradient-to-br from-sky-400 to-sky-600'
            : isDark
              ? 'bg-gradient-to-br from-purple-500 to-purple-700'
              : 'bg-gradient-to-br from-purple-400 to-purple-600'
        }`}>
          {authMode === 'login' ? (
            <LogIn className="w-8 h-8 text-white" />
          ) : (
            <UserPlus className="w-8 h-8 text-white" />
          )}
        </div>
      </div>

      <h1 className={`text-2xl font-bold text-center mb-2 ${
        isDark ? 'text-white' : 'text-gray-900'
      }`}>
        {authMode === 'login' ? 'Sign in to Smart Notes' : 'Create your Smart Notes account'}
      </h1>

      <p className={`text-center mb-8 text-sm leading-relaxed ${
        isDark ? 'text-slate-300' : 'text-gray-500'
      }`}>
        {authMode === 'login'
          ? 'Access your notes and start organizing your thoughts efficiently.'
          : 'Join Smart Notes and start creating intelligent, organized notes today.'
        }
      </p>

      {errors.general && (
        <div className={`mb-4 p-3 rounded-lg text-sm ${
          isDark
            ? 'bg-red-900/30 text-red-300 border border-red-700'
            : 'bg-red-50 text-red-600 border border-red-200'
        }`}>
          {errors.general}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">

        {authMode === 'register' && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                value={formData.firstName}
                onChange={(e) => handleInputChange('firstName', e.target.value)}
                placeholder="First name"
                required
                className={`w-full px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 ${
                  isDark
                    ? 'bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 focus:ring-purple-500 focus:border-transparent'
                    : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:ring-purple-500 focus:border-transparent'
                }`}
              />
            </div>
            <div>
              <input
                type="text"
                value={formData.lastName}
                onChange={(e) => handleInputChange('lastName', e.target.value)}
                placeholder="Last name"
                required
                className={`w-full px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 ${
                  isDark
                    ? 'bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 focus:ring-purple-500 focus:border-transparent'
                    : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:ring-purple-500 focus:border-transparent'
                }`}
              />
            </div>
          </div>
        )}

        <div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Mail className={`h-5 w-5 ${isDark ? 'text-slate-400' : 'text-gray-400'}`} />
            </div>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="Email"
              required
              className={`w-full pl-12 pr-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 ${
                errors.email
                  ? 'border-2 border-red-500'
                  : ''
              } ${
                isDark
                  ? `bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 ${authMode === 'login' ? 'focus:ring-sky-500' : 'focus:ring-purple-500'} focus:border-transparent`
                  : `bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 ${authMode === 'login' ? 'focus:ring-sky-500' : 'focus:ring-purple-500'} focus:border-transparent`
              }`}
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email}</p>
          )}
        </div>

        <div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Lock className={`h-5 w-5 ${isDark ? 'text-slate-400' : 'text-gray-400'}`} />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(e) => handleInputChange('password', e.target.value)}
              placeholder="Password"
              required
              className={`w-full pl-12 pr-12 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 ${
                errors.password
                  ? 'border-2 border-red-500'
                  : ''
              } ${
                isDark
                  ? `bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 ${authMode === 'login' ? 'focus:ring-sky-500' : 'focus:ring-purple-500'} focus:border-transparent`
                  : `bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 ${authMode === 'login' ? 'focus:ring-sky-500' : 'focus:ring-purple-500'} focus:border-transparent`
              }`}
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className={`absolute inset-y-0 right-0 pr-4 flex items-center rounded-r-xl transition-colors duration-200 ${
                isDark ? 'hover:bg-slate-600/50' : 'hover:bg-gray-100'
              }`}
            >
              {showPassword ? (
                <EyeOff className={`h-5 w-5 ${isDark ? 'text-slate-400 hover:text-slate-200' : 'text-gray-400 hover:text-gray-600'}`} />
              ) : (
                <Eye className={`h-5 w-5 ${isDark ? 'text-slate-400 hover:text-slate-200' : 'text-gray-400 hover:text-gray-600'}`} />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-sm text-red-500">{errors.password}</p>
          )}
        </div>

        {authMode === 'register' && (
          <div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className={`h-5 w-5 ${isDark ? 'text-slate-400' : 'text-gray-400'}`} />
              </div>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                placeholder="Confirm password"
                required
                className={`w-full pl-12 pr-12 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 ${
                  errors.confirmPassword
                    ? 'border-2 border-red-500'
                    : ''
                } ${
                  isDark
                    ? 'bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 focus:ring-purple-500 focus:border-transparent'
                    : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:ring-purple-500 focus:border-transparent'
                }`}
              />
              <button
                type="button"
                onClick={toggleConfirmPasswordVisibility}
                className={`absolute inset-y-0 right-0 pr-4 flex items-center rounded-r-xl transition-colors duration-200 ${
                  isDark ? 'hover:bg-slate-600/50' : 'hover:bg-gray-100'
                }`}
              >
                {showConfirmPassword ? (
                  <EyeOff className={`h-5 w-5 ${isDark ? 'text-slate-400 hover:text-slate-200' : 'text-gray-400 hover:text-gray-600'}`} />
                ) : (
                  <Eye className={`h-5 w-5 ${isDark ? 'text-slate-400 hover:text-slate-200' : 'text-gray-400 hover:text-gray-600'}`} />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="mt-1 text-sm text-red-500">{errors.confirmPassword}</p>
            )}
          </div>
        )}

        {authMode === 'register' && (
          <div className="flex items-start space-x-3">
            <div className="flex items-center h-5">
              <input
                id="terms"
                type="checkbox"
                required
                className={`w-4 h-4 rounded border focus:ring-2 focus:ring-offset-2 transition-colors duration-200 ${
                  isDark
                    ? 'bg-slate-700 border-slate-600 text-purple-500 focus:ring-purple-500'
                    : 'bg-white border-gray-300 text-purple-600 focus:ring-purple-500'
                }`}
              />
            </div>
            <label htmlFor="terms" className={`text-sm leading-5 ${
              isDark ? 'text-slate-300' : 'text-gray-600'
            }`}>
              I agree to the{' '}
              <a href="#" className={`font-medium transition-colors duration-200 ${
                isDark
                  ? 'text-purple-400 hover:text-purple-300'
                  : 'text-purple-600 hover:text-purple-500'
              }`}>
                Terms of Service
              </a>
              {' '}and{' '}
              <a href="#" className={`font-medium transition-colors duration-200 ${
                isDark
                  ? 'text-purple-400 hover:text-purple-300'
                  : 'text-purple-600 hover:text-purple-500'
              }`}>
                Privacy Policy
              </a>
            </label>
          </div>
        )}

        <button
  type="submit"
  disabled={loading}
  className={`w-full py-3.5 rounded-xl font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 transform hover:scale-[0.99] active:scale-[0.97] ${
    loading ? 'opacity-50 cursor-not-allowed' : ''
  } ${
    isDark
      ? 'bg-white text-slate-900 hover:bg-gray-100 focus:ring-white'
      : 'bg-gray-900 text-white hover:bg-gray-800 focus:ring-gray-900'
  } mb-5`}   // 👈 Added space (margin-bottom)
>
  {loading
    ? (authMode === 'login' ? 'Signing In...' : 'Creating Account...')
    : (authMode === 'login' ? 'Sign In' : 'Create Account')
  }
</button>

      </form>

     

      

      <div className="text-center">
        <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
          {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => switchAuthMode(authMode === 'login' ? 'register' : 'login')}
            className={`font-semibold transition-colors duration-200 ${
              isDark
                ? `${authMode === 'login' ? 'text-sky-400 hover:text-sky-300' : 'text-purple-400 hover:text-purple-300'}`
                : `${authMode === 'login' ? 'text-sky-600 hover:text-sky-500' : 'text-purple-600 hover:text-purple-500'}`
            }`}
          >
            {authMode === 'login' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>
  );
}

export default AuthForm;
