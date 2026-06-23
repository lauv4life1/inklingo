const fs = require('fs');
const zlib = require('zlib');
const path = require('path');

const dir = path.join(__dirname, 'public');
if (!fs.existsSync(dir)) fs.mkdirSync(dir);

function createPNG(size) {
  const pixels = Buffer.alloc(size * size * 4, 0);
  const cx = size / 2, cy = size / 2, r = size * 0.42;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x - cx, dy = y - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const idx = (y * size + x) * 4;
      if (dist <= r) {
        const t = dist / r;
        pixels[idx]   = Math.round(24 + t * 10);
        pixels[idx+1] = Math.round(10 + t * 20);
        pixels[idx+2] = Math.round(50 + t * 40);
        pixels[idx+3] = 255;
        const nx = (x - cx) / r, ny = (y - cy) / r;
        // i dot
        if (Math.abs(nx + 0.15) < 0.06 && ny > -0.45 && ny < -0.30) {
          pixels[idx]=168; pixels[idx+1]=85; pixels[idx+2]=247;
        }
        // i stem
        if (Math.abs(nx + 0.15) < 0.05 && ny > -0.22 && ny < 0.30) {
          pixels[idx]=168; pixels[idx+1]=85; pixels[idx+2]=247;
        }
        // L1
        if (Math.abs(nx - 0.15) < 0.04 && ny > -0.15 && ny < 0.30) {
          pixels[idx]=34; pixels[idx+1]=211; pixels[idx+2]=238;
        }
        if (Math.abs(ny - 0.30) < 0.04 && nx > 0.15 && nx < 0.35) {
          pixels[idx]=34; pixels[idx+1]=211; pixels[idx+2]=238;
        }
        // L2
        if (Math.abs(nx - 0.45) < 0.04 && ny > -0.15 && ny < 0.30) {
          pixels[idx]=129; pixels[idx+1]=140; pixels[idx+2]=248;
        }
        if (Math.abs(ny - 0.30) < 0.04 && nx > 0.45 && nx < 0.65) {
          pixels[idx]=129; pixels[idx+1]=140; pixels[idx+2]=248;
        }
      }
    }
  }

  function crc32(buf) {
    let c = 0xffffffff;
    const t = new Int32Array(256);
    for (let n = 0; n < 256; n++) {
      let cv = n;
      for (let k = 0; k < 8; k++) cv = (cv & 1) ? (0xedb88320 ^ (cv >>> 1)) : (cv >>> 1);
      t[n] = cv;
    }
    for (let i = 0; i < buf.length; i++) c = t[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
    return c ^ 0xffffffff;
  }

  function chunk(type, data) {
    const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
    const tbd = Buffer.concat([Buffer.from(type), data]);
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(tbd) >>> 0);
    return Buffer.concat([len, tbd, crc]);
  }

  const sig = Buffer.from([137,80,78,71,13,10,26,10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6;

  const raw = Buffer.alloc(size * (size * 4 + 1));
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0;
    pixels.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }
  const compressed = zlib.deflateSync(raw);
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', compressed), chunk('IEND', Buffer.alloc(0))]);
}

fs.writeFileSync(path.join(dir, 'icon-192.png'), createPNG(192));
fs.writeFileSync(path.join(dir, 'icon-512.png'), createPNG(512));
console.log('Icons created in public/: icon-192.png, icon-512.png');
