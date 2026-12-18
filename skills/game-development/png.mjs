/**
 * png.mjs: just enough PNG to look at game frames without a dependency.
 *
 * The skill runs from a seeded folder on the user's machine, where nothing was
 * `npm install`ed, and the extension deliberately ships no image library (see
 * core/engine/image-read.ts on why sharp was taken out). Node's built-in zlib
 * is all a PNG needs, so frames are decoded and re-encoded here to:
 *   - downscale a capture before the model reads it (providers shrink large
 *     images silently, and then every coordinate the model reads off the
 *     picture is wrong by that factor),
 *   - tile a burst of frames into one contact sheet (one image read instead
 *     of six, and motion is visible at a glance),
 *   - say whether two frames differ, and where (the cheapest answer to "did my
 *     key press do anything?").
 *
 * Supports 8-bit grayscale, RGB, palette, gray+alpha and RGBA, non-interlaced:
 * what System.Drawing, ffmpeg, ImageMagick and screencapture write. Anything
 * else is refused with a message, never guessed at.
 */
import { inflateSync, deflateSync } from 'node:zlib'
import { readFileSync, writeFileSync } from 'node:fs'

const SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])

// ── CRC32 (PNG chunk checksum) ───────────────────────────────────────────────
const CRC_TABLE = (() => {
  const t = new Uint32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c >>> 0
  }
  return t
})()
function crc32(buf) {
  let c = 0xffffffff
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

/** @returns {{width:number,height:number,data:Buffer}} RGB, 3 bytes per pixel */
export function decodePng(buf) {
  if (!buf.subarray(0, 8).equals(SIG)) throw new Error('not a PNG file')
  let pos = 8
  let width = 0, height = 0, depth = 0, ctype = 0, interlace = 0
  let palette = null
  const idat = []
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos)
    const type = buf.toString('latin1', pos + 4, pos + 8)
    const body = buf.subarray(pos + 8, pos + 8 + len)
    pos += 12 + len
    if (type === 'IHDR') {
      width = body.readUInt32BE(0); height = body.readUInt32BE(4)
      depth = body[8]; ctype = body[9]; interlace = body[12]
    } else if (type === 'PLTE') palette = body
    else if (type === 'IDAT') idat.push(body)
    else if (type === 'IEND') break
  }
  if (depth !== 8) throw new Error(`PNG bit depth ${depth} not supported (8 only)`)
  if (interlace) throw new Error('interlaced PNG not supported')
  const channels = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[ctype]
  if (!channels) throw new Error(`PNG colour type ${ctype} not supported`)
  if (ctype === 3 && !palette) throw new Error('palette PNG without PLTE')
  const raw = inflateSync(Buffer.concat(idat))
  const stride = width * channels
  const cur = Buffer.alloc(stride)
  const prev = Buffer.alloc(stride)
  const out = Buffer.alloc(width * height * 3)
  let rp = 0
  for (let y = 0; y < height; y++) {
    const filter = raw[rp++]
    for (let x = 0; x < stride; x++) {
      const a = x >= channels ? cur[x - channels] : 0
      const b = prev[x]
      const c = x >= channels ? prev[x - channels] : 0
      let v = raw[rp++]
      switch (filter) {
        case 0: break
        case 1: v += a; break
        case 2: v += b; break
        case 3: v += (a + b) >> 1; break
        case 4: {
          const p = a + b - c
          const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c)
          v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c
          break
        }
        default: throw new Error(`bad PNG filter ${filter}`)
      }
      cur[x] = v & 0xff
    }
    for (let x = 0; x < width; x++) {
      const o = (y * width + x) * 3
      const s = x * channels
      if (ctype === 2 || ctype === 6) { out[o] = cur[s]; out[o + 1] = cur[s + 1]; out[o + 2] = cur[s + 2] }
      else if (ctype === 3) { const i = cur[s] * 3; out[o] = palette[i]; out[o + 1] = palette[i + 1]; out[o + 2] = palette[i + 2] }
      else { out[o] = out[o + 1] = out[o + 2] = cur[s] }   // gray, gray+alpha
    }
    cur.copy(prev)
  }
  return { width, height, data: out }
}

