# Complete Line-by-Line Code Explanation

## Part 1: AuthForm Component

### Import Statements
```javascript
import { Mail, Lock, Eye, EyeOff, LogIn, UserPlus, ArrowLeft } from 'lucide-react';
```
- Imports icon components from the lucide-react library
- `Mail`: Email icon
- `Lock`: Password lock icon
- `Eye / EyeOff`: Show/hide password icons
- `LogIn`: Login mode icon
- `UserPlus`: Registration mode icon
- `ArrowLeft`: Back/go-to-login button icon

```javascript
import SocialLoginButtons from './SocialLoginButtons';
```
- Imports a separate component that handles third-party login (Google, GitHub, etc.)

---

### Function Definition
```javascript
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
```
- Defines the AuthForm functional component
- Uses destructuring to extract props passed from parent (AppMain)
- Each prop represents a piece of state or callback function

---

### Main Container Return
```javascript
return (
  <div className={`transition-all duration-500 transform ${
```
- Opens the JSX return statement
- Main container div holds the entire form
- `className` uses template literals with conditional CSS classes

```javascript
    isDark
      ? 'bg-slate-800/80 border-slate-700/50'
      : 'bg-white/80 border-white/20'
  } backdrop-blur-sm rounded-3xl p-8 shadow-2xl border`}
```
- Ternary operator: if `isDark` is true, apply dark colors; else apply light colors
- `isDark ? darkClasses : lightClasses` pattern repeated throughout
- `bg-slate-800/80`: Dark background with 80% opacity
- `bg-white/80`: Light background with 80% opacity
- `backdrop-blur-sm`: Adds blur effect behind the form
- `rounded-3xl`: Large border radius
- `p-8`: Padding on all sides
- `shadow-2xl`: Large shadow effect
- `border`: Add border

