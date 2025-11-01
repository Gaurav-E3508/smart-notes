import React, { useState, useEffect } from 'react';
import axios from 'axios';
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
import MathDisplayModal from './components/MathDisplayModal'; // ✅ ADD THIS IMPORT
import { useApp } from './context/AppContext';
import { THEMES } from './types/canvas';


const API_BASE_URL = 'http://localhost:8080';


const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,
});


apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);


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


// ✅ Whiteboard Content Component - NOW ACCEPTS fileId prop
const WhiteboardContent = ({ fileId }) => {
  const { state, actions } = useApp();
  const { theme, showStylingPanel, showHelpPanel, showImportModal, showMathDisplayModal } = state; // ✅ ADD showMathDisplayModal


  return (
    <div className={`h-screen w-screen overflow-hidden relative ${
      theme === THEMES.DARK ? 'bg-gray-900' : 'bg-gray-100'
    }`}>
      {/* ✅ Canvas now receives fileId */}
      <div 
        className={`absolute inset-0 ${
          showStylingPanel ? (showHelpPanel ? 'right-[50%]' : 'right-80') : 
          showHelpPanel ? 'right-[50%]' : 'right-0'
        } transition-all duration-300`}
      >
        <Canvas fileId={fileId} />
      </div>


      {/* UI Components */}
      <Toolbar />
      <ZoomControls />
      <HelpButtons />
      <StylingPanel />
      <HelpPanel />
      <FileImportModal isOpen={showImportModal} onClose={actions.toggleImportModal} />
      
      {/* ✅ ADD THIS - Math Display Modal */}
      <MathDisplayModal 
        isOpen={showMathDisplayModal}
        onClose={() => actions.toggleMathDisplayModal()}
        theme={theme}
      />

      {/* ✅ ADD THIS - Floating Math Button (Extra Button) */}
      <button
        onClick={() => actions.toggleMathDisplayModal()}
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all"
        title="Open Math Tools (Ctrl+M)"
      >
        <span className="text-lg">📐</span>
        <span className="font-semibold">Math Tools</span>
      </button>
    </div>
  );
};


function AppMain() {
  const [authMode, setAuthMode] = useState('login');
  const [theme, setTheme] = useState('light');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });


  // Dashboard navigation states
  const [currentView, setCurrentView] = useState('files');
  const [selectedFolderId, setSelectedFolderId] = useState(null);
  const [selectedFolderName, setSelectedFolderName] = useState('');
  const [selectedFileId, setSelectedFileId] = useState(null);
  const [selectedFileName, setSelectedFileName] = useState('');


  // Load theme and check token
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) setTheme(savedTheme);
    else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }


    const token = localStorage.getItem('accessToken');
    if (token) verifyToken();
  }, []);


  useEffect(() => {
    const isLoginPage =
      authMode === 'login' || authMode === 'register' || authMode === 'welcome';


    if (isLoginPage) {
      document.documentElement.classList.toggle('dark', theme === 'dark');
    } else {
      document.documentElement.classList.remove('dark');
    }


    localStorage.setItem('theme', theme);
  }, [theme, authMode]);


  const verifyToken = async () => {
    try {
      const response = await apiClient.get('/read_profile');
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


  // Handle folder selection (FilesPage → BoardsPage)
  const handleFileSelect = (folderId, folderName) => {
    console.log('📁 Folder selected:', folderId, folderName);
    setSelectedFolderId(folderId);
    setSelectedFolderName(folderName);
    setCurrentView('boards');
  };


  // Handle file selection (BoardsPage → Whiteboard)
  const handleBoardSelect = (fileId, fileName) => {
    console.log('📝 File selected for whiteboard:', fileId, fileName);
    setSelectedFileId(fileId);
    setSelectedFileName(fileName);
    setCurrentView('whiteboard');
  };


  // Handle back from whiteboard to boards
  const handleBackToBoards = () => {
    console.log('⬅️ Back to files');
    setCurrentView('boards');
    setSelectedFileId(null);
    setSelectedFileName('');
  };


  // Handle back from boards to files
  const handleBackToFiles = () => {
    console.log('⬅️ Back to folders');
    setCurrentView('files');
    setSelectedFolderId(null);
    setSelectedFolderName('');
  };


  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');
  const togglePasswordVisibility = () => setShowPassword(!showPassword);
  const toggleConfirmPasswordVisibility = () =>
    setShowConfirmPassword(!showConfirmPassword);


  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };


  const validateForm = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    if (!formData.email) newErrors.email = 'Email is required';
    else if (!emailRegex.test(formData.email))
      newErrors.email = 'Please enter a valid email';


    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 6)
      newErrors.password = 'Password must be at least 6 characters';


    if (authMode === 'register') {
      if (!formData.confirmPassword)
        newErrors.confirmPassword = 'Please confirm your password';
      else if (formData.password !== formData.confirmPassword)
        newErrors.confirmPassword = 'Passwords do not match';
    }


    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;


    setLoading(true);
    setErrors({});


    try {
      if (authMode === 'login') {
        const response = await apiClient.post('/login', {
          email: formData.email,
          password: formData.password,
        });
        if (response.data.token) {
          localStorage.setItem('accessToken', response.data.token);
          setAuthMode('welcome');
        }
      } else if (authMode === 'register') {
        const response = await apiClient.post('/register', {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
        });
        if (response.data.token) {
          localStorage.setItem('accessToken', response.data.token);
          setAuthMode('welcome');
        } else {
          alert('Registration successful! Please login.');
          switchAuthMode('login');
        }
      }
    } catch (error) {
      setErrors({
        general: error.response?.data?.message || 'An error occurred',
      });
    } finally {
      setLoading(false);
    }
  };


  const handleLogout = async () => {
    try {
      await apiClient.post('/logout');
    } catch {}
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');
    resetForm();
    setAuthMode('login');
    setCurrentView('files');
  };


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


  const switchAuthMode = (mode) => {
    setAuthMode(mode);
    resetForm();
  };


  const isDark = theme === 'dark';


  useEffect(() => {
    if (authMode === 'welcome') {
      const timer = setTimeout(() => {
        setAuthMode('dashboard');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [authMode]);


  const isLoginOrWelcome =
    authMode === 'login' || authMode === 'register' || authMode === 'welcome';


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
      {isLoginOrWelcome && (
        <>
          <div className="fixed top-4 right-4 z-50">
            <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          </div>
          <BackgroundEffects isDark={isDark} />
        </>
      )}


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
              {/* ✅ Pass selectedFileId to WhiteboardContent */}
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
