// Pure JavaScript QR Code Generator (Zero Dependencies)
// Based on QR Code Model 2 (ISO/IEC 18004)

// Precomputed GF(256) tables for Reed-Solomon error correction
const GF256_EXP = new Uint8Array(512)
const GF256_LOG = new Uint8Array(256)

;(function initGF() {
  let val = 1
  for (let i = 0; i < 255; i++) {
    GF256_EXP[i] = val
    GF256_LOG[val] = i
    val = (val << 1) ^ (val & 0x80 ? 0x11d : 0)
  }
  for (let i = 255; i < 512; i++) {
    GF256_EXP[i] = GF256_EXP[i - 255]
  }
})()

function gfMul(x, y) {
  if (x === 0 || y === 0) return 0
  return GF256_EXP[GF256_LOG[x] + GF256_LOG[y]]
}

function polyMul(p, q) {
  const r = new Uint8Array(p.length + q.length - 1)
  for (let i = 0; i < p.length; i++) {
    for (let j = 0; j < q.length; j++) {
      r[i + j] ^= gfMul(p[i], q[j])
    }
  }
  return r
}

function rsGeneratorPoly(degree) {
  let g = new Uint8Array([1])
  for (let i = 0; i < degree; i++) {
    g = polyMul(g, new Uint8Array([1, GF256_EXP[i]]))
  }
  return g
}

function rsCompute(data, numEc) {
  const gen = rsGeneratorPoly(numEc)
  const remainder = new Uint8Array(numEc)
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ remainder[0]
    remainder.copyWithin(0, 1)
    remainder[numEc - 1] = 0
    for (let j = 0; j < numEc; j++) {
      remainder[j] ^= gfMul(gen[j + 1], factor)
    }
  }
  return remainder
}

// Version specifications for Byte mode (Version 2: 25x25, Version 3: 29x29, Version 4: 33x33)
const VERSIONS = [
  null,
  { version: 1, size: 21, totalBytes: 26, dataBytes: 19, ecBytes: 7, numBlocks: 1 },
  { version: 2, size: 25, totalBytes: 44, dataBytes: 34, ecBytes: 10, numBlocks: 1 },
  { version: 3, size: 29, totalBytes: 70, dataBytes: 55, ecBytes: 15, numBlocks: 1 },
  { version: 4, size: 33, totalBytes: 100, dataBytes: 80, ecBytes: 20, numBlocks: 1 },
]