export function encodePng({ width, height, data }) {
  const stride = width * 3
  const raw = Buffer.alloc((stride + 1) * height)
  for (let y = 0; y < height; y++) {
    // Filter 1 (Sub) on every row: screen captures are mostly flat runs, and
    // Sub turns them into zeros that deflate well. Cheap and good enough.
    const ro = y * (stride + 1)
    raw[ro] = 1
    for (let x = 0; x < stride; x++) {
      const v = data[y * stride + x]
      const left = x >= 3 ? data[y * stride + x - 3] : 0
      raw[ro + 1 + x] = (v - left) & 0xff
    }
  }
  const chunk = (type, body) => {
    const len = Buffer.alloc(4); len.writeUInt32BE(body.length)
    const tb = Buffer.concat([Buffer.from(type, 'latin1'), body])
    const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(tb))
    return Buffer.concat([len, tb, crc])
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4)
  ihdr[8] = 8; ihdr[9] = 2; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0
  return Buffer.concat([SIG, chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw, { level: 6 })), chunk('IEND', Buffer.alloc(0))])
}

export const readPng = (path) => decodePng(readFileSync(path))
export const writePng = (path, img) => writeFileSync(path, encodePng(img))

/** Area-average downscale to `width` (keeps aspect). Returns the input if already small enough. */
export function scaleTo(img, width) {
  if (img.width <= width) return img
  const w = Math.max(1, Math.round(width))
  const h = Math.max(1, Math.round(img.height * (w / img.width)))
  const out = Buffer.alloc(w * h * 3)
  const fx = img.width / w, fy = img.height / h
  for (let y = 0; y < h; y++) {
    const y0 = Math.floor(y * fy), y1 = Math.max(y0 + 1, Math.floor((y + 1) * fy))
    for (let x = 0; x < w; x++) {
      const x0 = Math.floor(x * fx), x1 = Math.max(x0 + 1, Math.floor((x + 1) * fx))
      let r = 0, g = 0, b = 0, n = 0
      for (let yy = y0; yy < y1 && yy < img.height; yy++) {
        for (let xx = x0; xx < x1 && xx < img.width; xx++) {
          const o = (yy * img.width + xx) * 3
          r += img.data[o]; g += img.data[o + 1]; b += img.data[o + 2]; n++
        }
      }
      const o = (y * w + x) * 3
      out[o] = r / n; out[o + 1] = g / n; out[o + 2] = b / n
    }
  }
  return { width: w, height: h, data: out }
}

export function crop(img, { x, y, w, h }) {
  const x0 = Math.max(0, Math.min(img.width - 1, Math.round(x)))
  const y0 = Math.max(0, Math.min(img.height - 1, Math.round(y)))
  const cw = Math.max(1, Math.min(img.width - x0, Math.round(w)))
  const ch = Math.max(1, Math.min(img.height - y0, Math.round(h)))
  const out = Buffer.alloc(cw * ch * 3)
  for (let yy = 0; yy < ch; yy++) {
    img.data.copy(out, yy * cw * 3, ((y0 + yy) * img.width + x0) * 3, ((y0 + yy) * img.width + x0 + cw) * 3)
  }
  return { width: cw, height: ch, data: out }
}

/**
 * Tile frames left-to-right, top-to-bottom into one image no wider than
 * `maxWidth`. Each tile gets a 1-based index drawn in its corner so the model
 * can say "frame 3" and mean the same picture the listing calls frame 3.
 */
export function contactSheet(frames, { maxWidth = 1280, gutter = 6 } = {}) {
  if (!frames.length) throw new Error('no frames')
  const cols = frames.length <= 2 ? frames.length : frames.length <= 4 ? 2 : 3
  const rows = Math.ceil(frames.length / cols)
  const tileW = Math.floor((maxWidth - gutter * (cols + 1)) / cols)
  const tiles = frames.map((f) => scaleTo(f, tileW))
  const tileH = Math.max(...tiles.map((t) => t.height))
  const W = cols * tileW + gutter * (cols + 1)
  const H = rows * tileH + gutter * (rows + 1)
  const data = Buffer.alloc(W * H * 3, 24)
  tiles.forEach((t, i) => {
    const cx = gutter + (i % cols) * (tileW + gutter)
    const cy = gutter + Math.floor(i / cols) * (tileH + gutter)
    for (let y = 0; y < t.height; y++) t.data.copy(data, ((cy + y) * W + cx) * 3, y * t.width * 3, (y + 1) * t.width * 3)
    drawNumber(data, W, cx + 4, cy + 4, i + 1)
  })
  return { width: W, height: H, data, cols, rows, tileW, tileH }
}