```javascript
  style={{
    boxShadow: isDark
      ? '0 25px 50px -12px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(148, 163, 184, 0.1), inset 0 1px 0 rgba(148, 163, 184, 0.1)'
      : '0 25px 50px -12px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(255, 255, 255, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.3)'
  }}>
```
- Inline styles for custom box shadows (CSS classes can't do this level of detail)
- `boxShadow`: Different shadow values for dark and light modes
- Creates a layered, glassmorphic effect

---

### Back Button (Register Mode Only)
```javascript
{authMode === 'register' && (
  <button
    onClick={() => switchAuthMode('login')}
```
- Conditional rendering: `&&` operator renders only if `authMode === 'register'`
- `onClick={() => switchAuthMode('login')}`: Arrow function that calls switchAuthMode with 'login'
- When clicked, switches form from register to login

```javascript
    className={`mb-4 p-2 rounded-lg transition-colors duration-200 ${
      isDark
        ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
        : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
    }`}
  >
    <ArrowLeft className="w-5 h-5" />
  </button>
)}
```
- `mb-4`: Margin bottom (spacing)
- `p-2`: Padding inside button
- `transition-colors`: Smooth color animation on hover
- `duration-200`: Animation takes 200ms
- Dark mode: Light gray text that gets lighter on hover with subtle background
- Light mode: Gray text that gets darker on hover with light gray background
- `<ArrowLeft />`: Renders the back arrow icon with specified width/height

---

### Icon Section
```javascript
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
```
- `flex justify-center`: Centers the inner div horizontally
- `mb-6`: Margin bottom for spacing below this section
- Inner div dimensions: `w-16 h-16` (64px × 64px)
- `rounded-2xl`: Large rounded corners
- `flex items-center justify-center`: Centers content inside
- `shadow-lg`: Large shadow
- Nested ternary: 4 possible gradient backgrounds:
  - Login + Dark: Blue gradient (sky-500 to sky-700)
  - Login + Light: Lighter blue gradient (sky-400 to sky-600)
  - Register + Dark: Purple gradient (purple-500 to purple-700)
  - Register + Light: Lighter purple gradient (purple-400 to purple-600)

```javascript
    {authMode === 'login' ? (
      <LogIn className="w-8 h-8 text-white" />
    ) : (
      <UserPlus className="w-8 h-8 text-white" />
    )}
  </div>
</div>
```
- Ternary: Show `LogIn` icon if login mode, else show `UserPlus` icon
- Both icons are 8×8 (32px) with white color

---

### Heading
```javascript
<h1 className={`text-2xl font-bold text-center mb-2 ${
  isDark ? 'text-white' : 'text-gray-900'
}`}>
  {authMode === 'login' ? 'Sign in to Smart Notes' : 'Create your Smart Notes account'}
</h1>
```
- `text-2xl`: Large heading size
- `font-bold`: Bold weight
- `text-center`: Centered text
- `mb-2`: Small margin bottom
- Text color: White in dark mode, dark gray in light mode
- Heading content changes based on `authMode`

---

### Subtitle
```javascript
<p className={`text-center mb-8 text-sm leading-relaxed ${
  isDark ? 'text-slate-300' : 'text-gray-500'
}`}>
  {authMode === 'login'
    ? 'Access your notes and start organizing your thoughts efficiently.'
    : 'Join Smart Notes and start creating intelligent, organized notes today.'
  }
</p>
```
- `text-center`: Centered text
- `mb-8`: Larger margin bottom
- `text-sm`: Smaller text size
- `leading-relaxed`: More line spacing
- Text color: Light gray in dark mode, medium gray in light mode
- Different subtitle text for each mode

---

### General Error Display
```javascript
{errors.general && (
  <div className={`mb-4 p-3 rounded-lg text-sm ${
    isDark
      ? 'bg-red-900/30 text-red-300 border border-red-700'
      : 'bg-red-50 text-red-600 border border-red-200'
  }`}>
    {errors.general}
  </div>
)}
```
- Conditional rendering: Show only if `errors.general` exists
- `mb-4`: Margin bottom
- `p-3`: Padding inside alert
- `rounded-lg`: Slightly rounded corners
- `text-sm`: Small text
- Dark mode: Dark red background with light red text and darker red border
- Light mode: Light red background with darker red text and red border
- Displays the error message text

---

### Form Element
```javascript
<form onSubmit={handleSubmit} className="space-y-6">
```
- `<form>` element wraps all form fields
- `onSubmit={handleSubmit}`: Calls handleSubmit function when form is submitted (Enter key or button click)
- `className="space-y-6"`: Adds vertical spacing (6 units) between child elements

---

### Registration-Only Name Fields
```javascript
{authMode === 'register' && (
  <div className="grid grid-cols-2 gap-4">
```
- Conditional rendering: Only shows when in register mode
- `grid grid-cols-2`: Creates 2-column grid layout
- `gap-4`: Spacing between columns (16px)

```javascript
    <div>
      <input
        type="text"
        value={formData.firstName}
        onChange={(e) => handleInputChange('firstName', e.target.value)}
        placeholder="First name"
        required
```
- `type="text"`: Text input field
- `value={formData.firstName}`: Controlled input - displays value from state
- `onChange={(e) => handleInputChange('firstName', e.target.value)}`: 
  - `e.target.value` gets the typed text
  - Passes field name ('firstName') and value to handleInputChange
  - This updates the form data in parent component
- `placeholder="First name"`: Placeholder text shown when empty
- `required`: HTML5 validation - form won't submit if empty

```javascript
        className={`w-full px-4 py-3.5 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 ${
          isDark
            ? 'bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 focus:ring-purple-500 focus:border-transparent'
            : 'bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:ring-purple-500 focus:border-transparent'
        }`}
      />
    </div>
```
- `w-full`: Takes full width of container
- `px-4`: Horizontal padding (left/right)
- `py-3.5`: Vertical padding (top/bottom)
- `rounded-xl`: Medium rounded corners
- `focus:outline-none`: Remove default browser outline on focus
- `focus:ring-2`: Add custom focus ring (2px wide)
- `focus:ring-offset-2`: Add space between input and ring
- `transition-all duration-200`: Smooth animation for 200ms
- Dark mode styling: Dark background, light text, purple ring on focus
- Light mode styling: Light background, dark text, purple ring on focus

```javascript
    <div>
      <input
        type="text"
        value={formData.lastName}
        onChange={(e) => handleInputChange('lastName', e.target.value)}
        placeholder="Last name"
        required
        className={...} // Same styling as firstName
      />
    </div>
  </div>
)}
```
- Same structure for last name field
- Different field name in handleInputChange ('lastName')

---

### Email Field
```javascript
<div>
  <div className="relative">
```
- Outer div for spacing
- Inner div with `relative` positioning (parent for absolutely positioned icon)

```javascript
    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
      <Mail className={`h-5 w-5 ${isDark ? 'text-slate-400' : 'text-gray-400'}`} />
    </div>
```
- `absolute`: Positioned absolutely within the relative parent
- `inset-y-0`: Stretches to full height (top: 0, bottom: 0)
- `left-0`: Aligned to left edge
- `pl-4`: Padding left to offset icon from edge
- `flex items-center`: Vertically centers the icon
- `pointer-events-none`: Icon doesn't capture clicks (click goes to input behind it)
- Mail icon with conditional color (gray in both modes)

```javascript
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
```
- `type="email"`: HTML5 email validation
- `value={formData.email}`: Controlled by state
- `onChange`: Updates email field in formData
- `placeholder="Email"`
- `required`: Must not be empty
- `pl-12`: Extra left padding to make room for icon
- `pr-4`: Right padding for text
- `py-3.5`: Vertical padding
- `rounded-xl`: Rounded corners
- Focus styling: Remove outline, add ring
- Conditional error styling: If `errors.email` exists, add 2px red border

```javascript
        isDark
          ? `bg-slate-700/50 border border-slate-600 text-white placeholder-slate-400 ${authMode === 'login' ? 'focus:ring-sky-500' : 'focus:ring-purple-500'} focus:border-transparent`
          : `bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 ${authMode === 'login' ? 'focus:ring-sky-500' : 'focus:ring-purple-500'} focus:border-transparent`
      }`}
    />
