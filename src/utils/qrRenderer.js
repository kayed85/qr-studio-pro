import QRCodeStyling from 'qr-code-styling';
import { jsPDF } from 'jspdf';

const TRANSPARENT_PIXEL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAAElFTkSuQmCC';

// Creates and returns a QRCodeStyling instance based on options
export function createQRInstance(options) {
  const {
    data = 'https://qr.io',
    width = 320,
    height = 320,
    margin = 10,
    qrType = 'canvas',
    dotsType = 'square',
    dotsColorType = 'single',
    dotsColor = '#000000',
    dotsColor2 = '#4F46E5',
    dotsGradientType = 'linear',
    dotsGradientRotation = 45,
    cornersSquareType = 'square',
    cornersSquareColor = '',
    cornersDotType = 'square',
    cornersDotColor = '',
    backgroundColor = '#ffffff',
    isTransparentBg = false,
    logo = null,
    logoSize = 0.28,
    logoMargin = 4,
    hideBackgroundDots = true,
    errorCorrectionLevel = 'Q'
  } = options;

  let dotsOptions = {
    type: dotsType,
  };

  if (dotsColorType === 'gradient') {
    dotsOptions.gradient = {
      type: dotsGradientType,
      rotation: (dotsGradientRotation * Math.PI) / 180,
      colorStops: [
        { offset: 0, color: dotsColor },
        { offset: 1, color: dotsColor2 }
      ]
    };
  } else {
    dotsOptions.color = dotsColor;
  }

  const cornersSquareOptions = {
    type: cornersSquareType,
    color: cornersSquareColor || dotsColor
  };

  const cornersDotOptions = {
    type: cornersDotType,
    color: cornersDotColor || dotsColor
  };

  const backgroundOptions = {
    color: isTransparentBg ? 'transparent' : backgroundColor
  };

  // If logo is present and user wants center cleared, use placeholder to clear dots
  // while we render the actual logo with high precision and sticker layer on top
  const hasLogo = Boolean(logo);
  const image = (hasLogo && hideBackgroundDots) ? TRANSPARENT_PIXEL : undefined;

  const imageOptions = {
    hideBackgroundDots: Boolean(hideBackgroundDots),
    imageSize: Math.max(0.15, Math.min(0.5, logoSize || 0.28)),
    margin: logoMargin || 4,
    crossOrigin: 'anonymous'
  };

  return new QRCodeStyling({
    width,
    height,
    type: qrType,
    data,
    margin,
    qrOptions: {
      typeNumber: 0,
      mode: 'Byte',
      errorCorrectionLevel: errorCorrectionLevel || 'Q'
    },
    image,
    imageOptions,
    dotsOptions,
    cornersSquareOptions,
    cornersDotOptions,
    backgroundOptions
  });
}

