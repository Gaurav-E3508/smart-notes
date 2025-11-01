import React, { useRef, useEffect, useCallback, useState } from 'react';
import { useApp } from '../context/AppContext';
import { TOOL_TYPES, ELEMENT_TYPES, CANVAS_STATE, THEMES } from '../types/canvas';
import { createElement, screenToCanvas, isPointInElement, getResizeHandles, clamp } from '../utils/canvasUtils';
import { drawElement } from '../utils/drawingUtils';
import TextInputModal from './TextInputModal';
import { whiteboardAPI } from '../services/api';

const Canvas = ({ fileId }) => {
  const canvasRef = useRef(null);
  const [showTextModal, setShowTextModal] = useState(false);
  const [textPosition, setTextPosition] = useState(null);
  const [editingText, setEditingText] = useState(null);
  const [dragStart, setDragStart] = useState(null);
  const [resizing, setResizing] = useState(null);
  const { state, actions } = useApp();
  const {
    elements,
    selectedElementIds,
    activeTool,
    canvasState,
    camera,
    isDrawing,
    currentElement,
    theme,
    showGrid,
    gridSize,
    currentStyle,
    viewBackgroundColor
  } = state;

  // ✅ LOAD whiteboard data when fileId changes
  useEffect(() => {
    if (!fileId) {
      console.log("⚠️ No fileId provided");
      return;
    }
    
    const loadWhiteboard = async () => {
      try {
        console.log("🔄 Loading whiteboard for fileId:", fileId);
        const res = await whiteboardAPI.get(fileId);
        let canvasData = res.data?.canvasData;
        
        console.log("📦 Raw canvasData type:", typeof canvasData);
        
        // ✅ Parse string to array if backend returns string
        if (typeof canvasData === 'string' && canvasData.trim() !== '') {
          try {
            canvasData = JSON.parse(canvasData);
            console.log("✅ Parsed string to array");
          } catch (parseError) {
            console.error("❌ Parse error:", parseError);
            canvasData = [];
          }
        }
        
        // ✅ Set elements only if it's a valid array
        if (Array.isArray(canvasData)) {
          actions.setElements(canvasData);
          console.log("✅ Loaded", canvasData.length, "elements");
        } else {
          actions.setElements([]);
          console.log("⚠️ Set empty array");
        }
      } catch (error) {
        console.error("❌ Load error:", error);
        actions.setElements([]);
      }
    };
    
    loadWhiteboard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fileId]);

  // ✅ AUTO-SAVE when elements change
  useEffect(() => {
    if (!fileId || !Array.isArray(elements) || elements.length === 0) {
      return;
    }

    const saveWhiteboard = async () => {
      try {
        await whiteboardAPI.save(fileId, elements);
        console.log("✅ Saved", elements.length, "elements");
      } catch (error) {
        console.error("❌ Save error:", error);
      }
    };

    const timer = setTimeout(saveWhiteboard, 1500);
    return () => clearTimeout(timer);
  }, [elements, fileId]);

  const addElementWithHistory = useCallback((element) => {
    const currentSnapshot = { elements: [...elements] };
    actions.addToHistory(currentSnapshot);
    actions.addElement(element);
  }, [elements, actions]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    const { width, height } = canvas;

    context.clearRect(0, 0, width, height);
    context.fillStyle = viewBackgroundColor;
    context.fillRect(0, 0, width, height);

    if (showGrid) drawGrid(context, camera, gridSize, theme);

    if (Array.isArray(elements)) {
      elements.forEach(element => {
        if (!element.isDeleted) {
          const isSelected = selectedElementIds.includes(element.id);
          drawElement(context, element, camera, isSelected);
        }
      });
    }

    if (currentElement) {
      drawElement(context, currentElement, camera, false);
    }
  }, [elements, selectedElementIds, camera, showGrid, gridSize, theme, viewBackgroundColor, currentElement]);

  const drawGrid = (context, camera, gridSize, theme) => {
    const { zoom, x, y } = camera;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const { width, height } = canvas;
    const scaledGrid = gridSize * zoom;

    context.save();
    context.strokeStyle = theme === THEMES.DARK ? '#333' : '#e0e0e0';
    context.lineWidth = 0.5;

    const startX = Math.floor((-x % scaledGrid));
    const startY = Math.floor((-y % scaledGrid));

    for (let gx = startX; gx < width; gx += scaledGrid) {
      context.beginPath();
      context.moveTo(gx, 0);
      context.lineTo(gx, height);
      context.stroke();
    }
    for (let gy = startY; gy < height; gy += scaledGrid) {
      context.beginPath();
      context.moveTo(0, gy);
      context.lineTo(width, gy);
      context.stroke();
    }

    context.restore();
  };

  const handleErase = useCallback((canvasPoint) => {
    const elementToErase = elements
      .slice()
      .reverse()
      .find(element => !element.isDeleted && isPointInElement(canvasPoint.x, canvasPoint.y, element));

    if (elementToErase) {
      const currentSnapshot = { elements: [...elements] };
      actions.addToHistory(currentSnapshot);
      actions.deleteElement(elementToErase.id);
    }
  }, [elements, actions]);

  const handleTextSubmit = useCallback((text) => {
    if (textPosition && text) {
      if (editingText) {
        const currentSnapshot = { elements: [...elements] };
        actions.addToHistory(currentSnapshot);
        actions.updateElement(editingText.id, { text });
        setEditingText(null);
      } else {
        const newElement = createElement(
          ELEMENT_TYPES.TEXT,
          textPosition.x,
          textPosition.y,
          textPosition.x + text.length * 10,
          textPosition.y + 20,
          { ...currentStyle, text }
        );
        addElementWithHistory(newElement);
      }
    }
    setShowTextModal(false);
    setTextPosition(null);
    setEditingText(null);
  }, [textPosition, currentStyle, addElementWithHistory, editingText, elements, actions]);

  const moveSelectedElements = useCallback((deltaX, deltaY) => {
    if (selectedElementIds.length === 0) return;

    selectedElementIds.forEach(id => {
      const element = elements.find(el => el.id === id);
      if (element) {
        const updates = {
          x1: element.x1 + deltaX,
          y1: element.y1 + deltaY,
          x2: element.x2 + deltaX,
          y2: element.y2 + deltaY
        };

        if (element.type === ELEMENT_TYPES.FREEDRAW && element.points) {
          updates.points = element.points.map(point => ({
            x: point.x + deltaX,
            y: point.y + deltaY
          }));
        }

        actions.updateElement(id, updates);
      }
    });
  }, [selectedElementIds, elements, actions]);

  const beginResize = (element, handle) => {
    const currentSnapshot = { elements: [...elements] };
    actions.addToHistory(currentSnapshot);

    if (!selectedElementIds.includes(element.id)) {
      actions.setSelectedElements([element.id]);
    }

    const original = {
      x1: element.x1, y1: element.y1, x2: element.x2, y2: element.y2,
    };

    if (element.type === ELEMENT_TYPES.TEXT) {
      original.fontSize = element.fontSize;
      original.text = element.text;
    }
    if (element.type === ELEMENT_TYPES.FREEDRAW) {
      original.points = element.points ? element.points.map(p => ({ ...p })) : [];
      const minX = Math.min(...original.points.map(p => p.x));
      const minY = Math.min(...original.points.map(p => p.y));
      const maxX = Math.max(...original.points.map(p => p.x));
      const maxY = Math.max(...original.points.map(p => p.y));
      original.bounds = { minX, minY, width: maxX - minX, height: maxY - minY };
    }

    actions.setCanvasState(CANVAS_STATE.RESIZING);
    setResizing({ elementId: element.id, handle: handle.type, original });
  };

  const handleMouseDown = useCallback((event) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = event.clientX - rect.left;
    const clientY = event.clientY - rect.top;
    const canvasPoint = screenToCanvas(clientX, clientY, camera);

    if (activeTool === TOOL_TYPES.HAND || event.button === 1) {
      actions.setCanvasState(CANVAS_STATE.PANNING);
      return;
    }

    if (activeTool === TOOL_TYPES.ERASER) {
      handleErase(canvasPoint);
      return;
    }

    if (activeTool === TOOL_TYPES.SELECT) {
      const elementUnderCursor = elements
        .slice()
        .reverse()
        .find(element => !element.isDeleted && isPointInElement(canvasPoint.x, canvasPoint.y, element));

      if (elementUnderCursor) {
        if (elementUnderCursor.type === ELEMENT_TYPES.TEXT) {
          const now = Date.now();
          const lastClick = canvas.lastClickTime || 0;
          if (now - lastClick < 300) {
            setEditingText(elementUnderCursor);
            setTextPosition({ x: elementUnderCursor.x1, y: elementUnderCursor.y1 });
            setShowTextModal(true);
            return;
          }
          canvas.lastClickTime = now;
        }

        const handles = getResizeHandles(elementUnderCursor);
        const hitHandle = handles.find(h =>
          canvasPoint.x >= h.x &&
          canvasPoint.x <= h.x + h.width &&
          canvasPoint.y >= h.y &&
          canvasPoint.y <= h.y + h.height
        );
        if (hitHandle) {
          beginResize(elementUnderCursor, hitHandle);
          return;
        }

        if (!selectedElementIds.includes(elementUnderCursor.id)) {
          actions.setSelectedElements([elementUnderCursor.id]);
        }
        actions.setCanvasState(CANVAS_STATE.MOVING);
        setDragStart({ x: canvasPoint.x, y: canvasPoint.y });
      } else {
        actions.setSelectedElements([]);
      }
      return;
    }

    actions.setIsDrawing(true);
    actions.setCanvasState(CANVAS_STATE.DRAWING);

    let newElement;
    if (activeTool === TOOL_TYPES.PEN) {
      newElement = createElement(
        ELEMENT_TYPES.FREEDRAW,
        canvasPoint.x, canvasPoint.y,
        canvasPoint.x, canvasPoint.y,
        { ...currentStyle, points: [{ x: canvasPoint.x, y: canvasPoint.y }] }
      );
    } else if (activeTool === TOOL_TYPES.TEXT) {
      setTextPosition(canvasPoint);
      setShowTextModal(true);
      actions.setIsDrawing(false);
      actions.setCanvasState(CANVAS_STATE.IDLE);
      return;
    } else {
      const elementType = getElementTypeFromTool(activeTool);
      if (elementType) {
        newElement = createElement(
          elementType,
          canvasPoint.x, canvasPoint.y,
          canvasPoint.x, canvasPoint.y,
          currentStyle
        );
      }
    }

    if (newElement) {
      actions.setCurrentElement(newElement);
    }
  }, [activeTool, camera, elements, selectedElementIds, currentStyle, actions, handleErase]);

  const handleMouseMove = useCallback((event) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = event.clientX - rect.left;
    const clientY = event.clientY - rect.top;
    const canvasPoint = screenToCanvas(clientX, clientY, camera);

    if (canvasState === CANVAS_STATE.PANNING) {
      actions.setCamera({
        x: camera.x + event.movementX,
        y: camera.y + event.movementY
      });
      return;
    }

    if (canvasState === CANVAS_STATE.MOVING && dragStart) {
      const deltaX = canvasPoint.x - dragStart.x;
      const deltaY = canvasPoint.y - dragStart.y;
      moveSelectedElements(deltaX, deltaY);
      setDragStart({ x: canvasPoint.x, y: canvasPoint.y });
      return;
    }

    if (canvasState === CANVAS_STATE.RESIZING && resizing) {
      const element = elements.find(el => el.id === resizing.elementId);
      if (element) {
        let { x1, y1, x2, y2 } = resizing.original;

        switch (resizing.handle) {
          case 'e':   x2 = canvasPoint.x; break;
          case 'w':   x1 = canvasPoint.x; break;
          case 'n':   y1 = canvasPoint.y; break;
          case 's':   y2 = canvasPoint.y; break;
          case 'ne':  x2 = canvasPoint.x; y1 = canvasPoint.y; break;
          case 'nw':  x1 = canvasPoint.x; y1 = canvasPoint.y; break;
          case 'se':  x2 = canvasPoint.x; y2 = canvasPoint.y; break;
          case 'sw':  x1 = canvasPoint.x; y2 = canvasPoint.y; break;
          default: break;
        }

        const updates = { x1, y1, x2, y2 };

        if (element.type === ELEMENT_TYPES.TEXT) {
          const ow = Math.max(1, Math.abs(resizing.original.x2 - resizing.original.x1));
          const oh = Math.max(1, Math.abs(resizing.original.y2 - resizing.original.y1));
          const nw = Math.max(1, Math.abs(x2 - x1));
          const nh = Math.max(1, Math.abs(y2 - y1));
          const scale = Math.max(nw / ow, nh / oh);
          const newFont = clamp(Math.round((resizing.original.fontSize || element.fontSize) * scale), 8, 300);

          const tx = Math.min(x1, x2);
          const ty = Math.min(y1, y2);
          const widthFromText = (resizing.original.text || element.text || '').length * newFont * 0.6;
          updates.x1 = tx;
          updates.y1 = ty;
          updates.x2 = tx + widthFromText;
          updates.y2 = ty + newFont + 10;
          updates.fontSize = newFont;
        }

        if (element.type === ELEMENT_TYPES.FREEDRAW && resizing.original.points && resizing.original.bounds) {
          const ob = resizing.original.bounds;
          const nb = {
            minX: Math.min(x1, x2),
            minY: Math.min(y1, y2),
            width: Math.max(1, Math.abs(x2 - x1)),
            height: Math.max(1, Math.abs(y2 - y1)),
          };
          const sx = nb.width / Math.max(1, ob.width);
          const sy = nb.height / Math.max(1, ob.height);

          updates.points = resizing.original.points.map(p => ({
            x: nb.minX + (p.x - ob.minX) * sx,
            y: nb.minY + (p.y - ob.minY) * sy
          }));
          updates.x1 = nb.minX;
          updates.y1 = nb.minY;
          updates.x2 = nb.minX + nb.width;
          updates.y2 = nb.minY + nb.height;
        }

        actions.updateElement(element.id, updates);
      }
      return;
    }

    if (activeTool === TOOL_TYPES.ERASER && event.buttons === 1) {
      handleErase(canvasPoint);
      return;
    }

    if (!isDrawing || !currentElement) return;

    if (activeTool === TOOL_TYPES.PEN) {
      const updatedElement = {
        ...currentElement,
        points: [...currentElement.points, { x: canvasPoint.x, y: canvasPoint.y }]
      };
      actions.setCurrentElement(updatedElement);
    } else {
      const updatedElement = {
        ...currentElement,
        x2: canvasPoint.x,
        y2: canvasPoint.y
      };
      actions.setCurrentElement(updatedElement);
    }
  }, [canvasState, isDrawing, currentElement, activeTool, camera, actions, handleErase, dragStart, moveSelectedElements, resizing, elements]);

  const handleMouseUp = useCallback(() => {
    if (canvasState === CANVAS_STATE.PANNING) {
      actions.setCanvasState(CANVAS_STATE.IDLE);
      return;
    }

    if (canvasState === CANVAS_STATE.MOVING) {
      actions.setCanvasState(CANVAS_STATE.IDLE);
      setDragStart(null);
      return;
    }

    if (canvasState === CANVAS_STATE.RESIZING) {
      actions.setCanvasState(CANVAS_STATE.IDLE);
      setResizing(null);
      return;
    }

    if (isDrawing && currentElement) {
      addElementWithHistory(currentElement);
      actions.setCurrentElement(null);
    }

    actions.setIsDrawing(false);
    actions.setCanvasState(CANVAS_STATE.IDLE);
    setDragStart(null);
  }, [canvasState, isDrawing, currentElement, actions, addElementWithHistory]);

  const handleWheel = useCallback((event) => {
    event.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const clientX = event.clientX - rect.left;
    const clientY = event.clientY - rect.top;

    const zoomFactor = event.deltaY > 0 ? 0.9 : 1.1;
    const newZoom = Math.min(Math.max(camera.zoom * zoomFactor, 0.1), 5);

    const zoomRatio = newZoom / camera.zoom;
    const newX = clientX - (clientX - camera.x) * zoomRatio;
    const newY = clientY - (clientY - camera.y) * zoomRatio;

    actions.setCamera({ x: newX, y: newY, zoom: newZoom });
  }, [camera, actions]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey) {
        switch (event.key) {
          case 'z': event.preventDefault(); actions.undo(); break;
          case 'y': event.preventDefault(); actions.redo(); break;
          case 'a': event.preventDefault(); actions.setSelectedElements(elements.filter(el => !el.isDeleted).map(el => el.id)); break;
          case 'g': event.preventDefault(); actions.toggleGrid(); break;
          default: break;
        }
        return;
      }

      switch (event.key) {
        case 'v': actions.setActiveTool(TOOL_TYPES.SELECT); break;
        case 'p': actions.setActiveTool(TOOL_TYPES.PEN); break;
        case 'r': actions.setActiveTool(TOOL_TYPES.RECTANGLE); break;
        case 'o': actions.setActiveTool(TOOL_TYPES.ELLIPSE); break;
        case 'd': actions.setActiveTool(TOOL_TYPES.DIAMOND); break;
        case 'l': actions.setActiveTool(TOOL_TYPES.LINE); break;
        case 'a': if (!event.ctrlKey && !event.metaKey) actions.setActiveTool(TOOL_TYPES.ARROW); break;
        case 't': actions.setActiveTool(TOOL_TYPES.TEXT); break;
        case 'h': actions.setActiveTool(TOOL_TYPES.HAND); break;
        case 'e': actions.setActiveTool(TOOL_TYPES.ERASER); break;
        case 'Delete':
        case 'Backspace':
          if (selectedElementIds.length > 0) {
            const currentSnapshot = { elements: [...elements] };
            actions.addToHistory(currentSnapshot);
            selectedElementIds.forEach(id => actions.deleteElement(id));
            actions.setSelectedElements([]);
          }
          break;
        case 'Escape':
          actions.setSelectedElements([]);
          actions.setActiveTool(TOOL_TYPES.SELECT);
          setShowTextModal(false);
          setEditingText(null);
          setResizing(null);
          actions.setCanvasState(CANVAS_STATE.IDLE);
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [actions, elements, selectedElementIds]);

  useEffect(() => {
    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const { devicePixelRatio = 1 } = window;
      const rect = canvas.getBoundingClientRect();

      canvas.width = rect.width * devicePixelRatio;
      canvas.height = rect.height * devicePixelRatio;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;

      const context = canvas.getContext('2d');
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.scale(devicePixelRatio, devicePixelRatio);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, []);

  useEffect(() => { draw(); }, [draw]);

  const getElementTypeFromTool = (tool) => {
    switch (tool) {
      case TOOL_TYPES.RECTANGLE: return ELEMENT_TYPES.RECTANGLE;
      case TOOL_TYPES.ELLIPSE: return ELEMENT_TYPES.ELLIPSE;
      case TOOL_TYPES.DIAMOND: return ELEMENT_TYPES.DIAMOND;
      case TOOL_TYPES.LINE: return ELEMENT_TYPES.LINE;
      case TOOL_TYPES.ARROW: return ELEMENT_TYPES.ARROW;
      default: return null;
    }
  };

  const getCursorStyle = () => {
    switch (activeTool) {
      case TOOL_TYPES.HAND: return canvasState === CANVAS_STATE.PANNING ? 'grabbing' : 'grab';
      case TOOL_TYPES.ERASER: return 'crosshair';
      case TOOL_TYPES.TEXT: return 'text';
      case TOOL_TYPES.SELECT: return canvasState === CANVAS_STATE.MOVING ? 'move' : 'default';
      default: return 'crosshair';
    }
  };

  return (
    <>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onWheel={handleWheel}
        style={{ cursor: getCursorStyle() }}
      />
      <TextInputModal
        isOpen={showTextModal}
        onClose={() => { setShowTextModal(false); setTextPosition(null); setEditingText(null); }}
        onSubmit={handleTextSubmit}
        position={textPosition}
        initialText={editingText?.text || ''}
      />
    </>
  );
};

export default Canvas;