```
- Dark mode: Dark background, light text
- Light mode: Light background, dark text
- Focus ring color depends on mode:
  - Login: Sky (light blue) ring
  - Register: Purple ring
- `focus:border-transparent`: Hide border on focus

```javascript
  </div>
  {errors.email && (
    <p className="mt-1 text-sm text-red-500">{errors.email}</p>
  )}
</div>
```
- Conditional error message display
- Only renders if `errors.email` exists
- `mt-1`: Small margin top for spacing
- `text-sm`: Small text
- `text-red-500`: Red color
- Shows the error message text

---

### Password Field
```javascript
<div>
  <div className="relative">
    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
      <Lock className={`h-5 w-5 ${isDark ? 'text-slate-400' : 'text-gray-400'}`} />
    </div>
```
- Same structure as email field
- Lock icon instead of mail icon

```javascript
    <input
      type={showPassword ? 'text' : 'password'}
      value={formData.password}
      onChange={(e) => handleInputChange('password', e.target.value)}
      placeholder="Password"
      required
```
- `type={showPassword ? 'text' : 'password'}`:
  - If `showPassword` is true, type is 'text' (shows characters)
  - If false, type is 'password' (shows dots)
- `value={formData.password}`: Controlled input
- `onChange`: Updates password in formData
- `required`: Must not be empty

```javascript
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
```
- `pr-12`: Extra right padding for eye toggle button
- Same styling pattern as email field
- Same color logic for different modes
- Shows red border if `errors.password` exists

```javascript
    <button
      type="button"
      onClick={togglePasswordVisibility}
      className={`absolute inset-y-0 right-0 pr-4 flex items-center rounded-r-xl transition-colors duration-200 ${
        isDark ? 'hover:bg-slate-600/50' : 'hover:bg-gray-100'
      }`}
    >
```
- `type="button"`: Doesn't submit form (form submission is on submit button)
- `onClick={togglePasswordVisibility}`: Toggles `showPassword` state
- `absolute`: Positioned absolutely on right side of input
- `inset-y-0 right-0`: Full height, aligned to right
- `pr-4`: Right padding
- `flex items-center`: Centers icon vertically
- `rounded-r-xl`: Rounds right corners
- `transition-colors`: Smooth color change on hover
- Hover background: Subtle dark in dark mode, light gray in light mode

```javascript
      {showPassword ? (
        <EyeOff className={`h-5 w-5 ${isDark ? 'text-slate-400 hover:text-slate-200' : 'text-gray-400 hover:text-gray-600'}`} />
      ) : (
        <Eye className={`h-5 w-5 ${isDark ? 'text-slate-400 hover:text-slate-200' : 'text-gray-400 hover:text-gray-600'}`} />
      )}
    </button>
```
- Conditional icon based on `showPassword`:
  - If true (password visible), show `EyeOff` icon (indicates you can hide it)
  - If false (password hidden), show `Eye` icon (indicates you can show it)
- Icon color changes on hover: Lighter in both modes

```javascript
  </div>
  {errors.password && (
    <p className="mt-1 text-sm text-red-500">{errors.password}</p>
  )}
