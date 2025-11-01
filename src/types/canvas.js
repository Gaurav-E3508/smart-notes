// Canvas element types and interfaces

export const TOOL_TYPES = {
  SELECT: 'select',
  PEN: 'pen',
  RECTANGLE: 'rectangle',
  ELLIPSE: 'ellipse',
  DIAMOND: 'diamond',
  LINE: 'line',
  ARROW: 'arrow',
  TEXT: 'text',
  HAND: 'hand',
  ERASER: 'eraser',
  HIGHLIGHTER: 'highlighter', // Added for highlighter support
  SHAPE: 'shape', // Added for general shapes
  STICKY_NOTE: 'sticky-note', // Added for sticky notes
};

// ✅ Export TOOLS as alias for TOOL_TYPES (for compatibility)
export const TOOLS = TOOL_TYPES;

export const ELEMENT_TYPES = {
  RECTANGLE: 'rectangle',
  ELLIPSE: 'ellipse',
  DIAMOND: 'diamond',
  LINE: 'line',
  ARROW: 'arrow',
  TEXT: 'text',
  FREEDRAW: 'freedraw',
  IMAGE: 'image',
  PATH: 'path', // Added for pen/highlighter paths
  STICKY_NOTE: 'sticky-note', // Added for sticky notes
};

export const STROKE_STYLES = {
  SOLID: 'solid',
  DASHED: 'dashed',
  DOTTED: 'dotted'
};

export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  GRID: 'grid', // Added for grid background
  DOTTED: 'dotted', // Added for dotted background
};

// Default styling options
export const DEFAULT_STYLE = {
  strokeColor: '#000000',
  backgroundColor: 'transparent',
  fillStyle: 'hachure',
  strokeWidth: 1,
  strokeStyle: STROKE_STYLES.SOLID,
  roughness: 1,
  opacity: 100,
  fontSize: 20,
  fontFamily: 'Virgil',
  textAlign: 'left'
};

// Canvas state
export const CANVAS_STATE = {
  IDLE: 'idle',
  DRAWING: 'drawing',
  MOVING: 'moving',
  RESIZING: 'resizing',
  ROTATING: 'rotating',
  PANNING: 'panning'
};

// ✅ Shape types
export const SHAPES = {
  RECTANGLE: 'rectangle',
  CIRCLE: 'circle',
  ELLIPSE: 'ellipse',
  TRIANGLE: 'triangle',
  DIAMOND: 'diamond',
  LINE: 'line',
  ARROW: 'arrow',
};

// ✅ Stroke widths (in pixels)
export const STROKE_WIDTHS = {
  THIN: 1,
  MEDIUM: 2,
  THICK: 4,
  EXTRA_THICK: 8,
};

// ✅ Font sizes (in pixels)
export const FONT_SIZES = {
  SMALL: 14,
  MEDIUM: 20,
  LARGE: 28,
  EXTRA_LARGE: 36,
};

// ✅ Font families
export const FONT_FAMILIES = {
  VIRGIL: 'Virgil',
  SANS: 'Arial, sans-serif',
  SERIF: 'Georgia, serif',
  MONO: 'Courier New, monospace',
  HANDWRITING: 'Comic Sans MS, cursive',
};

// ✅ Default colors
export const COLORS = {
  BLACK: '#000000',
  WHITE: '#FFFFFF',
  RED: '#EF4444',
  BLUE: '#3B82F6',
  GREEN: '#10B981',
  YELLOW: '#F59E0B',
  PURPLE: '#8B5CF6',
  ORANGE: '#F97316',
  PINK: '#EC4899',
  GRAY: '#6B7280',
};

// ✅ Canvas defaults
export const CANVAS_DEFAULTS = {
  ZOOM: 1,
  MIN_ZOOM: 0.1,
  MAX_ZOOM: 5,
  ZOOM_STEP: 0.1,
  PAN_X: 0,
  PAN_Y: 0,
  STROKE_COLOR: DEFAULT_STYLE.strokeColor,
  STROKE_WIDTH: DEFAULT_STYLE.strokeWidth,
  FONT_SIZE: DEFAULT_STYLE.fontSize,
  FONT_FAMILY: DEFAULT_STYLE.fontFamily,
  FILL_COLOR: DEFAULT_STYLE.backgroundColor,
};

// ✅ Export all as default (optional, for convenience)
export default {
  TOOL_TYPES,
  TOOLS,
  ELEMENT_TYPES,
  STROKE_STYLES,
  THEMES,
  DEFAULT_STYLE,
  CANVAS_STATE,
  SHAPES,
  STROKE_WIDTHS,
  FONT_SIZES,
  FONT_FAMILIES,
  COLORS,
  CANVAS_DEFAULTS,
};