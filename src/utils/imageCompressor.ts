/**
 * Client-side image compression helper so uploaded images stay well below
 * Firestore's 1MB per-document limit.
 */

export async function compressImageFile(
  file: File,
  maxDimension = 960,
  quality = 0.76
): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Sila pilih fail gambar sahaja (JPG, PNG atau WEBP).');
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') resolve(reader.result);
      else reject(new Error('Gagal membaca fail gambar.'));
    };
    reader.onerror = () => reject(new Error('Gagal membaca fail gambar.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Fail gambar tidak sah atau rosak.'));
    image.src = rawDataUrl;
  });

  const scale = Math.min(1, maxDimension / Math.max(img.width, img.height, 1));
  const targetW = Math.max(1, Math.round(img.width * scale));
  const targetH = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return rawDataUrl;

  ctx.drawImage(img, 0, 0, targetW, targetH);

  // Preserve transparency for PNG mascot assets if file is PNG and small enough
  const prefersPng = file.type === 'image/png';
  let output = canvas.toDataURL(prefersPng ? 'image/webp' : 'image/jpeg', quality);
  if (output.length > 260_000) {
    output = canvas.toDataURL('image/jpeg', 0.62);
  }
  if (output.length > 400_000) {
    const smallerCanvas = document.createElement('canvas');
    const ratio = Math.min(1, 640 / Math.max(targetW, targetH, 1));
    smallerCanvas.width = Math.max(1, Math.round(targetW * ratio));
    smallerCanvas.height = Math.max(1, Math.round(targetH * ratio));
    const sCtx = smallerCanvas.getContext('2d');
    if (sCtx) {
      sCtx.drawImage(canvas, 0, 0, smallerCanvas.width, smallerCanvas.height);
      output = smallerCanvas.toDataURL('image/jpeg', 0.6);
    }
  }
  if (output.length > 520_000) {
    throw new Error(
      'Gambar terlalu besar selepas dimampatkan. Sila guna gambar bersaiz lebih kecil atau masukkan pautan URL gambar (https://...).'
    );
  }
  return output;
}

export function estimateJsonBytes(value: unknown): number {
  try {
    return new Blob([JSON.stringify(value)]).size;
  } catch {
    return JSON.stringify(value).length;
  }
}

export function isSafeImageUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('/assets/') ||
    trimmed.startsWith('data:image/')
  );
}