</div>
```
- Conditional error message for password field

---

### Confirm Password Field (Register Mode Only)
```javascript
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
```
- Conditional rendering: Only in register mode
- Same structure as password field
- Uses `showConfirmPassword` for toggling visibility
- `type={showConfirmPassword ? 'text' : 'password'}`: Toggles based on separate state
- `onChange` updates confirmPassword in formData

```javascript
        className={...similar to password field...}
      />
      <button
        type="button"
        onClick={toggleConfirmPasswordVisibility}
        className={...similar to password toggle...}
      >
        {showConfirmPassword ? (
          <EyeOff className={...} />
        ) : (
          <Eye className={...} />
        )}
      </button>
    </div>
    {errors.confirmPassword && (
      <p className="mt-1 text-sm text-red-500">{errors.confirmPassword}</p>
    )}
  </div>
)}
```
- Same structure as password field
- Uses `toggleConfirmPasswordVisibility` for toggling
- Separate icon state controlled by `showConfirmPassword`
- Error message for confirm password mismatch

---

### Terms Checkbox (Register Mode Only)
```javascript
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
```
- Conditional rendering: Only in register mode
- `flex items-start space-x-3`: Flexbox with spacing between checkbox and label
- `id="terms"`: Links checkbox to label via htmlFor
- `type="checkbox"`: Checkbox input
- `required`: Must be checked to submit
- `w-4 h-4`: Small checkbox (16×16px)
- `rounded`: Slightly rounded corners
- Dark mode: Dark background, purple checkmark
- Light mode: White background, purple checkmark

```javascript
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
```
- `<label htmlFor="terms">`: Accessible label linked to checkbox
- `text-sm`: Small text
- `leading-5`: Line height
- Text color varies by theme
- Two links: Terms of Service and Privacy Policy
- `{' '}`: Adds space in JSX (spaces between inline elements)
- `href="#"`: Placeholder link (not connected to actual pages)
- Links have different colors: Purple in both modes, lighter purple on hover
- `font-medium`: Medium font weight for links

---

### Submit Button
```javascript
<button
  type="submit"
  disabled={loading}
  className={`w-full py-3.5 rounded-xl font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200 transform hover:scale-[0.99] active:scale-[0.97] ${
    loading
      ? 'opacity-50 cursor-not-allowed'
      : ''
  } ${
    isDark
      ? 'bg-white text-slate-900 hover:bg-gray-100 focus:ring-white'
      : 'bg-gray-900 text-white hover:bg-gray-800 focus:ring-gray-900'
  }`}
>
```
- `type="submit"`: Submits the form when clicked
- `disabled={loading}`: Button is disabled (grayed out) while API request is running
- `w-full`: Takes full width
- `py-3.5`: Vertical padding
- `rounded-xl`: Rounded corners
- `font-semibold`: Semi-bold weight
- `focus:outline-none focus:ring-2 focus:ring-offset-2`: Focus styling
- `transition-all`: Smooth animation for all properties
- `duration-200`: 200ms animation
- `transform`: Enables CSS transforms
- `hover:scale-[0.99]`: Shrinks to 99% size on hover
- `active:scale-[0.97]`: Shrinks to 97% on click
- If loading: `opacity-50` (50% transparent), `cursor-not-allowed` (not-allowed cursor)
- Dark mode: White background, dark text, gray hover, white focus ring
- Light mode: Dark background, white text, darker hover, dark focus ring

```javascript
  {loading
    ? (authMode === 'login' ? 'Signing In...' : 'Creating Account...')
    : (authMode === 'login' ? 'Sign In' : 'Create Account')
  }
</button>
```
- Conditional button text:
  - If loading: Shows "Signing In..." or "Creating Account..."
  - If not loading: Shows "Sign In" or "Create Account"
  - Text depends on `authMode`

---

### Social Login Divider
```javascript
<div className="my-6 flex items-center">
  <div className={`flex-1 border-t ${isDark ? 'border-slate-600' : 'border-gray-200'}`}></div>
  <span className={`px-4 text-sm ${
    isDark
      ? 'text-slate-400'
      : 'text-gray-500'
  }`}>
    Or {authMode === 'login' ? 'sign in' : 'sign up'} with
  </span>
  <div className={`flex-1 border-t ${isDark ? 'border-slate-600' : 'border-gray-200'}`}></div>
</div>
```
- `my-6`: Vertical margin (top and bottom)
- `flex items-center`: Flexbox with centered items
- Two horizontal line dividers: `flex-1` takes equal space, `border-t` adds top border
- Border color: Dark gray in dark mode, light gray in light mode
- `<span>`: Center text between lines
- `px-4`: Horizontal padding
- `text-sm`: Small text
- Text changes based on mode

```javascript
<SocialLoginButtons isDark={isDark} />
```
- Renders social login component
- Passes `isDark` prop for theme consistency

---

### Mode Switch Prompt
```javascript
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
```
- `text-center`: Centered text
- `text-sm`: Small text
- Text color: Light gray in dark mode, medium gray in light mode
- Prompt text changes based on mode
- Button inside paragraph:
  - `onClick={() => switchAuthMode(authMode === 'login' ? 'register' : 'login')}`:
    - If currently in login, switch to register
    - If currently in register, switch to login
  - `font-semibold`: Semi-bold weight
  - `transition-colors`: Smooth color change
  - Color depends on both theme and mode:
    - Login in dark mode: Sky blue (light blue), lighter on hover
    - Login in light mode: Darker sky blue, lighter on hover
    - Register in dark mode: Purple, lighter on hover
    - Register in light mode: Darker purple, lighter on hover
  - Button text: "Sign up" if login mode, "Sign in" if register mode

```javascript
    </div>
  );
}