// 3x5 digit glyphs, drawn at 3x scale on a dark plate: legible after any
// provider-side downscale, and no font needed.
const DIGITS = ['111101101101111', '010110010010111', '111001111100111', '111001111001111', '101101111001001',
  '111100111001111', '111100111101111', '111001001001001', '111101111101111', '111101111001111']
function drawNumber(data, W, x, y, n) {
  const s = String(n), scale = 3
  const pw = s.length * 4 * scale + scale, ph = 5 * scale + 2 * scale
  for (let yy = 0; yy < ph; yy++) for (let xx = 0; xx < pw; xx++) {
    const o = ((y + yy) * W + (x + xx)) * 3
    if (o + 2 < data.length) { data[o] = 0; data[o + 1] = 0; data[o + 2] = 0 }
  }
  ;[...s].forEach((ch, ci) => {
    const g = DIGITS[Number(ch)]
    for (let gy = 0; gy < 5; gy++) for (let gx = 0; gx < 3; gx++) {
      if (g[gy * 3 + gx] !== '1') continue
      for (let sy = 0; sy < scale; sy++) for (let sx = 0; sx < scale; sx++) {
        const px = x + scale + ci * 4 * scale + gx * scale + sx
        const py = y + scale + gy * scale + sy
        const o = (py * W + px) * 3
        if (o + 2 < data.length) { data[o] = 255; data[o + 1] = 220; data[o + 2] = 0 }
      }
    }
  })
}

/**
 * How much of the picture changed between two frames, and where.
 * Compares on a coarse grid (every `step` px) so a 1080p pair costs ~0.1s.
 * `threshold` is per-channel difference that counts as change; small enough
 * for a sprite moving, large enough to ignore compression noise.
 */
export function diff(a, b, { step = 4, threshold = 24 } = {}) {
  if (a.width !== b.width || a.height !== b.height) {
    return { comparable: false, reason: `sizes differ (${a.width}x${a.height} vs ${b.width}x${b.height})` }
  }
  let changed = 0, total = 0
  let minX = Infinity, minY = Infinity, maxX = -1, maxY = -1
  for (let y = 0; y < a.height; y += step) {
    for (let x = 0; x < a.width; x += step) {
      const o = (y * a.width + x) * 3
      total++
      if (Math.abs(a.data[o] - b.data[o]) > threshold || Math.abs(a.data[o + 1] - b.data[o + 1]) > threshold ||
          Math.abs(a.data[o + 2] - b.data[o + 2]) > threshold) {
        changed++
        if (x < minX) minX = x; if (y < minY) minY = y
        if (x > maxX) maxX = x; if (y > maxY) maxY = y
      }
    }
  }
  const pct = total ? (100 * changed) / total : 0
  return {
    comparable: true,
    changedPct: Math.round(pct * 100) / 100,
    box: changed ? { x: minX, y: minY, w: maxX - minX + step, h: maxY - minY + step } : null,
  }
}

/** True if nearly every sampled pixel is the same colour (black/blank capture). */
export function isUniform(img, { step = 16 } = {}) {
  const r0 = img.data[0], g0 = img.data[1], b0 = img.data[2]
  let same = 0, total = 0
  for (let y = 0; y < img.height; y += step) for (let x = 0; x < img.width; x += step) {
    const o = (y * img.width + x) * 3
    total++
    if (Math.abs(img.data[o] - r0) < 6 && Math.abs(img.data[o + 1] - g0) < 6 && Math.abs(img.data[o + 2] - b0) < 6) same++
  }
  return total > 0 && same / total > 0.995
}
