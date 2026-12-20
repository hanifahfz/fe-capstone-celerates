import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  X,
  Move,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ArrowUpToLine,
  AlignVerticalJustifyCenter,
  ArrowDownToLine,
  Check,
} from 'lucide-react';
import Button from './Button';

const clamp = (val, min, max) => Math.min(max, Math.max(min, val));

/**
 * Modal interaktif untuk menggeser (pan) dan memperbesar (zoom) foto sebelum disimpan.
 * Mendukung mouse & sentuhan layar (mobile), serta menghasilkan File JPG/PNG siap unggah.
 */
export default function ImageCropModal({
  isOpen,
  imageSrc,
  fileName = 'foto.jpg',
  mimeType = 'image/jpeg',
  title = 'Atur Posisi Foto',
  subtitle = 'Geser gambar ke atas/bawah atau perbesar agar bagian penting terlihat jelas.',
  aspect = 16 / 9,
  aspectOptions = null, // opsional: [{ label: '16:9', value: 16/9 }, ...]
  maxOutputWidth = 1280,
  onCancel,
  onApply,
}) {
  const frameRef = useRef(null);
  const imgRef = useRef(null);
  const dragStateRef = useRef(null);

  const [selectedAspect, setSelectedAspect] = useState(aspect);
  const [frameSize, setFrameSize] = useState({ width: 0, height: 0 });
  const [natSize, setNatSize] = useState({ width: 0, height: 0 });
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [loadError, setLoadError] = useState('');

  const currentAspect =
    selectedAspect === 'original'
      ? natSize.width && natSize.height
        ? natSize.width / natSize.height
        : 1
      : selectedAspect;

  // Reset state setiap kali modal dibuka dengan gambar baru
  useEffect(() => {
    if (isOpen) {
      setSelectedAspect(aspect);
      setZoom(1);
      setOffset({ x: 0, y: 0 });
      setNatSize({ width: 0, height: 0 });
      setProcessing(false);
      setLoadError('');
    }
  }, [isOpen, imageSrc, aspect]);

  // Pantau ukuran nyata area dalam kotak crop (tanpa border) agar kalkulasi batas geser 100% akurat
  useEffect(() => {
    if (!isOpen || !frameRef.current) return undefined;
    const el = frameRef.current;

    const updateSize = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w > 0 && h > 0) {
        setFrameSize({ width: w, height: h });
      }
    };

    updateSize();
    const rafId = requestAnimationFrame(updateSize);
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [isOpen, currentAspect]);

  // Hitung skala dasar (cover) dan batas maksimum geser X/Y
  const getBounds = useCallback(
    (targetZoom = zoom) => {
      if (!frameSize.width || !frameSize.height || !natSize.width || !natSize.height) {
        return { scale: 1, dispW: 0, dispH: 0, maxX: 0, maxY: 0 };
      }
      const baseScale = Math.max(
        frameSize.width / natSize.width,
        frameSize.height / natSize.height
      );
      const scale = baseScale * targetZoom;
      const dispW = natSize.width * scale;
      const dispH = natSize.height * scale;
      const maxX = Math.max(0, (dispW - frameSize.width) / 2);
      const maxY = Math.max(0, (dispH - frameSize.height) / 2);
      return { scale, dispW, dispH, maxX, maxY };
    },
    [frameSize, natSize, zoom]
  );

  // Jaga offset tetap berada dalam batas ketika zoom atau ukuran frame berubah
  useEffect(() => {
    const { maxX, maxY } = getBounds(zoom);
    setOffset((prev) => ({
      x: clamp(prev.x, -maxX, maxX),
      y: clamp(prev.y, -maxY, maxY),
    }));
  }, [zoom, frameSize, natSize, currentAspect, getBounds]);

  // Tutup dengan tombol Escape
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !processing) {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, processing, onCancel]);

  // Zoom via scroll roda mouse tanpa memicu peringatan passive event listener
  useEffect(() => {
    if (!isOpen || !frameRef.current) return undefined;
    const el = frameRef.current;
    const onWheelZoom = (e) => {
      if (!natSize.width) return;
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.1 : -0.1;
      setZoom((prev) => Number(clamp(prev + delta, 1, 3).toFixed(2)));
    };
    el.addEventListener('wheel', onWheelZoom, { passive: false });
    return () => el.removeEventListener('wheel', onWheelZoom);
  }, [isOpen, natSize.width]);

  if (!isOpen || !imageSrc) return null;

  const { scale, dispW, dispH, maxX, maxY } = getBounds(zoom);

  const handleImageLoad = (e) => {
    const img = e.currentTarget;
    setNatSize({ width: img.naturalWidth, height: img.naturalHeight });
    setLoadError('');
  };

  const handlePointerDown = (e) => {
    if (processing || !natSize.width) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setIsDragging(true);
    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragStateRef.current) return;
    const { startX, startY, origX, origY } = dragStateRef.current;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    setOffset({
      x: clamp(origX + dx, -maxX, maxX),
      y: clamp(origY + dy, -maxY, maxY),
    });
  };

  const handlePointerUp = (e) => {
    if (!dragStateRef.current) return;
    try {
      e.currentTarget.releasePointerCapture?.(dragStateRef.current.pointerId);
    } catch {
      // Abaikan jika pointer capture sudah dilepas
    }
    dragStateRef.current = null;
    setIsDragging(false);
  };

  // Preset cepat posisi vertikal (Atas -> tampilkan bagian atas foto seperti papan nama toko)
  const alignTop = () => setOffset((prev) => ({ ...prev, y: maxY }));
  const alignCenter = () => setOffset({ x: 0, y: 0 });
  const alignBottom = () => setOffset((prev) => ({ ...prev, y: -maxY }));

  const handleReset = () => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
  };

  const handleApplyCrop = async () => {
    if (!imgRef.current || !natSize.width || !frameSize.width) return;
    setProcessing(true);
    setLoadError('');

    try {
      // Pemetaan presisi dari kotak tampilan (frameSize) ke koordinat piksel asli gambar
      const sx = clamp((dispW / 2 - frameSize.width / 2 - offset.x) / scale, 0, natSize.width);
      const sy = clamp((dispH / 2 - frameSize.height / 2 - offset.y) / scale, 0, natSize.height);
      const sw = Math.min(frameSize.width / scale, natSize.width - sx);
      const sh = Math.min(frameSize.height / scale, natSize.height - sy);

      const outW = Math.max(1, Math.min(maxOutputWidth, Math.round(sw)));
      const outH = Math.max(1, Math.round(outW / currentAspect));

      const canvas = document.createElement('canvas');
      canvas.width = outW;
      canvas.height = outH;
      const ctx = canvas.getContext('2d');

      const outMime = mimeType === 'image/png' ? 'image/png' : 'image/jpeg';
      if (outMime === 'image/jpeg') {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, outW, outH);
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(imgRef.current, sx, sy, sw, sh, 0, 0, outW, outH);

      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob(
          (result) => {
            if (result) resolve(result);
            else reject(new Error('Gagal memproses gambar.'));
          },
          outMime,
          outMime === 'image/jpeg' ? 0.9 : undefined
        );
      });

      const ext = outMime === 'image/png' ? '.png' : '.jpg';
      const baseName = (fileName || 'foto').replace(/\.[^.]+$/, '');
      const croppedFile = new File([blob], `${baseName}${ext}`, { type: outMime });
      const previewUrl = URL.createObjectURL(croppedFile);

      onApply({ file: croppedFile, previewUrl });
    } catch {
      setLoadError('Gagal memotong gambar. Silakan pilih ulang berkas foto dari perangkat Anda.');
    } finally {
      setProcessing(false);
    }
  };

  const quickBtnStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    padding: '6px 11px',
    borderRadius: '8px',
    border: '1px solid #D7E8DC',
    background: '#FFFFFF',
    color: 'var(--color-text-main)',
    fontSize: '12px',
    fontWeight: 600,
    cursor: 'pointer',
  };

  return (
    <div
      onClick={() => !processing && onCancel()}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(15, 23, 42, 0.65)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        zIndex: 10000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#FFFFFF',
          borderRadius: '18px',
          width: '100%',
          maxWidth: '580px',
          maxHeight: '92vh',
          overflowY: 'auto',
          padding: '22px',
          boxShadow: '0 24px 50px rgba(0, 0, 0, 0.25)',
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '12px',
          }}
        >
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#111827', margin: 0 }}>
              {title}
            </h3>
            <p style={{ fontSize: '12.5px', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              {subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => !processing && onCancel()}
            aria-label="Tutup"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              color: 'var(--color-text-muted)',
              flexShrink: 0,
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Pilihan rasio opsional (misalnya untuk Foto Produk) */}
        {Array.isArray(aspectOptions) && aspectOptions.length > 1 && (
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' }}>
            {aspectOptions.map((opt) => {
              const active =
                opt.value === 'original'
                  ? selectedAspect === 'original'
                  : typeof selectedAspect === 'number' && Math.abs(selectedAspect - opt.value) < 0.01;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => {
                    setSelectedAspect(opt.value);
                    setZoom(1);
                    setOffset({ x: 0, y: 0 });
                  }}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '999px',
                    border: active ? '1.5px solid var(--color-primary)' : '1px solid #D7E8DC',
                    background: active ? '#E8F5EC' : '#FFFFFF',
                    color: active ? 'var(--color-primary)' : 'var(--color-text-muted)',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Area Crop Interaktif */}
        <div
          ref={frameRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          style={{
            position: 'relative',
            width: '100%',
            maxWidth: `${Math.round(360 * currentAspect)}px`,
            aspectRatio: `${currentAspect}`,
            margin: '0 auto',
            borderRadius: '14px',
            overflow: 'hidden',
            background: '#111827',
            border: '2px solid var(--color-primary)',
            cursor: isDragging ? 'grabbing' : 'grab',
            touchAction: 'none',
            userSelect: 'none',
          }}
        >
          <img
            ref={imgRef}
            src={imageSrc}
            alt="Atur posisi foto"
            crossOrigin={
              imageSrc.startsWith('http://') || imageSrc.startsWith('https://')
                ? 'anonymous'
                : undefined
            }
            onLoad={handleImageLoad}
            onError={() => setLoadError('Gambar tidak dapat dimuat. Silakan pilih berkas lain.')}
            draggable={false}
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: dispW ? `${dispW}px` : '100%',
              height: dispH ? `${dispH}px` : '100%',
              maxWidth: 'none',
              maxHeight: 'none',
              transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
              pointerEvents: 'none',
              userSelect: 'none',
            }}
          />

          {/* Garis bantu rule-of-thirds tipis */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              backgroundImage:
                'linear-gradient(to right, transparent 33%, rgba(255,255,255,0.22) 33.3%, transparent 33.6%, transparent 66.3%, rgba(255,255,255,0.22) 66.6%, transparent 67%), linear-gradient(to bottom, transparent 33%, rgba(255,255,255,0.22) 33.3%, transparent 33.6%, transparent 66.3%, rgba(255,255,255,0.22) 66.6%, transparent 67%)',
            }}
          />

          {/* Petunjuk geser melayang */}
          <div
            style={{
              position: 'absolute',
              bottom: '10px',
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'rgba(17, 24, 39, 0.72)',
              color: '#FFFFFF',
              padding: '5px 12px',
              borderRadius: '999px',
              fontSize: '11.5px',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              pointerEvents: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            <Move size={13} /> Seret gambar untuk mengatur posisi
          </div>
        </div>

        {/* Kontrol cepat posisi vertikal & zoom */}
        <div
          style={{
            marginTop: '14px',
            padding: '12px 14px',
            borderRadius: '12px',
            background: '#F4FAF6',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          {/* Tombol cepat fokus Atas / Tengah / Bawah */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '8px',
            }}
          >
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-text-muted)' }}>
              Posisi Cepat:
            </span>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <button type="button" onClick={alignTop} style={quickBtnStyle}>
                <ArrowUpToLine size={13} /> Atas
              </button>
              <button type="button" onClick={alignCenter} style={quickBtnStyle}>
                <AlignVerticalJustifyCenter size={13} /> Tengah
              </button>
              <button type="button" onClick={alignBottom} style={quickBtnStyle}>
                <ArrowDownToLine size={13} /> Bawah
              </button>
              <button type="button" onClick={handleReset} style={quickBtnStyle} title="Reset">
                <RotateCcw size={13} /> Reset
              </button>
            </div>
          </div>

          {/* Slider Zoom */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              type="button"
              onClick={() => setZoom((z) => Number(clamp(z - 0.15, 1, 3).toFixed(2)))}
              aria-label="Perkecil"
              style={{
                ...quickBtnStyle,
                padding: '6px',
              }}
            >
              <ZoomOut size={15} />
            </button>
            <input
              type="range"
              min={1}
              max={3}
              step={0.02}
              value={zoom}
              onChange={(e) => setZoom(parseFloat(e.target.value))}
              style={{ flex: 1, accentColor: 'var(--color-primary)', cursor: 'pointer' }}
            />
            <button
              type="button"
              onClick={() => setZoom((z) => Number(clamp(z + 0.15, 1, 3).toFixed(2)))}
              aria-label="Perbesar"
              style={{
                ...quickBtnStyle,
                padding: '6px',
              }}
            >
              <ZoomIn size={15} />
            </button>
            <span
              style={{
                fontSize: '12px',
                fontWeight: 700,
                color: 'var(--color-primary)',
                minWidth: '42px',
                textAlign: 'right',
              }}
            >
              {Math.round(zoom * 100)}%
            </span>
          </div>
        </div>

        {loadError && (
          <div
            style={{
              marginTop: '10px',
              fontSize: '12.5px',
              color: 'var(--color-danger-text, #dc2626)',
            }}
          >
            {loadError}
          </div>
        )}

        {/* Tombol Aksi */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '10px',
            marginTop: '16px',
          }}
        >
          <Button type="button" variant="grey" size="sm" onClick={onCancel} disabled={processing}>
            Batal
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handleApplyCrop}
            disabled={processing || !natSize.width}
          >
            <Check size={15} /> {processing ? 'Memproses...' : 'Terapkan Foto'}
          </Button>
        </div>
      </div>
    </div>
  );
}