export default AuthForm;
```
- Closing tags for main div
- Close component function
- Export component as default

---

## Part 2: AppMain Component (App.jsx)

### Import Statements
```javascript
import React, { useState, useEffect } from 'react';
```
- Imports React library
- `useState`: Hook for managing state
- `useEffect`: Hook for side effects (API calls, timers, etc.)

```javascript
import axios from 'axios';
```
- Imports axios for making HTTP requests

```javascript
import ThemeToggle from './components/ThemeToggle';
import BackgroundEffects from './components/BackgroundEffects';
import WelcomePage from './components/WelcomePage';
import AuthForm from './components/AuthForm';
import FilesPage from './components/FilesPage';
import BoardsPage from './components/BoardsPage';
import { AppProvider } from './context/AppContext';
import Canvas from './components/Canvas';
import Toolbar from './components/Toolbar';
import ZoomControls from './components/ZoomControls';
import StylingPanel from './components/StylingPanel';
import HelpPanel from './components/HelpPanel';
import HelpButtons from './components/HelpButtons';
import FileImportModal from './components/FileImportModal';
import { useApp } from './context/AppContext';
import { THEMES } from './types/canvas';
```
- Imports various components used throughout the app
- Imports context for managing whiteboard state
- Imports theme constants

---

### API Client Setup
```javascript
const API_BASE_URL = 'http://localhost:8080';
```
- Defines backend API base URL

```javascript
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});
```
- Creates axios instance with configuration
- `baseURL`: All requests start with this URL
- `headers`: Sends JSON content type
- `withCredentials: true`: Sends cookies with requests

---

### Request Interceptor
```javascript
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);
```
- Intercepts every request before sending
- Gets stored authentication token from localStorage
- If token exists, adds it to request headers as `Authorization: Bearer {token}`
- Returns modified config
- If there's an error, rejects the promise

---

### Response Interceptor
```javascript
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);
```
- Intercepts every response
- If successful, returns response unchanged
- If error occurs:
  - Checks if error status is 401 (Unauthorized)
  - If 401: User's token is invalid/expired
    - Clears stored token and user data
    - Redirects to home page (`window.location.href = '/'`)
  - Rejects the promise with error

---

### WhiteboardContent Component
```javascript
const WhiteboardContent = ({ fileId }) => {
```
- Functional component that wraps whiteboard UI
- Accepts `fileId` prop (which file is currently being edited)

```javascript
  const { state, actions } = useApp();
  const { theme, showStylingPanel, showHelpPanel, showImportModal } = state;
```
- Uses `useApp` hook to get context state and actions
- Destructures specific state properties:
  - `theme`: Current theme (light/dark)
  - `showStylingPanel`: If styling panel is visible
  - `showHelpPanel`: If help panel is visible
  - `showImportModal`: If import modal is open

```javascript
  return (
    <div className={`h-screen w-screen overflow-hidden relative ${
      theme === THEMES.DARK ? 'bg-gray-900' : 'bg-gray-100'
    }`}>
```
- Main container for whiteboard
- `h-screen w-screen`: Full screen height and width
- `overflow-hidden`: Hide scrollbars
- `relative`: For positioning child elements
- Background color depends on theme

```javascript
      <div 
        className={`absolute inset-0 ${
          showStylingPanel ? (showHelpPanel ? 'right-[50%]' : 'right-80') : 
          showHelpPanel ? 'right-[50%]' : 'right-0'
        } transition-all duration-300`}
      >
        <Canvas fileId={fileId} />
      </div>
```
- Canvas container that adjusts width based on open panels
- `absolute inset-0`: Fills entire parent
- Dynamic right positioning:
  - If both panels open: `right-[50%]` (takes half screen)
  - If only styling panel: `right-80` (takes 80 units, ~320px)
  - If only help panel: `right-[50%]` (takes half screen)
  - If neither: `right-0` (takes full screen)
- `transition-all duration-300`: Smooth animation on width change
- Passes `fileId` to Canvas component

```javascript
      <Toolbar />
      <ZoomControls />
      <HelpButtons />
      <StylingPanel />
      <HelpPanel />
      <FileImportModal isOpen={showImportModal} onClose={actions.toggleImportModal} />
    </div>
  );
};
```
- Renders all UI components on top of canvas
- `FileImportModal`: Takes `isOpen` state and `onClose` callback

---

### AppMain Function
```javascript
function AppMain() {
  const [authMode, setAuthMode] = useState('login');
```
- Starts with user in 'login' mode

```javascript
  const [theme, setTheme] = useState('light');
```
- Theme state starts as 'light'

```javascript
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
```
- Tracks if password fields should show text or dots

```javascript
  const [loading, setLoading] = useState(false);
```
- Tracks if API request is in progress

```javascript
  const [errors, setErrors] = useState({});
```
- Stores validation and API errors

```javascript
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
```
- Tracks all form input values

```javascript
  // Dashboard navigation states
  const [currentView, setCurrentView] = useState('files');
  const [selectedFolderId, setSelectedFolderId] = useState(null);
  const [selectedFolderName, setSelectedFolderName] = useState('');
  const [selectedFileId, setSelectedFileId] = useState(null);
  const [selectedFileName, setSelectedFileName] = useState('');
```
- Tracks which dashboard view is active and selected items
- `currentView`: 'files', 'boards', or 'whiteboard'

---

### Load Theme and Check Token (First useEffect)
```javascript
useEffect(() => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) setTheme(savedTheme);
```
- On component mount, gets saved theme from localStorage
- If found, sets it as current theme

```javascript
  else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    setTheme('dark');
  }