// Draws the logo and its background sticker / badge layer directly onto the canvas
export async function drawLogoOnCanvas(ctx, logoConfig, centerX, centerY, qrSize) {
  if (!logoConfig?.logo) return;

  const {
    logo,
    logoSize = 0.28,
    logoBgStyle = 'sticker', // 'sticker' | 'rounded' | 'circle' | 'none'
    logoBgColor = '#ffffff',
    logoPadding = 10,
    logoShadow = true,
    logoBorderRadius = 14,
  } = logoConfig;

  let logoImg;
  try {
    logoImg = await loadImage(logo);
  } catch (e) {
    console.error('Failed to load logo image:', e);
    return;
  }

  if (!logoImg || !logoImg.width || !logoImg.height) return;

  // Exact continuous scaling without integer clamping!
  const scale = Math.max(0.1, Math.min(0.55, Number(logoSize) || 0.28));
  const maxDim = qrSize * scale;
  const aspect = logoImg.width / logoImg.height;

  let logoW, logoH;
  if (aspect >= 1) {
    logoW = maxDim;
    logoH = maxDim / aspect;
  } else {
    logoH = maxDim;
    logoW = maxDim * aspect;
  }

  const logoX = centerX - logoW / 2;
  const logoY = centerY - logoH / 2;
  const scaledPadding = (Number(logoPadding) || 10) * (qrSize / 340);

  // 1. Draw Background Layer (Sticker / Rounded / Circle)
  if (logoBgStyle === 'sticker' && scaledPadding > 0) {
    // Generate an exact silhouette canvas of the PNG alpha channel in logoBgColor
    const offCanvas = document.createElement('canvas');
    offCanvas.width = Math.max(1, Math.round(logoW));
    offCanvas.height = Math.max(1, Math.round(logoH));
    const offCtx = offCanvas.getContext('2d');
    offCtx.drawImage(logoImg, 0, 0, offCanvas.width, offCanvas.height);
    offCtx.globalCompositeOperation = 'source-in';
    offCtx.fillStyle = logoBgColor || '#ffffff';
    offCtx.fillRect(0, 0, offCanvas.width, offCanvas.height);

    // Intermediate sticker canvas with NO SHADOW so the color is 100% PURE, BRIGHT & SOLID!
    const extraMargin = Math.ceil(scaledPadding + 6);
    const stickerCanvas = document.createElement('canvas');
    stickerCanvas.width = Math.ceil(logoW + extraMargin * 2);
    stickerCanvas.height = Math.ceil(logoH + extraMargin * 2);
    const sCtx = stickerCanvas.getContext('2d');

    const sLogoX = extraMargin;
    const sLogoY = extraMargin;

    // Radial dilated expansion without shadow contamination
    const steps = 36;
    const stepDist = Math.max(1, scaledPadding / 8);
    for (let r = scaledPadding; r >= 1; r -= stepDist) {
      for (let i = 0; i < steps; i++) {
        const angle = (i * 2 * Math.PI) / steps;
        const dx = Math.cos(angle) * r;
        const dy = Math.sin(angle) * r;
        sCtx.drawImage(offCanvas, sLogoX + dx, sLogoY + dy, logoW, logoH);
      }
    }
    // Solid fill center
    sCtx.drawImage(offCanvas, sLogoX, sLogoY, logoW, logoH);

    // Composite stickerCanvas onto main context
    const destX = centerX - stickerCanvas.width / 2;
    const destY = centerY - stickerCanvas.height / 2;

    if (logoShadow) {
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.22)';
      ctx.shadowBlur = Math.max(4, scaledPadding * 0.7);
      ctx.shadowOffsetY = Math.max(2, scaledPadding * 0.3);
      ctx.drawImage(stickerCanvas, destX, destY);
      ctx.restore();
    }

    // Draw the 100% pure, solid sticker on top (unaffected by shadow)
    ctx.drawImage(stickerCanvas, destX, destY);

  } else if (logoBgStyle === 'rounded') {
    const badgeW = logoW + scaledPadding * 2;
    const badgeH = logoH + scaledPadding * 2;
    const badgeX = centerX - badgeW / 2;
    const badgeY = centerY - badgeH / 2;
    const radius = Math.min((logoBorderRadius || 14) * (qrSize / 340), Math.min(badgeW, badgeH) / 2);

    if (logoShadow) {
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
      ctx.shadowBlur = Math.max(4, scaledPadding * 0.7);
      ctx.shadowOffsetY = Math.max(2, scaledPadding * 0.3);
      drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, radius, logoBgColor || '#ffffff');
      ctx.restore();
    }
    // Solid surface draw
    drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, radius, logoBgColor || '#ffffff');

  } else if (logoBgStyle === 'circle') {
    const radius = Math.max(logoW, logoH) / 2 + scaledPadding;

    if (logoShadow) {
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.2)';
      ctx.shadowBlur = Math.max(4, scaledPadding * 0.7);
      ctx.shadowOffsetY = Math.max(2, scaledPadding * 0.3);
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fillStyle = logoBgColor || '#ffffff';
      ctx.fill();
      ctx.restore();
    }
    // Solid surface draw
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
    ctx.fillStyle = logoBgColor || '#ffffff';
    ctx.fill();
  }

  // 2. Draw the actual logo on top with crisp resolution
  ctx.drawImage(logoImg, logoX, logoY, logoW, logoH);
}

