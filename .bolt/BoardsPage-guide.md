# BoardsPage Component Documentation

## Overview
The `BoardsPage` component is a file management interface that displays files within a folder. It provides functionality to create, delete, and favorite files with a responsive design that works seamlessly across desktop and mobile devices.

## Component Props

| Prop | Type | Description |
|------|------|-------------|
| `folderId` | string | Unique identifier for the current folder |
| `folderName` | string | Display name of the current folder |
| `onBack` | function | Callback function triggered when user clicks "Back to Folders" |
| `handleLogout` | function | Callback function for user logout |
| `onFileSelect` | function | Callback function triggered when user clicks on a file (receives `fileId` and `fileName`) |

## State Management

### useState Hooks

```javascript
const [files, setFiles] = useState([]);
```
Stores the array of file objects retrieved from the API. Each file object contains properties like `id`, `name`, `isFavorite`, and `createdAt`.

```javascript
const [showModal, setShowModal] = useState(false);
```
Controls visibility of the "Create File" modal dialog.

```javascript
const [newFileName, setNewFileName] = useState('');
```
Stores the input value for the new file name being created.

```javascript
const [menuOpenId, setMenuOpenId] = useState(null);
```
Tracks which file's three-dot menu is currently open. Only one menu can be open at a time.

```javascript
const [activeView, setActiveView] = useState('all');
```
Stores the current view mode: `'all'` for all files or `'favorites'` for only favorite files.

```javascript
const [searchQuery, setSearchQuery] = useState('');
```
Stores the search input value for filtering files by name.

```javascript
const [loading, setLoading] = useState(false);
```
Tracks loading state during file creation to disable buttons and show loading text.

## useEffect Hooks

### Load Files on Mount
```javascript
useEffect(() => {
  if (folderId) loadFiles();
}, [folderId]);
```
Loads files when the component mounts or when `folderId` changes. Only executes if `folderId` exists.

### Handle Window Resize
```javascript
useEffect(() => {
  const handleResize = () => setMenuOpenId(null);
  window.addEventListener('resize', handleResize);
  return () => window.removeEventListener('resize', handleResize);
}, []);
```
Closes any open file menu when the window is resized (improves mobile responsiveness). Includes proper cleanup to remove the event listener.

## Core Functions

### loadFiles()
```javascript
const loadFiles = async () => {
  try {
    const response = await fileAPI.getByFolder(folderId);
    setFiles(response.data);
  } catch (error) {
    alert('Failed to load files: ' + (error.response?.data?.message || error.message));
  }
};
```
**Purpose:** Fetches all files for the current folder from the API  
**Error Handling:** Shows alert with specific error message if available, otherwise generic error message

### createFile()
```javascript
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
```
**Purpose:** Creates a new file in the current folder  
**Validations:** 
- Checks if file name is not empty
- Verifies folderId exists
**Process:**
1. Sets loading state to true
2. Calls API to create file
3. Closes modal and clears input
4. Adds new file to local state immediately
5. Reloads files after 500ms delay for consistency
6. Handles loading state in finally block

### deleteFile()
```javascript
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
```
**Purpose:** Deletes a file after user confirmation  
**Process:**
1. Shows confirmation dialog with file name
2. Calls API to delete file
3. Immediately removes file from local state
4. Reloads files after 500ms for consistency

### toggleFavorite()
```javascript
const toggleFavorite = async (fileId) => {
  try {
    await fileAPI.toggleFavorite(fileId);
    loadFiles();
  } catch (error) {
    alert('Failed to toggle favorite: ' + (error.response?.data?.message || error.message));
  }
};
```
**Purpose:** Toggles a file's favorite status  
**Process:**
1. Calls API to toggle favorite flag
2. Reloads files to reflect updated state

### getDisplayedFiles()
```javascript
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
```
**Purpose:** Filters and returns files based on active view and search query  
**Logic:**
1. First filter: Applies view mode (all files or only favorites)
2. Second filter: Applies search query (case-insensitive prefix matching)
3. Returns the filtered array

## UI Structure

### Desktop Layout
- **Sidebar (sm:w-64):** Fixed left sidebar with navigation and logout
- **Main Content (flex-1 sm:ml-64):** Content area with margin to accommodate sidebar

### Mobile Layout
- **Header:** Compact mobile header with icon buttons
- **Content:** Full-width content area

## Key Components

### Sidebar Navigation
- Logo and app title
- "Back to Folders" button
- "All Files" button (toggles `activeView` to 'all')
- "Favourites" button (toggles `activeView` to 'favorites')
- Logout button
- Mobile header with compact icon buttons