```
- If no saved theme, checks system preference
- `window.matchMedia('(prefers-color-scheme: dark)').matches`:
  - True if user's system is set to dark mode
  - If true, sets app theme to dark

```javascript
  const token = localStorage.getItem('accessToken');
  if (token) verifyToken();
}, []);
```
- Gets authentication token from localStorage
- If token exists, verifies it's still valid by calling `verifyToken()`
- Empty dependency array `[]` means this runs only once on mount

---

### Theme Update useEffect
```javascript
useEffect(() => {
  const isLoginPage =
    authMode === 'login' || authMode === 'register' || authMode === 'welcome';
```
- Checks if currently on login/registration pages

```javascript
  if (isLoginPage) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
```
- If on login pages: Toggles 'dark' class on HTML element based on theme
- If on dashboard: Removes 'dark' class
- This applies theme to entire document

```javascript
  localStorage.setItem('theme', theme);
}, [theme, authMode]);
```
- Saves theme to localStorage whenever it changes
- Dependency array `[theme, authMode]`: Runs when either changes

---

### Verify Token Function
```javascript
const verifyToken = async () => {
  try {
    const response = await apiClient.get('/read_profile');
```
- Makes API call to get user profile
- Verifies token is valid

```javascript
    if (response.data) {
      setAuthMode('welcome');
      setFormData((prev) => ({
        ...prev,
        firstName: response.data.firstName || '',
        email: response.data.email || '',
      }));
    }
  } catch {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
  }
};
```
- If profile fetch succeeds:
  - Changes mode to 'welcome' (shows greeting screen)
  - Updates formData with user's first name and email
  - `(prev) => ({ ...prev, ...new values })`: Spreads previous values and updates only firstName/email
- If fetch fails (token invalid):
  - Clears stored token and user data
  - User will see login screen

---

### Folder Selection Handler
```javascript
const handleFileSelect = (folderId, folderName) => {
  console.log('📁 Folder selected:', folderId, folderName);
```
- Called when user selects a folder from FilesPage
- Logs folder selection for debugging

```javascript
  setSelectedFolderId(folderId);
  setSelectedFolderName(folderName);
  setCurrentView('boards');
};
```
- Saves folder info in state
- Changes view to 'boards' (shows files in that folder)

---

### File Selection Handler
```javascript
const handleBoardSelect = (fileId, fileName) => {
  console.log('📝 File selected for whiteboard:', fileId, fileName);
  setSelectedFileId(fileId);
  setSelectedFileName(fileName);
  setCurrentView('whiteboard');
};
```
- Called when user selects a file from BoardsPage
- Saves file info in state
- Changes view to 'whiteboard' (opens the drawing canvas)

---

### Back Navigation Handlers
```javascript
const handleBackToBoards = () => {
  console.log('⬅️ Back to files');
  setCurrentView('boards');
  setSelectedFileId(null);
  setSelectedFileName('');
};
```
- Called when user clicks back button on whiteboard
- Returns to boards view (list of files)
- Clears selected file info

```javascript
const handleBackToFiles = () => {
  console.log('⬅️ Back to folders');
  setCurrentView('files');
  setSelectedFolderId(null);
  setSelectedFolderName('');
};
```
- Called when user clicks back button on boards
- Returns to files view (list of folders)
- Clears selected folder info

---

### Toggle Functions
```javascript
const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');
```
- Toggles between light and dark mode

```javascript
const togglePasswordVisibility = () => setShowPassword(!showPassword);
const toggleConfirmPasswordVisibility = () =>
  setShowConfirmPassword(!showConfirmPassword);
