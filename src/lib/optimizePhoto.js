// Reduce el archivo antes de transferirlo. Conserva el original si ya pesa menos.
export async function optimizePhoto(file, limit) {
  if (!globalThis.createImageBitmap) return file;
  const image = await createImageBitmap(file);
  try {
    const scale = Math.min(1, limit / Math.max(image.width, image.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    const result = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', 0.82));
    return result?.type === 'image/webp' && result.size < file.size ? result : file;
  } finally {
    image.close();
  }
}