// Renders the QR code together with the chosen Frame & Logo onto a canvas
export async function renderQRWithFrame(qrInstance, frameConfig, targetSize = 600, logoConfig = null) {
  const frameType = frameConfig?.type || 'none';
  const frameText = frameConfig?.text || 'SCAN ME';
  const frameBg = frameConfig?.bgColor || '#000000';
  const frameTextColor = frameConfig?.textColor || '#ffffff';

  // Get raw QR code as a blob/dataURL
  const qrBlob = await qrInstance.getRawData('png');
  const qrImg = await loadImage(URL.createObjectURL(qrBlob));

  if (frameType === 'none') {
    const canvas = document.createElement('canvas');
    canvas.width = targetSize;
    canvas.height = targetSize;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(qrImg, 0, 0, targetSize, targetSize);

    if (logoConfig?.logo) {
      await drawLogoOnCanvas(ctx, logoConfig, targetSize / 2, targetSize / 2, targetSize);
    }
    return canvas;
  }

  // Composite framed QR codes
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (frameType === 'bottom') {
    const padding = targetSize * 0.08;
    const bannerHeight = targetSize * 0.18;
    const totalWidth = targetSize + padding * 2;
    const totalHeight = targetSize + padding * 2 + bannerHeight;

    canvas.width = totalWidth;
    canvas.height = totalHeight;

    // Card background
    drawRoundedRect(ctx, 0, 0, totalWidth, totalHeight, 28, '#ffffff');

    // QR Image
    ctx.drawImage(qrImg, padding, padding, targetSize, targetSize);

    // Draw Logo & Sticker layer
    if (logoConfig?.logo) {
      await drawLogoOnCanvas(ctx, logoConfig, padding + targetSize / 2, padding + targetSize / 2, targetSize);
    }

    // Bottom Banner
    const bannerY = padding + targetSize + 6;
    drawRoundedRect(ctx, padding * 0.6, bannerY, totalWidth - padding * 1.2, bannerHeight - 6, 16, frameBg);

    // Banner Text
    ctx.fillStyle = frameTextColor;
    ctx.font = `bold ${Math.round(bannerHeight * 0.36)}px 'Cairo', 'Plus Jakarta Sans', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(frameText, totalWidth / 2, bannerY + (bannerHeight - 6) / 2);

    return canvas;
  }

  if (frameType === 'top') {
    const padding = targetSize * 0.08;
    const bannerHeight = targetSize * 0.18;
    const totalWidth = targetSize + padding * 2;
    const totalHeight = targetSize + padding * 2 + bannerHeight;

    canvas.width = totalWidth;
    canvas.height = totalHeight;

    // Card background
    drawRoundedRect(ctx, 0, 0, totalWidth, totalHeight, 28, '#ffffff');

    // Top Banner
    const bannerY = padding * 0.6;
    drawRoundedRect(ctx, padding * 0.6, bannerY, totalWidth - padding * 1.2, bannerHeight - 6, 16, frameBg);

    // Banner Text
    ctx.fillStyle = frameTextColor;
    ctx.font = `bold ${Math.round(bannerHeight * 0.36)}px 'Cairo', 'Plus Jakarta Sans', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(frameText, totalWidth / 2, bannerY + (bannerHeight - 6) / 2);

    // QR Image
    ctx.drawImage(qrImg, padding, padding + bannerHeight, targetSize, targetSize);

    // Draw Logo & Sticker layer
    if (logoConfig?.logo) {
      await drawLogoOnCanvas(ctx, logoConfig, padding + targetSize / 2, padding + bannerHeight + targetSize / 2, targetSize);
    }

    return canvas;
  }

  if (frameType === 'badge') {
    const padding = targetSize * 0.08;
    const pillHeight = targetSize * 0.15;
    const totalWidth = targetSize + padding * 2;
    const totalHeight = targetSize + padding * 2 + pillHeight + 14;

    canvas.width = totalWidth;
    canvas.height = totalHeight;

    // Shadowed base card
    drawRoundedRect(ctx, 0, 0, totalWidth, totalHeight, 36, '#ffffff');

    // QR Image
    ctx.drawImage(qrImg, padding, padding, targetSize, targetSize);

    // Draw Logo & Sticker layer
    if (logoConfig?.logo) {
      await drawLogoOnCanvas(ctx, logoConfig, padding + targetSize / 2, padding + targetSize / 2, targetSize);
    }

    // Pill Badge
    const pillWidth = Math.min(totalWidth - padding * 1.5, Math.max(targetSize * 0.7, 240));
    const pillX = (totalWidth - pillWidth) / 2;
    const pillY = padding + targetSize + 6;
    drawRoundedRect(ctx, pillX, pillY, pillWidth, pillHeight, pillHeight / 2, frameBg);

    // Pill Text
    ctx.fillStyle = frameTextColor;
    ctx.font = `bold ${Math.round(pillHeight * 0.4)}px 'Cairo', 'Plus Jakarta Sans', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(frameText, totalWidth / 2, pillY + pillHeight / 2);

    return canvas;
  }

  if (frameType === 'border') {
    const borderWidth = targetSize * 0.06;
    const bottomExtra = targetSize * 0.14;
    const totalWidth = targetSize + borderWidth * 2;
    const totalHeight = targetSize + borderWidth * 2 + bottomExtra;

    canvas.width = totalWidth;
    canvas.height = totalHeight;

    // Outer frame in frameBg
    drawRoundedRect(ctx, 0, 0, totalWidth, totalHeight, 32, frameBg);

    // Inner white cutout for QR
    drawRoundedRect(ctx, borderWidth, borderWidth, targetSize, targetSize, 20, '#ffffff');
    ctx.drawImage(qrImg, borderWidth, borderWidth, targetSize, targetSize);

    // Draw Logo & Sticker layer
    if (logoConfig?.logo) {
      await drawLogoOnCanvas(ctx, logoConfig, borderWidth + targetSize / 2, borderWidth + targetSize / 2, targetSize);
    }

    // Text in bottom border
    ctx.fillStyle = frameTextColor;
    ctx.font = `bold ${Math.round(bottomExtra * 0.42)}px 'Cairo', 'Plus Jakarta Sans', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(frameText, totalWidth / 2, targetSize + borderWidth * 2 + bottomExtra / 2 - 2);

    return canvas;
  }

  if (frameType === 'bubble') {
    const padding = targetSize * 0.08;
    const bubbleHeight = targetSize * 0.16;
    const totalWidth = targetSize + padding * 2;
    const totalHeight = targetSize + padding * 2 + bubbleHeight + 20;

    canvas.width = totalWidth;
    canvas.height = totalHeight;

    // Main Card
    drawRoundedRect(ctx, 0, 0, totalWidth, totalHeight, 28, '#ffffff');

    // Speech bubble on top
    const bubbleY = padding * 0.5;
    const bubbleWidth = totalWidth - padding * 1.4;
    const bubbleX = (totalWidth - bubbleWidth) / 2;
    drawRoundedRect(ctx, bubbleX, bubbleY, bubbleWidth, bubbleHeight, 18, frameBg);

    // Little triangular arrow pointing down to QR
    ctx.fillStyle = frameBg;
    ctx.beginPath();
    ctx.moveTo(totalWidth / 2 - 14, bubbleY + bubbleHeight);
    ctx.lineTo(totalWidth / 2 + 14, bubbleY + bubbleHeight);
    ctx.lineTo(totalWidth / 2, bubbleY + bubbleHeight + 12);
    ctx.closePath();
    ctx.fill();

    // Bubble Text
    ctx.fillStyle = frameTextColor;
    ctx.font = `bold ${Math.round(bubbleHeight * 0.38)}px 'Cairo', 'Plus Jakarta Sans', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(frameText, totalWidth / 2, bubbleY + bubbleHeight / 2);

    // QR Image
    ctx.drawImage(qrImg, padding, padding + bubbleHeight + 14, targetSize, targetSize);

    // Draw Logo & Sticker layer
    if (logoConfig?.logo) {
      await drawLogoOnCanvas(ctx, logoConfig, padding + targetSize / 2, padding + bubbleHeight + 14 + targetSize / 2, targetSize);
    }

    return canvas;
  }

  // Fallback
  canvas.width = targetSize;
  canvas.height = targetSize;
  ctx.drawImage(qrImg, 0, 0, targetSize, targetSize);
  if (logoConfig?.logo) {
    await drawLogoOnCanvas(ctx, logoConfig, targetSize / 2, targetSize / 2, targetSize);
  }
  return canvas;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (e) => reject(e);
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, width, height, radius, fill) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

// Download Canvas as PNG
export function downloadCanvasAsPNG(canvas, filename = 'qrcode.png') {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// Download Canvas as WebP
export function downloadCanvasAsWebP(canvas, filename = 'qrcode.webp') {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/webp', 0.95);
  link.click();
}

// Export as PDF
export function exportCanvasAsPDF(canvas, title = 'QR Code Document') {
  const imgData = canvas.toDataURL('image/png');
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  // Draw header title
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(18);
  pdf.text(title, pageWidth / 2, 28, { align: 'center' });

  // Draw QR in center
  const qrSizeMM = 120;
  const qrX = (pageWidth - qrSizeMM) / 2;
  const qrY = 50;

  pdf.addImage(imgData, 'PNG', qrX, qrY, qrSizeMM, qrSizeMM * (canvas.height / canvas.width));

  // Footer instructions
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(10);
  pdf.setTextColor(120, 120, 120);
  pdf.text('Scan with your smartphone camera to access link or details', pageWidth / 2, qrY + qrSizeMM * (canvas.height / canvas.width) + 20, { align: 'center' });

  pdf.save('qrcode-print.pdf');
}

// Copy Image to Clipboard
export async function copyCanvasToClipboard(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(async (blob) => {
      try {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': blob })
        ]);
        resolve(true);
      } catch (err) {
        reject(err);
      }
    });
  });
}