```
- Toggle visibility of password fields

---

### Handle Input Change
```javascript
const handleInputChange = (field, value) => {
  setFormData((prev) => ({ ...prev, [field]: value }));
```
- Updates form data for a specific field
- `[field]`: Dynamic key based on field name
- Keeps other fields unchanged using spread operator

```javascript
  if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
};
```
- Clears error for that field when user starts typing
- User sees error disappear immediately

---

### Form Validation
```javascript
const validateForm = () => {
  const newErrors = {};
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
```
- Creates empty errors object
- Email regex pattern: `[^\s@]+@[^\s@]+\.[^\s@]+`
  - `[^\s@]+`: One or more non-whitespace, non-@ characters
  - `@`: Literal @ symbol
  - `[^\s@]+`: More non-whitespace, non-@ characters
  - `\.`: Literal dot
  - `[^\s@]+`: Domain extension (com, org, etc.)

```javascript
  if (!formData.email) newErrors.email = 'Email is required';
  else if (!emailRegex.test(formData.email))
    newErrors.email = 'Please enter a valid email';
```
- If email is empty, set error message
- Else if email doesn't match regex, set error message

```javascript
  if (!formData.password) newErrors.password = 'Password is required';
  else if (formData.password.length < 6)
    newErrors.password = 'Password must be at least 6 characters';
```
- If password empty, set error
- Else if password less than 6 characters, set error

```javascript
  if (authMode === 'register') {
    if (!formData.confirmPassword)
      newErrors.confirmPassword = 'Please confirm your password';
    else if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match';
  }
```
- In registration mode, add extra validation:
  - Confirm password can't be empty
  - Confirm password must match password

```javascript
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};
```
- Sets all errors in state
- Returns true if no errors, false if errors exist

---

### Handle Submit
```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
```
- `e.preventDefault()`: Stops form from reloading page

```javascript
  if (!validateForm()) return;
```
- Validates form
- If validation fails, stops execution

```javascript
  setLoading(true);
  setErrors({});
