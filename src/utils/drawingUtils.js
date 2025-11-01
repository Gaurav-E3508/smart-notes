import rough from 'roughjs';
import { ELEMENT_TYPES, STROKE_STYLES } from '../types/canvas.js';

let roughGenerator = null;
export const getRoughGenerator = () => {
  if (!roughGenerator) {
    roughGenerator = rough.generator();
  }
  return roughGenerator;
};

// Cache images to avoid re-creating
const imageCache = new Map();
const getCachedImage = (src) => {
  if (!src) return null;
  if (imageCache.has(src)) return imageCache.get(src);
  const img = new window.Image();
  img.crossOrigin = 'anonymous';
  img.src = src;
  imageCache.set(src, img);
  return img;
};

export const drawElement = (context, element, camera, isSelected = false) => {
  context.save();
  // Camera transform
  context.scale(camera.zoom, camera.zoom);
  context.translate(camera.x / camera.zoom, camera.y / camera.zoom);

  // Common styles
  context.globalAlpha = element.opacity / 100;
  context.strokeStyle = element.strokeColor;
  context.fillStyle = element.backgroundColor !== 'transparent' ? element.backgroundColor : 'transparent';
  context.lineWidth = element.strokeWidth;

  if (element.strokeStyle === STROKE_STYLES.DASHED) {
    context.setLineDash([5, 5]);
  } else if (element.strokeStyle === STROKE_STYLES.DOTTED) {
    context.setLineDash([2, 2]);
  } else {
    context.setLineDash([]);
  }

  const { x1, y1, x2, y2 } = element;

  switch (element.type) {
    case ELEMENT_TYPES.RECTANGLE:
      drawRectangle(context, x1, y1, x2 - x1, y2 - y1, element);
      break;
    case ELEMENT_TYPES.ELLIPSE:
      drawEllipse(context, x1, y1, x2 - x1, y2 - y1, element);
      break;
    case ELEMENT_TYPES.DIAMOND:
      drawDiamond(context, x1, y1, x2 - x1, y2 - y1, element);
      break;
    case ELEMENT_TYPES.LINE:
      drawLine(context, x1, y1, x2, y2);
      break;
    case ELEMENT_TYPES.ARROW:
      drawArrow(context, x1, y1, x2, y2);
      break;
    case ELEMENT_TYPES.TEXT:
      drawText(context, element);
      break;
    case ELEMENT_TYPES.FREEDRAW:
      drawFreedraw(context, element);
      break;
    case ELEMENT_TYPES.IMAGE:
      drawImageElement(context, element);
      break;
    default:
      break;
  }

  if (isSelected) {
    drawSelectionOutline(context, element);
    drawResizeHandles(context, element);
  }

  context.restore();
};

const drawRectangle = (context, x, y, w, h, element) => {
  if (element.backgroundColor !== 'transparent') {
    context.fillRect(x, y, w, h);
  }
  context.strokeRect(x, y, w, h);
};

const drawEllipse = (context, x, y, w, h, element) => {
  const cx = x + w / 2;
  const cy = y + h / 2;
  const rx = Math.abs(w) / 2;
  const ry = Math.abs(h) / 2;
  context.beginPath();
  context.ellipse(cx, cy, rx, ry, 0, 0, 2 * Math.PI);
  if (element.backgroundColor !== 'transparent') context.fill();
  context.stroke();
};

const drawDiamond = (context, x, y, w, h, element) => {
  const cx = x + w / 2;
  const cy = y + h / 2;
  context.beginPath();
  context.moveTo(cx, y);
  context.lineTo(x + w, cy);
  context.lineTo(cx, y + h);
  context.lineTo(x, cy);
  context.closePath();
  if (element.backgroundColor !== 'transparent') context.fill();
  context.stroke();
};

const drawLine = (context, x1, y1, x2, y2) => {
  context.beginPath();
  context.moveTo(x1, y1);
  context.lineTo(x2, y2);
  context.stroke();
};

const drawArrow = (context, x1, y1, x2, y2) => {
  drawLine(context, x1, y1, x2, y2);
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const len = 15;
  const a = Math.PI / 6;
  context.beginPath();
  context.moveTo(x2, y2);
  context.lineTo(x2 - len * Math.cos(angle - a), y2 - len * Math.sin(angle - a));
  context.moveTo(x2, y2);
  context.lineTo(x2 - len * Math.cos(angle + a), y2 - len * Math.sin(angle + a));
  context.stroke();
};

const drawText = (context, element) => {
  context.font = `${element.fontSize}px ${element.fontFamily}`;
  context.textAlign = element.textAlign;
  context.textBaseline = 'top';
  context.fillStyle = element.strokeColor;
  context.fillText(element.text, element.x1, element.y1);
};

const drawFreedraw = (context, element) => {
  if (!element.points || element.points.length < 2) return;
  context.beginPath();
  context.moveTo(element.points[0].x, element.points[0].y);
  for (let i = 1; i < element.points.length; i++) {
    context.lineTo(element.points[i].x, element.points[i].y);
  }
  context.stroke();
};

const drawImageElement = (context, element) => {
  const img = getCachedImage(element.src);
  const x = Math.min(element.x1, element.x2);
  const y = Math.min(element.y1, element.y2);
  const w = Math.abs(element.x2 - element.x1);
  const h = Math.abs(element.y2 - element.y1);
  if (img && img.complete) {
    context.drawImage(img, x, y, w, h);
  }
};

const drawSelectionOutline = (context, element) => {
  const b = getElementBounds(element);
  const pad = 5;
  context.save();
  context.strokeStyle = '#1971c2';
  context.lineWidth = 1;
  context.setLineDash([5, 5]);
  context.strokeRect(b.x - pad, b.y - pad, b.width + pad * 2, b.height + pad * 2);
  context.restore();
};

const drawResizeHandles = (context, element) => {
  const b = getElementBounds(element);
  const size = 8;
  const half = size / 2;
  const points = [
    { x: b.x, y: b.y }, // nw
    { x: b.x + b.width / 2, y: b.y }, // n
    { x: b.x + b.width, y: b.y }, // ne
    { x: b.x + b.width, y: b.y + b.height / 2 }, // e
    { x: b.x + b.width, y: b.y + b.height }, // se
    { x: b.x + b.width / 2, y: b.y + b.height }, // s
    { x: b.x, y: b.y + b.height }, // sw
    { x: b.x, y: b.y + b.height / 2 } // w
  ];
  context.save();
  context.setLineDash([]);
  context.fillStyle = '#1971c2';
  points.forEach(p => context.fillRect(p.x - half, p.y - half, size, size));
  context.restore();
};

// local bounds helper
const getElementBounds = (element) => {
  const { x1, y1, x2, y2, type } = element;
  let minX = Math.min(x1, x2);
  let minY = Math.min(y1, y2);
  let maxX = Math.max(x1, x2);
  let maxY = Math.max(y1, y2);
  if (type === ELEMENT_TYPES.FREEDRAW && element.points && element.points.length) {
    const xs = element.points.map(p => p.x);
    const ys = element.points.map(p => p.y);
    minX = Math.min(...xs); minY = Math.min(...ys);
    maxX = Math.max(...xs); maxY = Math.max(...ys);
  }
  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
};