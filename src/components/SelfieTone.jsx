import { useEffect, useRef, useState } from 'react';

// Private, in-browser skin tone estimate. The photo never leaves the device:
// it is drawn to a <canvas>, the visitor taps their cheek, and we average a small patch of pixels.

function srgbToLab([r, g, b]) {
  const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const [R, G, B] = [lin(r), lin(g), lin(b)];
  const X = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047;
  const Y = R * 0.2126 + G * 0.7152 + B * 0.0722;
  const Z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))];
}

const toHex = (rgb) => '#' + rgb.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

export function analyseSkin(rgb) {
  const [L, a, b] = srgbToLab(rgb);
  const hue = (Math.atan2(b, a) * 180) / Math.PI; // pinker = lower angle, more golden = higher
  const ita = (Math.atan((L - 50) / b) * 180) / Math.PI; // Individual Typology Angle (skin depth)
  const undertone = hue < 45 ? 'cool' : hue >= 56 ? 'warm' : 'neutral';
  const depth =
    ita > 55 ? 'Very fair' : ita > 41 ? 'Fair' : ita > 28 ? 'Light-medium (wheatish)' : ita > 10 ? 'Medium' : ita > -30 ? 'Dusky / deep' : 'Very deep';
  const lightingOk = L > 25 && L < 88;
  return { undertone, depth, hex: toHex(rgb), lightingOk };
}

function samplePatch(ctx, x, y, size = 14) {
  const half = Math.floor(size / 2);
  const { data } = ctx.getImageData(Math.max(0, x - half), Math.max(0, y - half), size, size);
  const px = [];
  for (let i = 0; i < data.length; i += 4) px.push([data[i], data[i + 1], data[i + 2]]);
  // Drop the brightest and darkest 20% (shine, shadows, pores) before averaging.
  px.sort((p, q) => (p[0] + p[1] + p[2]) - (q[0] + q[1] + q[2]));
  const trim = Math.floor(px.length * 0.2);
  const kept = px.slice(trim, px.length - trim);
  return [0, 1, 2].map((c) => kept.reduce((s, p) => s + p[c], 0) / kept.length);
}

const LABEL = { warm: 'Warm', cool: 'Cool', neutral: 'Neutral' };

export default function SelfieTone({ onResult }) {
  const canvasRef = useRef(null);
  const [src, setSrc] = useState(null);
  const [mark, setMark] = useState(null);
  const [res, setRes] = useState(null);

  useEffect(() => () => src && URL.revokeObjectURL(src), [src]);

  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setRes(null); setMark(null); onResult(null);
    setSrc(URL.createObjectURL(file));
  };

  useEffect(() => {
    if (!src) return;
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      const maxW = 520;
      const scale = Math.min(1, maxW / img.naturalWidth);
      canvas.width = Math.round(img.naturalWidth * scale);
      canvas.height = Math.round(img.naturalHeight * scale);
      canvas.getContext('2d', { willReadFrequently: true }).drawImage(img, 0, 0, canvas.width, canvas.height);
    };
    img.src = src;
  }, [src]);

  const onTap = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * canvas.width);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * canvas.height);
    const rgb = samplePatch(canvas.getContext('2d', { willReadFrequently: true }), x, y);
    const r = analyseSkin(rgb);
    setMark({ left: `${((e.clientX - rect.left) / rect.width) * 100}%`, top: `${((e.clientY - rect.top) / rect.height) * 100}%` });
    setRes(r);
    onResult(r);
  };

  return (
    <div className="selfie">
      <div className="selfie-head">
        <div>
          <h3>Optional: selfie scan</h3>
          <p className="muted">Take a selfie in natural daylight with no filter or makeup, then tap your cheek. <strong>Your photo stays on your phone</strong>: it is never uploaded or saved.</p>
        </div>
        <label className="btn btn-outline selfie-btn">
          📷 {src ? 'Change photo' : 'Add a selfie'}
          <input type="file" accept="image/*" capture="user" onChange={onFile} hidden />
        </label>
      </div>
      {src && (
        <div className="selfie-stage">
          <div className="selfie-canvas-wrap">
            <canvas ref={canvasRef} onClick={onTap} aria-label="Your photo. Tap your cheek to sample your skin tone." />
            {mark && <span className="selfie-mark" style={mark} />}
          </div>
          <div className="selfie-result">
            {!res && <p className="selfie-tip">👆 Tap the middle of your cheek (avoid shadows, shine and blush).</p>}
            {res && (
              <>
                <div className="selfie-swatch" style={{ background: res.hex }} />
                <p><strong>Estimated undertone:</strong> {LABEL[res.undertone]}</p>
                <p><strong>Skin depth:</strong> {res.depth}</p>
                {!res.lightingOk && <p className="selfie-warn">The light looks too dark or too bright. Try a daylight photo near a window for a better reading.</p>}
                <p className="form-note">An estimate only: camera, light and filters affect colour. Now answer the questions below; we combine both for your result.</p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