```
- Sets loading to true (disables submit button, shows "Signing In...")
- Clears all previous errors

```javascript
  try {
    if (authMode === 'login') {
      const response = await apiClient.post('/login', {
        email: formData.email,
        password: formData.password,
      });
```
- In login mode, sends email and password to backend
- `await`: Waits for response before continuing

```javascript
      if (response.data.token) {
        localStorage.setItem('accessToken', response.data.token);
        setAuthMode('welcome');
      }
    } else if (authMode === 'register') {
```
- If response includes a token:
  - Stores token in localStorage
  - Changes to welcome mode (greeting screen)
- If in register mode, continue:

```javascript
      const response = await apiClient.post('/register', {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password,
      });
```
- Sends all user info to backend

```javascript
      if (response.data.token) {
        localStorage.setItem('accessToken', response.data.token);
        setAuthMode('welcome');
      } else {
        alert('Registration successful! Please login.');
        switchAuthMode('login');
      }
```
- If response has token: Store it and go to welcome
- Else: Show alert and return to login mode

```javascript
    }
  } catch (error) {
    setErrors({
      general: error.response?.data?.message || 'An error occurred',
    });
  } finally {
    setLoading(false);
  }
};
```
- If any error occurs:
  - Gets error message from response (or generic message)
  - Sets it as general error
- Finally block always runs:
  - Sets loading to false (re-enables button)

---

### Handle Logout
```javascript
const handleLogout = async () => {
  try {
    await apiClient.post('/logout');
  } catch {}
```
- Tries to notify backend of logout
- If fails, catches error but continues (no error handling needed)

```javascript
  localStorage.removeItem('accessToken');
  localStorage.removeItem('user');
  resetForm();
  setAuthMode('login');
  setCurrentView('files');
};
```
- Clears token and user data from localStorage
- Resets form to empty state
- Returns to login view

---

### Reset Form
```javascript
const resetForm = () => {
  setFormData({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  setShowPassword(false);
  setShowConfirmPassword(false);
  setErrors({});
};
```
- Clears all form fields
- Hides password visibility toggles
- Clears all error messages

---

### Switch Auth Mode
```javascript
const switchAuthMode = (mode) => {
  setAuthMode(mode);
  resetForm();
};
```
- Changes authentication mode
- Resets form to prevent data bleeding between modes

---

### Theme Variable
```javascript
const isDark = theme === 'dark';
```
- Shorthand boolean: true if theme is 'dark', false otherwise
- Used to decide which CSS classes to apply

---

### Welcome Page Timer (useEffect)
```javascript
useEffect(() => {
  if (authMode === 'welcome') {
    const timer = setTimeout(() => {
      setAuthMode('dashboard');
    }, 2000);
```
- If user is on welcome page:
  - Sets a timer for 2 seconds
  - After 2 seconds, changes to dashboard view
  - Automatically takes user to their notes/files after greeting

```javascript
    return () => clearTimeout(timer);
  }
}, [authMode]);
```
- Cleanup: Clears timeout if component unmounts or authMode changes
- Dependency `[authMode]`: Re-runs when authMode changes

---

### Login Status Check
```javascript
const isLoginOrWelcome =
  authMode === 'login' || authMode === 'register' || authMode === 'welcome';
```
- Boolean: true if on any auth page, false if on dashboard

---

### Main Render
```javascript
return (
  <div
    className={`relative min-h-screen flex items-center justify-center w-full transition-colors duration-300 ${
      isLoginOrWelcome
        ? theme === 'dark'
          ? 'bg-gray-900'
          : 'bg-white'
        : 'bg-gray-50'
    }`}
  >
```
- Main app container
- `relative`: For positioning
- `min-h-screen`: At least full screen height
- `flex items-center justify-center`: Centers content
- `w-full`: Full width
- Background color depends on page type and theme:
  - On auth pages + dark mode: Dark gray background
  - On auth pages + light mode: White background
  - On dashboard: Light gray background

```javascript
    {isLoginOrWelcome && (
      <>
        <div className="fixed top-4 right-4 z-50">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>
        <BackgroundEffects isDark={isDark} />
      </>
    )}
```
- Fragment `<>`: Groups multiple elements without adding DOM node
- On auth pages only, shows:
  - Theme toggle button (fixed top-right)
  - Background effects (animations/decorations)

```javascript
    {isLoginOrWelcome ? (
      <div className="relative z-10 w-full max-w-md p-4">
        {authMode === 'login' || authMode === 'register' ? (
          <AuthForm
            authMode={authMode}
            isDark={isDark}
            formData={formData}
            errors={errors}
            loading={loading}
            showPassword={showPassword}
            showConfirmPassword={showConfirmPassword}
            handleInputChange={handleInputChange}
            handleSubmit={handleSubmit}
            togglePasswordVisibility={togglePasswordVisibility}
            toggleConfirmPasswordVisibility={toggleConfirmPasswordVisibility}
            switchAuthMode={switchAuthMode}
          />
        ) : authMode === 'welcome' ? (
          <WelcomePage
            isDark={isDark}
            formData={formData}
            handleLogout={handleLogout}
          />
        ) : null}
      </div>
```
- If on auth pages:
  - Container with `relative z-10` (on top of background effects)
  - `w-full max-w-md p-4`: Full width, max 448px, with padding
  - If in login/register mode: Show AuthForm with all props
  - If in welcome mode: Show WelcomePage (greeting screen)
  - Else: Show nothing

```javascript
    ) : (
      <div className="w-full min-h-screen">
        {currentView === 'files' ? (
          <FilesPage 
            onFileSelect={handleFileSelect} 
            handleLogout={handleLogout} 
          />
        ) : currentView === 'boards' ? (
          <BoardsPage
            folderId={selectedFolderId}
            folderName={selectedFolderName}
            onBack={handleBackToFiles}
            handleLogout={handleLogout}
            onFileSelect={handleBoardSelect}
          />
        ) : currentView === 'whiteboard' ? (
          <AppProvider>
            <WhiteboardContent fileId={selectedFileId} />
            <button 
              onClick={handleBackToBoards}
              className="absolute top-4 left-4 z-50 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
            >
              ⬅️ Back
            </button>
          </AppProvider>
        ) : null}
      </div>
    )}
  </div>
);
}

function App() {
  return <AppMain />;
}

export default App;
```
- If NOT on auth pages (on dashboard):
  - Full width, full height container
  - If viewing files: Show FilesPage (list of folders)
  - If viewing boards: Show BoardsPage (list of files in folder)
  - If viewing whiteboard:
    - Wrap in AppProvider (provides context to components)
    - Show WhiteboardContent with fileId
    - Show back button (top-left, red color)
  - Else: Show nothing
- App component simply returns AppMain
- Export App as default

---

## Summary

This code implements a complete authentication and dashboard flow:

1. **AuthForm**: Reusable component for login/registration with all validation UI
2. **AppMain**: Main app logic handling:
   - Authentication flow (login, register, verification)
   - Theme management
   - View/navigation between pages
   - Token management and API interceptors
3. **Controlled Components**: All form inputs are controlled by React state
4. **Error Handling**: Validation errors show immediately, API errors displayed
5. **Loading States**: Buttons disabled while API requests run
6. **Navigation**: Smooth transitions between auth pages and dashboard