export function generateQRCodeMatrix(text) {
  // Convert text to UTF-8 bytes
  const utf8 = new TextEncoder().encode(text)
  const len = utf8.length

  // Choose smallest version that fits
  let spec = VERSIONS.find((v) => v && v.dataBytes - 2 >= len)
  if (!spec) spec = VERSIONS[4] // Fallback to v4 (up to 78 chars)

  const { size, dataBytes, ecBytes } = spec

  // Create BitBuffer for Byte Mode (0100) + length + data + terminator
  const bytes = new Uint8Array(dataBytes)
  let bitPos = 0

  function writeBits(val, numBits) {
    for (let i = numBits - 1; i >= 0; i--) {
      const bit = (val >> i) & 1
      const byteIdx = bitPos >> 3
      const bitIdx = 7 - (bitPos & 7)
      bytes[byteIdx] |= bit << bitIdx
      bitPos++
    }
  }

  writeBits(0b0100, 4) // Byte mode indicator
  writeBits(len, 8) // Length indicator (8 bits for V1-V9)
  for (let i = 0; i < len; i++) {
    writeBits(utf8[i], 8)
  }
  // Terminator
  writeBits(0, Math.min(4, dataBytes * 8 - bitPos))

  // Pad to byte boundary
  while (bitPos % 8 !== 0) {
    writeBits(0, 1)
  }

  // Pad bytes: 0xEC, 0x11
  let pad = 0xec
  while (bitPos < dataBytes * 8) {
    writeBits(pad, 8)
    pad = pad === 0xec ? 0x11 : 0xec
  }

  // Calculate Error Correction
  const ec = rsCompute(bytes, ecBytes)

  // Full codeword sequence
  const codewords = new Uint8Array(dataBytes + ecBytes)
  codewords.set(bytes, 0)
  codewords.set(ec, dataBytes)

  // Initialize Matrix
  const matrix = Array.from({ length: size }, () => new Int8Array(size).fill(-1))

  // 1. Draw Position Finder Patterns (7x7) + Separators
  function drawFinder(r, c) {
    for (let dr = -1; dr <= 7; dr++) {
      for (let dc = -1; dc <= 7; dc++) {
        const row = r + dr
        const col = c + dc
        if (row < 0 || row >= size || col < 0 || col >= size) continue
        if (dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6) {
          const isBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6
          const isCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4
          matrix[row][col] = isBorder || isCenter ? 1 : 0
        } else {
          matrix[row][col] = 0 // Separator
        }
      }
    }
  }

  drawFinder(0, 0)
  drawFinder(0, size - 7)
  drawFinder(size - 7, 0)

  // 2. Alignment pattern for Version >= 2
  if (spec.version >= 2) {
    const alignPos = spec.version === 2 ? 18 : spec.version === 3 ? 22 : 26
    for (let dr = -2; dr <= 2; dr++) {
      for (let dc = -2; dc <= 2; dc++) {
        const isBorder = Math.abs(dr) === 2 || Math.abs(dc) === 2
        const isCenter = dr === 0 && dc === 0
        matrix[alignPos + dr][alignPos + dc] = isBorder || isCenter ? 1 : 0
      }
    }
  }

  // 3. Timing patterns
  for (let i = 8; i < size - 8; i++) {
    if (matrix[6][i] === -1) matrix[6][i] = i % 2 === 0 ? 1 : 0
    if (matrix[i][6] === -1) matrix[i][6] = i % 2 === 0 ? 1 : 0
  }

  // 4. Dark Module
  matrix[4 * spec.version + 9][8] = 1

  // 5. Reserve Format Info areas (around finders)
  for (let i = 0; i <= 8; i++) {
    if (matrix[8][i] === -1) matrix[8][i] = 0
    if (matrix[i][8] === -1) matrix[i][8] = 0
  }
  for (let i = size - 8; i < size; i++) {
    if (matrix[8][i] === -1) matrix[8][i] = 0
    if (matrix[i][8] === -1) matrix[i][8] = 0
  }

  // 6. Place Data Codewords (zigzag from bottom-right)
  let cwIdx = 0
  let bitIdx = 7
  let upward = true

  for (let right = size - 1; right > 0; right -= 2) {
    if (right === 6) right-- // Skip vertical timing column
    const rows = upward
      ? Array.from({ length: size }, (_, i) => size - 1 - i)
      : Array.from({ length: size }, (_, i) => i)

    for (const r of rows) {
      for (let c = right; c >= right - 1; c--) {
        if (matrix[r][c] === -1) {
          let bit = 0
          if (cwIdx < codewords.length) {
            bit = (codewords[cwIdx] >> bitIdx) & 1
            bitIdx--
            if (bitIdx < 0) {
              bitIdx = 7
              cwIdx++
            }
          }
          // Mask 0: (row + col) % 2 === 0
          const mask = (r + c) % 2 === 0
          matrix[r][c] = (bit ^ (mask ? 1 : 0)) === 1 ? 1 : 0
        }
      }
    }
    upward = !upward
  }

  // 7. Format Information (Mask 0 + Error Correction L = 0b01)
  // Format string for (L, Mask 0) = 0x4e7b
  const formatBits = 0x4e7b
  for (let i = 0; i < 15; i++) {
    const bit = (formatBits >> i) & 1
    // Around top-left
    if (i < 6) matrix[8][i] = bit
    else if (i < 8) matrix[8][i + 1] = bit
    else if (i === 8) matrix[7][8] = bit
    else matrix[14 - i][8] = bit

    // Around top-right and bottom-left
    if (i < 8) matrix[size - 1 - i][8] = bit
    else matrix[8][size - 15 + i] = bit
  }

  return matrix
}
