import * as THREE from 'three';

const cache = new Map();

/**
 * Generates a soft radial glow texture for fireflies, candles, and ambient sprites.
 */
export function getGlowTexture() {
  if (cache.has('glow')) return cache.get('glow');
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 252, 230, 1)');
  grad.addColorStop(0.25, 'rgba(255, 224, 150, 0.72)');
  grad.addColorStop(0.6, 'rgba(255, 190, 90, 0.18)');
  grad.addColorStop(1, 'rgba(255, 180, 60, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set('glow', tex);
  return tex;
}

/**
 * Generates a subtle procedural stone cobble texture for garden pathways.
 */
export function getStonePathTexture() {
  if (cache.has('stone')) return cache.get('stone');
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#3b4a3f';
  ctx.fillRect(0, 0, size, size);

  const tones = ['#7d7768', '#8d8573', '#6e6a5d', '#988f7b', '#756f60'];
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 4; col++) {
      const x = col * 64 + (row % 2 === 0 ? 6 : 20);
      const y = row * 42 + 5;
      const w = 48 + Math.sin(row * 3 + col) * 4;
      const h = 30;
      ctx.fillStyle = tones[(row * 5 + col * 3) % tones.length];
      ctx.beginPath();
      ctx.roundRect(x % size, y, w, h, 8);
      ctx.fill();
      ctx.strokeStyle = 'rgba(40, 52, 42, 0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set('stone', tex);
  return tex;
}

/**
 * Generates an elegant placeholder artwork texture for a memory frame
 * when no real photograph URL has been provided yet.
 */
export function getMemoryPlaceholderTexture(memory) {
  const key = `mem-${memory.id}`;
  if (cache.has(key)) return cache.get(key);

  const w = 512;
  const h = 640;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const [c1, c2] = memory.palette || ['#d9a05b', '#2b4f41'];
  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, c2);
  grad.addColorStop(1, '#10241d');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Soft glowing orb
  const orb = ctx.createRadialGradient(w * 0.5, h * 0.42, 10, w * 0.5, h * 0.42, 190);
  orb.addColorStop(0, `${c1}bb`);
  orb.addColorStop(0.5, `${c1}38`);
  orb.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = orb;
  ctx.fillRect(0, 0, w, h);

  // Inner ornamental border
  ctx.strokeStyle = 'rgba(245, 216, 154, 0.45)';
  ctx.lineWidth = 3;
  ctx.strokeRect(28, 28, w - 56, h - 56);

  // Text
  ctx.fillStyle = '#f5d89a';
  ctx.textAlign = 'center';
  ctx.font = 'italic 36px Georgia, serif';
  ctx.fillText(memory.title, w / 2, h * 0.48);

  if (memory.date) {
    ctx.fillStyle = 'rgba(245, 216, 154, 0.65)';
    ctx.font = '18px sans-serif';
    ctx.fillText(memory.date, w / 2, h * 0.56);
  }

  // Subtle decorative sparkles
  for (let i = 0; i < 18; i++) {
    const sx = 50 + ((i * 89) % (w - 100));
    const sy = 50 + ((i * 137) % (h - 100));
    ctx.fillStyle = `rgba(255, 238, 190, ${0.25 + (i % 4) * 0.15})`;
    ctx.beginPath();
    ctx.arc(sx, sy, 2 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, tex);
  return tex;
}

/**
 * Generates a subtle procedural smartphone screen canvas texture for the 3D phone.
 */
export function getPhoneScreenTexture(active = false) {
  const key = `phone-${active ? 'on' : 'idle'}`;
  if (cache.has(key)) return cache.get(key);

  const w = 256;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, active ? '#153429' : '#0b1914');
  grad.addColorStop(1, '#07100c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Status bar
  ctx.fillStyle = 'rgba(245, 216, 154, 0.7)';
  ctx.font = 'bold 14px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('12:23', w / 2, 34);

  // Notification card
  ctx.fillStyle = active ? 'rgba(245, 216, 154, 0.22)' : 'rgba(255, 255, 255, 0.08)';
  ctx.beginPath();
  ctx.roundRect(18, 95, w - 36, 92, 16);
  ctx.fill();
  ctx.strokeStyle = 'rgba(245, 216, 154, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#f5d89a';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('New Message', 34, 126);
  ctx.fillStyle = 'rgba(247, 242, 231, 0.85)';
  ctx.font = '13px sans-serif';
  ctx.fillText(active ? 'Tap panni open pannu' : 'Oru message wait pannudhu...', 34, 154);

  // Chat bubbles preview
  ctx.fillStyle = 'rgba(245, 216, 154, 0.28)';
  ctx.beginPath();
  ctx.roundRect(68, 230, 168, 44, 14);
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.beginPath();
  ctx.roundRect(22, 290, 158, 44, 14);
  ctx.fill();

  ctx.fillStyle = 'rgba(245, 216, 154, 0.28)';
  ctx.beginPath();
  ctx.roundRect(82, 350, 154, 44, 14);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  cache.set(key, tex);
  return tex;
}
