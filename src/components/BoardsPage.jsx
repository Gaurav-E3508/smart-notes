import React, { useState, useEffect } from 'react';
import { BookOpen, Heart, Edit3, Plus, LogOut, ArrowLeft, Trash2 } from 'lucide-react';
import { fileAPI } from '../services/api';

function BoardsPage({ folderId, folderName, onBack, handleLogout, onFileSelect }) {
  const [files, setFiles] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [newFileName, setNewFileName] = useState('');
  const [menuOpenId, setMenuOpenId] = useState(null);
  const [activeView, setActiveView] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (folderId) loadFiles();
  }, [folderId]);

  useEffect(() => {
    const handleResize = () => setMenuOpenId(null);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const loadFiles = async () => {
    try {
      const response = await fileAPI.getByFolder(folderId);
      setFiles(response.data);
    } catch (error) {
      alert('Failed to load files: ' + (error.response?.data?.message || error.message));
    }
  };

  const createFile = async () => {
    if (newFileName.trim() === '') {
      alert('Please enter a file name');
      return;
    }
    if (!folderId) {
      alert('Error: No folder selected!');
      return;
    }
    setLoading(true);
    try {
      const response = await fileAPI.create(folderId, newFileName.trim(), false);
      setShowModal(false);
      setNewFileName('');
      setFiles([...files, response.data]);
      setTimeout(() => {
        loadFiles();
      }, 500);
    } catch (error) {
      alert('Failed to create file: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const deleteFile = async (fileId, fileName) => {
    if (!window.confirm(`Delete "${fileName}"?`)) return;
    try {
      await fileAPI.delete(fileId);
      setFiles(files.filter(f => f.id !== fileId));
      setTimeout(() => {
        loadFiles();
      }, 500);
    } catch (error) {
      alert('Failed to delete file: ' + (error.response?.data?.message || error.message));
    }
  };

  const toggleFavorite = async (fileId) => {
    try {
      await fileAPI.toggleFavorite(fileId);
      loadFiles();
    } catch (error) {
      alert('Failed to toggle favorite: ' + (error.response?.data?.message || error.message));
    }
  };

  const getDisplayedFiles = () => {
    let filtered =
      activeView === 'favorites'
        ? files.filter(f => f.isFavorite)
        : files;

    if (searchQuery.trim() !== '') {
      const query = searchQuery.trim().toLowerCase();
      filtered = filtered.filter(f =>
        f.name.toLowerCase().startsWith(query)
      );
    }
    return filtered;
  };

  return (
    <div className="min-h-screen w-full bg-black flex flex-col sm:flex-row">
      {/* Sidebar */}
      <aside className="sm:flex flex-col sm:w-64 bg-gray-900 p-0 sm:p-6 sm:fixed sm:inset-y-0 sm:left-0 sm:h-screen w-full">
        <div className="hidden sm:flex flex-col justify-between h-full py-6">
          <div>
            <div className="flex items-center space-x-2 mb-6 px-6 text-white">
              <Edit3 size={24} />
              <h1 className="text-xl font-bold">Smart Notes</h1>
            </div>
            <nav className="space-y-3 px-6">
              <button
                onClick={onBack}
                className="flex items-center space-x-2 hover:text-blue-400 text-white"
              >
                <ArrowLeft size={20} />
                <span>Back to Folders</span>
              </button>
              <button
                onClick={() => setActiveView('all')}
                className={`flex items-center space-x-2 hover:text-blue-400 ${activeView === 'all' ? 'text-blue-400 font-bold' : 'text-white'}`}
              >
                <BookOpen size={20} />
                <span>All Files</span>
              </button>
              <button
                onClick={() => setActiveView('favorites')}
                className={`flex items-center space-x-2 hover:text-pink-500 ${activeView === 'favorites' ? 'text-pink-500 font-bold' : 'text-white'}`}
              >
                <Heart size={20} />
                <span>Favourites</span>
              </button>
            </nav>
          </div>
          <div className="py-4 px-6">
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 hover:text-red-500 text-white w-full"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Mobile Header */}
        <div className="flex sm:hidden w-full bg-gray-900 items-center justify-between py-2 px-4 gap-2">
          <div className="flex items-center gap-2 text-white">
            <button onClick={onBack} className="p-1 hover:bg-gray-800 rounded">
              <ArrowLeft size={20} />
            </button>
            <Edit3 size={24} />
            <span className="font-bold text-lg">Smart Notes</span>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveView('all')}
              className={`p-2 rounded hover:bg-gray-800 ${activeView === 'all' ? 'text-blue-400 font-bold' : 'text-white'}`}
              title="All Files"
            >
              <BookOpen size={22} />
            </button>
            <button
              onClick={() => setActiveView('favorites')}
              className={`p-2 rounded hover:bg-gray-800 ${activeView === 'favorites' ? 'text-pink-500 font-bold' : 'text-white'}`}
              title="Favorites"
            >
              <Heart size={22} />
            </button>
            <button
              onClick={handleLogout}
              className="p-2 rounded hover:text-red-500 hover:bg-gray-800 text-white"
              title="Logout"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 sm:ml-64 bg-black min-h-screen px-4 sm:px-8 py-6">
        <div className="mb-4">
          <h2 className="text-2xl font-bold text-white">{folderName}</h2>
          <p className="text-gray-400 text-sm">Files in this folder • Total: {files.length}</p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6 w-full">
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center justify-center bg-blue-600 hover:bg-blue-700 rounded-full w-12 h-12 transition-transform duration-150 hover:scale-110 shadow"
            title="Create New File"
          >
            <Plus size={24} />
          </button>

          <input
            type="text"
            placeholder="Search files..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full sm:w-72 px-4 py-2 rounded bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="w-full">
          {getDisplayedFiles().length === 0 ? (
            <p className="text-gray-400">
              {activeView === 'favorites'
                ? 'No favorite files found.'
                : 'No files found. Create your first file!'}
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {getDisplayedFiles().map((file) => (
                <div
                  key={file.id}
                  className={`flex flex-col items-center transition-transform duration-200 hover:scale-105 relative ${menuOpenId === file.id ? 'z-50' : 'z-0'}`}
                >
                  <div 
                    className="w-full h-40 sm:w-60 sm:h-60 bg-white rounded-xl shadow border border-gray-200 flex items-center justify-center cursor-pointer hover:shadow-lg"
                    onClick={() => onFileSelect(file.id, file.name)}
                  >
                    <span className={`text-4xl ${file.isFavorite ? 'text-pink-500' : 'text-green-400'}`}>
                      <BookOpen size={64} />
                    </span>
                  </div>
                  <div className="w-full sm:w-60 bg-gray-900 rounded-b-xl -mt-2 px-3 py-2 flex items-center justify-between border-t border-gray-800 shadow relative">
                    <div className="flex flex-col min-w-0">
                      <span className="text-white font-semibold text-base truncate">
                        {file.name}
                      </span>
                      <span className="text-xs text-gray-400 mt-1 truncate">
                        {file.createdAt ? new Date(file.createdAt).toLocaleDateString() : ''}
                      </span>
                    </div>
                    <div className="relative flex items-center">
                      <button
                        onClick={e => {
                          e.stopPropagation();
                          setMenuOpenId(menuOpenId === file.id ? null : file.id);
                        }}
                        className="text-white hover:text-gray-300 px-1 py-2 rounded focus:outline-none"
                      >
                        <span style={{ fontSize: 22 }}>⋮</span>
                      </button>
                      {menuOpenId === file.id && (
                        <div className="absolute right-0 top-7 z-50 w-44 bg-gray-800 border border-gray-700 rounded shadow-lg flex flex-col py-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteFile(file.id, file.name);
                              setMenuOpenId(null);
                            }}
                            className="w-full px-4 py-2 text-left text-red-400 hover:bg-gray-700 duration-150 hover:scale-105"
                          >
                            <Trash2 size={16} className="inline mr-2" />
                            Delete File
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavorite(file.id);
                              setMenuOpenId(null);
                            }}
                            className="w-full px-4 py-2 text-left hover:bg-gray-700 duration-150 hover:scale-105 text-white"
                          >
                            <Heart size={16} className="inline mr-2" />
                            {file.isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                  {menuOpenId === file.id && (
                    <div
                      onClick={() => setMenuOpenId(null)}
                      className="fixed inset-0 z-10"
                      style={{ pointerEvents: 'auto' }}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Create File Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40 w-full">
          <div className="bg-white text-black p-6 rounded-lg w-80 max-w-full">
            <h2 className="text-lg font-bold mb-4">Name your file</h2>
            <input
              type="text"
              value={newFileName}
              onChange={e => setNewFileName(e.target.value)}
              onKeyPress={e => e.key === 'Enter' && createFile()}
              placeholder="Enter file name"
              className="border border-gray-300 rounded px-3 py-2 w-full mb-4 focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => {
                  setShowModal(false);
                  setNewFileName('');
                }}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                disabled={loading}
              >
                Cancel
              </button>
              <button
                onClick={createFile}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                disabled={loading}
              >
                {loading ? 'Creating...' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BoardsPage;
