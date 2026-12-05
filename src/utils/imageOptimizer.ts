export interface OptimizedImageResult {
  dataUrl: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp';
  width: number;
  height: number;
  originalBytes: number;
  optimizedBytes: number;
}

const MAX_DIMENSION = 1280;
const JPEG_QUALITY = 0.85;

/**
 * Resizes oversized screenshots and compresses them for fast OCR + Gemini Vision latency
 * while keeping text crisp and readable.
 */
export async function optimizeScreenshotImage(file: File): Promise<OptimizedImageResult> {
  const originalDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('Invalid or corrupted screenshot image.'));
    el.src = originalDataUrl;
  });

  const srcWidth = img.naturalWidth || img.width;
  const srcHeight = img.naturalHeight || img.height;

  // If image is already compact (< 220 KB) and within dimension limits, keep it as-is
  if (file.size <= 220 * 1024 && srcWidth <= MAX_DIMENSION && srcHeight <= MAX_DIMENSION) {
    const safeMime =
      file.type === 'image/png' || file.type === 'image/webp' ? file.type : 'image/jpeg';
    return {
      dataUrl: originalDataUrl,
      mimeType: safeMime,
      width: srcWidth,
      height: srcHeight,
      originalBytes: file.size,
      optimizedBytes: file.size,
    };
  }

  const scale = Math.min(1, MAX_DIMENSION / Math.max(srcWidth, srcHeight));
  const targetWidth = Math.max(1, Math.round(srcWidth * scale));
  const targetHeight = Math.max(1, Math.round(srcHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return {
      dataUrl: originalDataUrl,
      mimeType: file.type === 'image/png' ? 'image/png' : 'image/jpeg',
      width: srcWidth,
      height: srcHeight,
      originalBytes: file.size,
      optimizedBytes: file.size,
    };
  }

  // White background preserves text legibility on transparent PNG screenshots
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, targetWidth, targetHeight);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

  const compressedDataUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY);
  const base64Body = compressedDataUrl.split(',')[1] ?? '';
  const optimizedBytes = Math.round((base64Body.length * 3) / 4);

  return {
    dataUrl: compressedDataUrl,
    mimeType: 'image/jpeg',
    width: targetWidth,
    height: targetHeight,
    originalBytes: file.size,
    optimizedBytes,
  };
}