### File Grid
- Responsive grid: 1 column on mobile, 2 on tablet, 3 on desktop
- Card layout showing file name and creation date
- Hover effect: scale animation (105%)
- Three-dot menu with delete and favorite options

### Three-Dot Menu
- Positioned absolutely relative to file card
- Overlay backdrop to close menu when clicked elsewhere
- Options: Delete File, Add/Remove from Favorites

### Create File Modal
- Semi-transparent dark overlay
- White modal with input field and buttons
- File name validation on input
- Enter key support for quick creation
- Loading state disables buttons during creation

## Styling Classes

### Key Tailwind Utilities
- **Colors:** `bg-black`, `bg-gray-900`, `text-white`, `text-blue-400`
- **Responsive:** `sm:`, `lg:` prefixes for breakpoints
- **Effects:** `hover:scale-105`, `transition-transform`, `duration-200`
- **Layout:** `flex`, `grid`, `fixed`, `absolute`, `relative`
- **Spacing:** `px-`, `py-`, `mb-`, `gap-`, `space-`

### Responsive Breakpoints
- **Mobile (default):** Single column layout, full-width
- **Small (sm:640px):** Two columns, sidebar appears
- **Large (lg:1024px):** Three columns in grid

## Data Flow

1. Component mounts → `loadFiles()` fetches initial data
2. User searches → `getDisplayedFiles()` filters displayed files
3. User creates file → `createFile()` → modal closes → files reload
4. User deletes file → Confirmation → `deleteFile()` → files reload
5. User toggles favorite → `toggleFavorite()` → files reload
6. User clicks file → `onFileSelect()` callback triggers (handled by parent)

## Important Notes

### API Integration
- Uses `fileAPI` service imported from `../services/api`
- All operations include error handling with user-friendly alerts
- Post-operation delays (500ms) ensure UI consistency with backend

### Performance Considerations
- Menu automatically closes on window resize
- Only one menu can be open at a time
- Search uses prefix matching (starts with) for efficiency
- Files are reloaded after creation/deletion for accuracy

### Accessibility Features
- All buttons have `title` attributes for tooltips
- Icon-based buttons include text labels
- Form inputs have placeholders
- Confirmation dialog before deletion
- Focus ring on input fields

### Responsive Design
- Mobile-first approach
- Tailwind's `sm:`, `lg:` prefixes for responsive scaling
- Grid adjusts from 1 to 3 columns based on screen size
- Menu closes on resize for better mobile UX

## Example Parent Component Integration

```javascript
function App() {
  const [selectedFolder, setSelectedFolder] = useState(null);

  const handleFileSelect = (fileId, fileName) => {
    // Navigate to file editor
    console.log(`Opening file: ${fileName} (ID: ${fileId})`);
  };

  const handleBack = () => {
    setSelectedFolder(null);
  };

  return (
    <BoardsPage
      folderId={selectedFolder?.id}
      folderName={selectedFolder?.name}
      onBack={handleBack}
      handleLogout={handleLogout}
      onFileSelect={handleFileSelect}
    />
  );
}
```

## Common Customization Points

- **Grid Columns:** Change `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` for different layout
- **Card Size:** Modify `h-40 sm:w-60 sm:h-60` dimensions
- **Colors:** Update Tailwind classes for custom theme
- **Search:** Modify `getDisplayedFiles()` for different search algorithms
- **Menu Options:** Add/remove buttons in the three-dot menu dropdown

## Error Handling Summary

| Action | Error Handling |
|--------|---|
| Load Files | Alert with API message |
| Create File | Alert with API message; validation for empty name |
| Delete File | Alert with API message; confirmation before delete |
| Toggle Favorite | Alert with API message |
| Input Validation | Check for empty file name before submission |

## Testing Checklist

- [ ] Files load correctly on component mount
- [ ] Create file modal opens and closes properly
- [ ] File creation with empty name shows validation error
- [ ] File deletion shows confirmation and removes from UI
- [ ] Favorite toggle updates file state
- [ ] Search filters files by prefix matching
- [ ] View toggle switches between all/favorites
- [ ] Three-dot menu opens and closes correctly
- [ ] Menu closes when window is resized
- [ ] Mobile layout displays correctly
- [ ] Desktop sidebar navigation works
- [ ] Logout button triggers callback
- [ ] Back button navigates to parent view
- [ ] File card click triggers onFileSelect callback