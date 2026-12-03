(() => {
  'use strict';

  const HUES = [
    [0, 225, 255], [15, 235, 225], [20, 205, 195], [0, 160, 155],
    [20, 165, 105], [45, 210, 125], [110, 235, 170], [120, 255, 210],
    [45, 175, 220], [35, 130, 240], [70, 110, 235], [90, 165, 245],
    [160, 200, 255], [75, 75, 180], [90, 65, 215], [125, 90, 235],
    [160, 120, 245], [95, 45, 165], [160, 55, 225], [200, 45, 215],
    [240, 45, 205], [255, 50, 175], [250, 90, 180], [240, 95, 160],
    [255, 135, 155], [255, 120, 110], [255, 145, 100], [245, 175, 95],
    [250, 195, 125], [255, 215, 165], [255, 225, 120], [255, 230, 75],
    [236, 220, 195], [247, 226, 201], [242, 208, 174], [238, 197, 164],
  ];
  const ANCHORS = [
    [0.20, 0.22, 0.16, 0.20, 45, 145, 220],
    [0.29, 0.40, 0.16, 0.20, 20, 190, 185],
    [0.79, 0.30, 0.17, 0.22, 175, 85, 205],
    [0.84, 0.52, 0.17, 0.22, 240, 150, 100],
    [0.25, 0.72, 0.17, 0.22, 70, 190, 170],
    [0.36, 0.87, 0.18, 0.20, 55, 175, 125],
    [0.78, 0.78, 0.18, 0.20, 230, 105, 165],
  ];
  const HAIR_ZONE_ANCHORS = [
    [
      [0.32, 0.18, 0.12, 0.14, 95, 55, 190],
      [0.39, 0.12, 0.12, 0.13, 125, 85, 235],
      [0.46, 0.09, 0.12, 0.12, 175, 135, 250],
      [0.53, 0.08, 0.12, 0.12, 70, 155, 245],
      [0.60, 0.09, 0.12, 0.12, 35, 195, 230],
      [0.67, 0.12, 0.12, 0.13, 210, 95, 205],
      [0.74, 0.16, 0.12, 0.14, 250, 115, 165],
      [0.80, 0.23, 0.12, 0.15, 250, 195, 125],
    ],
    [
      [0.42, 0.30, 0.12, 0.13, 55, 155, 245],
      [0.40, 0.36, 0.12, 0.13, 0, 220, 245],
      [0.38, 0.42, 0.12, 0.13, 25, 195, 205],
      [0.37, 0.48, 0.12, 0.13, 0, 155, 150],
      [0.36, 0.54, 0.12, 0.13, 25, 190, 115],
      [0.35, 0.59, 0.12, 0.13, 85, 225, 165],
    ],
    [
      [0.69, 0.30, 0.12, 0.13, 100, 75, 220],
      [0.70, 0.36, 0.12, 0.13, 145, 70, 245],
      [0.71, 0.42, 0.12, 0.13, 210, 45, 220],
      [0.72, 0.48, 0.12, 0.13, 250, 75, 180],
      [0.73, 0.53, 0.12, 0.13, 255, 125, 145],
      [0.75, 0.58, 0.12, 0.13, 250, 195, 125],
    ],
  ];
  const FEATHER_ANCHORS = [
    [0.31, 0.50, 0.09, 0.11, 0, 225, 255],
    [0.34, 0.53, 0.09, 0.11, 20, 205, 195],
    [0.37, 0.56, 0.09, 0.11, 20, 165, 105],
    [0.40, 0.59, 0.09, 0.11, 70, 210, 145],
    [0.43, 0.62, 0.09, 0.11, 45, 175, 220],
    [0.46, 0.65, 0.09, 0.11, 35, 130, 240],
    [0.49, 0.68, 0.09, 0.11, 90, 65, 215],
    [0.52, 0.71, 0.09, 0.11, 160, 55, 225],
    [0.54, 0.74, 0.09, 0.11, 240, 45, 205],
    [0.56, 0.77, 0.09, 0.11, 255, 95, 165],
    [0.57, 0.80, 0.09, 0.11, 255, 145, 100],
    [0.55, 0.83, 0.09, 0.11, 250, 205, 145],
  ];
  const DRESS_ANCHORS = [
    [0.20, 0.54, 0.12, 0.14, 55, 155, 245],
    [0.20, 0.61, 0.12, 0.14, 0, 210, 220],
    [0.20, 0.68, 0.12, 0.14, 20, 165, 105],
    [0.22, 0.75, 0.12, 0.14, 60, 215, 145],
    [0.24, 0.82, 0.12, 0.14, 35, 130, 240],
    [0.29, 0.90, 0.13, 0.14, 75, 90, 215],
    [0.76, 0.54, 0.12, 0.14, 125, 90, 235],
    [0.80, 0.61, 0.12, 0.14, 200, 45, 215],
    [0.83, 0.68, 0.12, 0.14, 250, 75, 180],
    [0.85, 0.75, 0.12, 0.14, 255, 130, 150],
    [0.85, 0.82, 0.13, 0.14, 210, 80, 205],
  ];
  const FACE_WARM_ANCHORS = [
    [0.48, 0.19, 0.09, 0.07, 247, 226, 201],
    [0.43, 0.27, 0.08, 0.07, 242, 208, 174],
    [0.57, 0.27, 0.08, 0.07, 247, 226, 201],
    [0.51, 0.36, 0.09, 0.06, 238, 197, 164],
  ];
  const SURFACE_WARM_ANCHORS = [
    [0.27, 0.54, 0.10, 0.08, 247, 226, 201],
    [0.70, 0.57, 0.10, 0.08, 242, 208, 174],
    [0.78, 0.65, 0.11, 0.09, 236, 220, 195],
    [0.35, 0.71, 0.10, 0.08, 238, 197, 164],
  ];
  const HUE_COUNT = HUES.length;
  const MAX_DELAY = 0.62;
  const DURATION = 2.85;
  const R_HAIR = 1;
  const R_FACE = 2;
  const R_EYE_L = 3;
  const R_EYE_R = 4;
  const R_BODY = 7;
  const R_AURA = 8;
  const R_NECK = 9;
  const FEATHER_POLYGON = [
    [0.30, 0.48], [0.37, 0.46], [0.45, 0.49], [0.51, 0.55],
    [0.55, 0.61], [0.56, 0.68], [0.60, 0.80], [0.55, 0.85],
    [0.50, 0.80], [0.43, 0.74], [0.36, 0.68], [0.31, 0.61],
  ];
  const NEIGHBOR_X = [-1, 0, 1, -1, 1, -1, 0, 1];
  const NEIGHBOR_Y = [-1, -1, -1, 0, 0, 1, 1, 1];
  const ORTHOGONAL_X = [-1, 1, 0, 0];
  const ORTHOGONAL_Y = [0, 0, -1, 1];

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function hash01(value) {
    const seed = Math.sin(value * 127.1 + 311.7) * 43758.5453123;
    return seed - Math.floor(seed);
  }

  function smoothstep(value) {
    const t = clamp(value, 0, 1);
    return t * t * (3 - 2 * t);
  }

  function insidePolygon(x, y) {
    let inside = false;
    for (let i = 0, j = FEATHER_POLYGON.length - 1; i < FEATHER_POLYGON.length; j = i++) {
      const a = FEATHER_POLYGON[i];
      const b = FEATHER_POLYGON[j];
      if ((a[1] > y) !== (b[1] > y)
        && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0]) {
        inside = !inside;
      }
    }
    return inside;
  }

  function buildDistanceMap(seeds, cols, rows, limit) {
    const size = cols * rows;
    const distances = new Uint8Array(size);
    distances.fill(255);
    const queue = new Int32Array(size);
    let tail = 0;

    for (let i = 0; i < size; i++) {
      if (seeds[i]) {
        distances[i] = 0;
        queue[tail++] = i;
      }
    }

    for (let head = 0; head < tail; head++) {
      const position = queue[head];
      const distance = distances[position];
      if (distance >= limit) continue;
      const x = position % cols;
      const y = (position / cols) | 0;
      for (let n = 0; n < NEIGHBOR_X.length; n++) {
        const nx = x + NEIGHBOR_X[n];
        const ny = y + NEIGHBOR_Y[n];
        if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) continue;
        const next = ny * cols + nx;
        if (distances[next] !== 255) continue;
        distances[next] = distance + 1;
        queue[tail++] = next;
      }
    }
    return distances;
  }

  function create(data) {
    const cells = data.cells;
    const count = cells.length;
    const cols = data.cols;
    const rows = data.rows;
    const gridSize = cols * rows;
    const targetR = new Uint8Array(count);
    const targetG = new Uint8Array(count);
    const targetB = new Uint8Array(count);
    const hueBucket = new Uint8Array(count);
    const targetStrength = new Float32Array(count);
    const hairRibbon = new Uint8Array(count);
    const progress = new Float32Array(count);
    const from = new Float32Array(count);
    const delays = new Float32Array(count);
    const regionGrid = new Uint8Array(gridSize);
    const luminanceGrid = new Uint8Array(gridSize);
    const hairSeeds = new Uint8Array(gridSize);
    const bodySeeds = new Uint8Array(gridSize);
    const faceSeeds = new Uint8Array(gridSize);
    const hairEdgeCell = new Uint8Array(count);
    const bodyEdgeCell = new Uint8Array(count);
    const featherCell = new Uint8Array(count);
    const edgeStrength = new Uint8Array(count);
    const hairParticleSeeds = new Int32Array(count);
    const featherParticleSeeds = new Int32Array(count);
    const dressParticleSeeds = new Int32Array(count);
    let hairParticleSeedCount = 0;
    let featherParticleSeedCount = 0;
    let dressParticleSeedCount = 0;

    for (let i = 0; i < count; i++) {
      const cell = cells[i];
      const position = cell[1] * cols + cell[0];
      regionGrid[position] = cell[4];
      luminanceGrid[position] = cell[3];
      if (cell[4] === R_FACE || cell[4] === R_EYE_L || cell[4] === R_EYE_R) {
        faceSeeds[position] = 1;
      }
      if (insidePolygon((cell[0] + 0.5) / cols, (cell[1] + 0.5) / rows)) {
        featherCell[i] = 1;
      }
    }

    for (let i = 0; i < count; i++) {
      const cell = cells[i];
      const position = cell[1] * cols + cell[0];
      const region = cell[4];
      if (region === R_HAIR && cell[8] === 1) {
        let externalEdge = false;
        for (let n = 0; n < NEIGHBOR_X.length; n++) {
          const x = cell[0] + NEIGHBOR_X[n];
          const y = cell[1] + NEIGHBOR_Y[n];
          if (x < 0 || x >= cols || y < 0 || y >= rows) {
            externalEdge = true;
            break;
          }
          const neighborRegion = regionGrid[y * cols + x];
          if (neighborRegion !== R_HAIR && neighborRegion !== R_FACE
            && neighborRegion !== R_EYE_L && neighborRegion !== R_EYE_R
            && neighborRegion !== R_NECK) {
            externalEdge = true;
            break;
          }
        }
        if (externalEdge) {
          hairSeeds[position] = 1;
          hairEdgeCell[i] = 1;
        }
      } else if (region === R_BODY) {
        for (let n = 0; n < ORTHOGONAL_X.length; n++) {
          const x = cell[0] + ORTHOGONAL_X[n];
          const y = cell[1] + ORTHOGONAL_Y[n];
          if (x < 0 || x >= cols || y < 0 || y >= rows) {
            bodySeeds[position] = 1;
            bodyEdgeCell[i] = 1;
            break;
          }
          const neighborRegion = regionGrid[y * cols + x];
          if (neighborRegion !== R_BODY && neighborRegion !== R_NECK
            && neighborRegion !== R_FACE) {
            bodySeeds[position] = 1;
            bodyEdgeCell[i] = 1;
            break;
          }
        }
      }
    }

    const hairDistance = buildDistanceMap(hairSeeds, cols, rows, 8);
    const bodyDistance = buildDistanceMap(bodySeeds, cols, rows, 8);
    const faceDistance = buildDistanceMap(faceSeeds, cols, rows, 8);
    const gradientX = new Float32Array(gridSize);
    const gradientY = new Float32Array(gridSize);
    const gradientMagnitude = new Float32Array(gridSize);

    for (let y = 1; y < rows - 1; y++) {
      for (let x = 1; x < cols - 1; x++) {
        const p = y * cols + x;
        const tl = luminanceGrid[p - cols - 1];
        const tc = luminanceGrid[p - cols];
        const tr = luminanceGrid[p - cols + 1];
        const ml = luminanceGrid[p - 1];
        const mr = luminanceGrid[p + 1];
        const bl = luminanceGrid[p + cols - 1];
        const bc = luminanceGrid[p + cols];
        const br = luminanceGrid[p + cols + 1];
        const gx = (tr + 2 * mr + br - tl - 2 * ml - bl) * 0.25;
        const gy = (bl + 2 * bc + br - tl - 2 * tc - tr) * 0.25;
        gradientX[p] = gx;
        gradientY[p] = gy;
        gradientMagnitude[p] = Math.hypot(gx, gy);
      }
    }

    for (let i = 0; i < count; i++) {
      const cell = cells[i];
      if (cell[4] !== R_HAIR && cell[4] !== R_BODY) continue;
      const position = cell[1] * cols + cell[0];
      const gx = gradientX[position];
      const gy = gradientY[position];
      const angle = Math.atan2(gy, gx) * (180 / Math.PI);
      let dx = 0;
      let dy = 0;
      if ((angle >= -22.5 && angle < 22.5) || angle >= 157.5 || angle < -157.5) {
        dx = 1;
      } else if ((angle >= 22.5 && angle < 67.5) || (angle >= -157.5 && angle < -112.5)) {
        dx = 1;
        dy = 1;
      } else if ((angle >= 67.5 && angle < 112.5) || (angle >= -112.5 && angle < -67.5)) {
        dy = 1;
      } else {
        dx = 1;
        dy = -1;
      }
      const magnitude = gradientMagnitude[position];
      if (magnitude < gradientMagnitude[(cell[1] + dy) * cols + cell[0] + dx]
        || magnitude < gradientMagnitude[(cell[1] - dy) * cols + cell[0] - dx]) {
        continue;
      }
      edgeStrength[i] = clamp(Math.round(magnitude), 0, 255);
    }

    for (let i = 0; i < count; i++) {
      const cell = cells[i];
      const x = (cell[0] + 0.5) / cols;
      const y = (cell[1] + 0.5) / rows;
      const region = cell[4];
      const brightFace = region === R_FACE && cell[3] >= 180;
      const brightDress = region === R_BODY && !featherCell[i] && y < 0.78 && cell[3] >= 215;
      const anchors = brightFace
        ? FACE_WARM_ANCHORS
        : brightDress
          ? SURFACE_WARM_ANCHORS
          : region === R_HAIR
            ? (HAIR_ZONE_ANCHORS[cell[7]] || ANCHORS)
            : region === R_BODY
              ? (featherCell[i] ? FEATHER_ANCHORS : DRESS_ANCHORS)
              : ANCHORS;
      let totalWeight = 0;
      let red = 0;
      let green = 0;
      let blue = 0;

      for (let a = 0; a < anchors.length; a++) {
        const anchor = anchors[a];
        const dx = (x - anchor[0]) / anchor[2];
        const dy = (y - anchor[1]) / anchor[3];
        let weight = Math.exp(-1.35 * (dx * dx + dy * dy));
        if (region === R_AURA) weight *= 1.12;
        totalWeight += weight;
        red += anchor[4] * weight;
        green += anchor[5] * weight;
        blue += anchor[6] * weight;
      }

      red /= totalWeight;
      green /= totalWeight;
      blue /= totalWeight;

      const variation = 0.985 + hash01(i * 5.17 + cell[0] * 1.9) * 0.03;
      red = clamp(Math.round(red * variation), 0, 255);
      green = clamp(Math.round(green * variation), 0, 255);
      blue = clamp(Math.round(blue * variation), 0, 255);
      targetR[i] = red;
      targetG[i] = green;
      targetB[i] = blue;

      let nearestHue = 0;
      let nearestDistance = Infinity;
      for (let h = 0; h < HUE_COUNT; h++) {
        const hue = HUES[h];
        const distance = (red - hue[0]) ** 2 + (green - hue[1]) ** 2 + (blue - hue[2]) ** 2;
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestHue = h;
        }
      }
      hueBucket[i] = nearestHue;

      let strength = 0;
      const position = cell[1] * cols + cell[0];
      if (region === R_HAIR) {
        const distance = hairDistance[position];
        const zone = cell[7];
        const strandPhase = cell[6] * (Math.PI / 8);
        const flow = zone === 0
          ? y + Math.abs(x - 0.53) * 0.42 + Math.sin(x * 16 + strandPhase) * 0.008
          : x + (zone === 1 ? 1 : -1)
            * (y * 0.16 + Math.sin(y * 17 + strandPhase) * 0.012);
        const strandWave = Math.sin(flow * 240 + strandPhase * 0.45);
        if (Math.abs(strandWave) < 0.31) {
          const light = clamp((cell[3] - 45) / 160, 0, 1);
          const weight = clamp((cell[5] - 12) / 72, 0, 1);
          const strandAccent = (cell[6] + zone * 3) % 5 === 0 ? 0.16 : 0.04;
          strength = Math.max(strength, 0.17 + light * 0.18 + weight * 0.08 + strandAccent);
          if (distance >= 2) hairRibbon[i] = 1;
        }
        if (hairEdgeCell[i]) {
          strength = 0.98;
        } else if (distance === 1) {
          strength = 0.54;
        } else if (distance === 2 && cell[5] >= 22
          && ((cell[6] + cell[7] * 5) % 4 === 0)) {
          strength = 0.24;
        }
        if (edgeStrength[i] >= 78 && cell[5] >= 18
          && ((cell[6] + cell[7] * 5) % 3 === 0)) {
          strength = Math.max(strength, 0.34 + Math.min(0.2, cell[5] / 350));
        }
        if (hairEdgeCell[i]) {
          hairParticleSeeds[hairParticleSeedCount++] = i;
        }
      } else if (region === R_BODY) {
        if (featherCell[i] && edgeStrength[i] >= 48) {
          strength = 0.72 + Math.min(0.24, (edgeStrength[i] - 48) / 320);
          featherParticleSeeds[featherParticleSeedCount++] = i;
        } else if (!featherCell[i] && y >= 0.52 && edgeStrength[i] >= 78
          && ((cell[0] * 7 + cell[1] * 3) % 3 !== 0)) {
          strength = 0.34 + Math.min(0.2, (edgeStrength[i] - 78) / 450);
          dressParticleSeeds[dressParticleSeedCount++] = i;
        }
        if (bodyEdgeCell[i] && edgeStrength[i] >= 48) {
          strength = Math.max(strength, 0.78);
          if (!featherCell[i] && y >= 0.48) {
            dressParticleSeeds[dressParticleSeedCount++] = i;
          }
        } else if (bodyDistance[position] === 1 && y >= 0.48 && !featherCell[i]) {
          strength = Math.max(strength, 0.38);
        }
        if (brightDress && (bodyEdgeCell[i] || edgeStrength[i] >= 48)) {
          strength = Math.max(strength, 0.07 + clamp((cell[3] - 210) / 60, 0, 1) * 0.08);
        }
      } else if (region === R_FACE) {
        const highlight = clamp((cell[3] - 180) / 75, 0, 1);
        if (highlight > 0) {
          strength = 0.08 + highlight * 0.28;
        }
      } else if (region === R_AURA && faceDistance[position] > 3) {
        const hairFade = hairDistance[position] <= 4
          ? 1 - hairDistance[position] / 5
          : 0;
        const bodyFade = bodyDistance[position] <= 3
          ? 1 - bodyDistance[position] / 4
          : 0;
        const silhouetteFade = Math.max(hairFade * 0.62, bodyFade * 0.42);
        strength = silhouetteFade * (0.55 + (cell[5] / 100) * 0.45);
      }
      targetStrength[i] = clamp(strength, 0, 1);

      const wave = clamp(x * 0.48 + y * 0.30 + hash01(i * 2.71) * 0.22, 0, 1);
      delays[i] = wave * MAX_DELAY;
    }

    const PARTICLE_COUNT = 78;
    const particles = {
      count: PARTICLE_COUNT,
      x: new Float32Array(PARTICLE_COUNT),
      y: new Float32Array(PARTICLE_COUNT),
      hue: new Uint8Array(PARTICLE_COUNT),
      phase: new Float32Array(PARTICLE_COUNT),
      speed: new Float32Array(PARTICLE_COUNT),
      driftX: new Float32Array(PARTICLE_COUNT),
      driftY: new Float32Array(PARTICLE_COUNT),
      rise: new Float32Array(PARTICLE_COUNT),
      size: new Float32Array(PARTICLE_COUNT),
      alpha: new Float32Array(PARTICLE_COUNT),
      twinkle: new Float32Array(PARTICLE_COUNT),
      sparkle: new Uint8Array(PARTICLE_COUNT),
    };

    function placeParticleGroup(start, length, seeds, seedCount, centerX, centerY, minOffset, maxOffset) {
      const sourceSeeds = seedCount > 0 ? seeds : hairParticleSeeds;
      const sourceCount = seedCount > 0 ? seedCount : hairParticleSeedCount;
      if (sourceCount === 0) return;
      for (let k = 0; k < length; k++) {
        const i = start + k;
        const offset = Math.floor(hash01(i * 7.31 + start) * 2);
        const slot = (Math.floor((k + 0.5) * sourceCount / length) + offset) % sourceCount;
        const cellIndex = sourceSeeds[slot];
        const cell = cells[cellIndex];
        let px = cell[0] + 0.5;
        let py = cell[1] + 0.5;
        let dx = px - centerX * cols;
        let dy = py - centerY * rows;
        const lengthToCenter = Math.max(1, Math.hypot(dx, dy));
        const spread = minOffset + hash01(i * 13.17 + 2.4) * (maxOffset - minOffset);
        px += (dx / lengthToCenter) * spread;
        py += (dy / lengthToCenter) * spread;

        const hueShift = Math.floor(hash01(i * 5.83 + 4.7) * 5) - 2;
        particles.x[i] = px / cols;
        particles.y[i] = py / rows;
        particles.hue[i] = (hueBucket[cellIndex] + hueShift + HUE_COUNT) % HUE_COUNT;
        particles.phase[i] = hash01(i * 3.91 + 6.2);
        particles.speed[i] = 0.12 + hash01(i * 9.17 + 1.3) * 0.1;
        particles.driftX[i] = 0.0015 + hash01(i * 2.79 + 8.1) * 0.004;
        particles.driftY[i] = 0.0007 + hash01(i * 6.13 + 3.5) * 0.0018;
        particles.rise[i] = 0.008 + hash01(i * 4.61 + 9.7) * 0.016;
        particles.size[i] = i % 19 === 0
          ? 2.2 + hash01(i * 11.1) * 0.6
          : 1.2 + hash01(i * 5.1) * 0.9;
        particles.alpha[i] = 0.48 + hash01(i * 8.3 + 0.7) * 0.36;
        particles.twinkle[i] = 1.2 + hash01(i * 6.7 + 2.3) * 2.4;
        particles.sparkle[i] = i % 19 === 0 ? 1 : 0;
      }
    }

    const hairParticles = 34;
    const featherParticles = 24;
    placeParticleGroup(0, hairParticles, hairParticleSeeds, hairParticleSeedCount, 0.5, 0.28, 1.5, 5);
    placeParticleGroup(hairParticles, featherParticles, featherParticleSeeds, featherParticleSeedCount, 0.43, 0.65, 0.8, 2.5);
    placeParticleGroup(hairParticles + featherParticles, PARTICLE_COUNT - hairParticles - featherParticles,
      dressParticleSeeds, dressParticleSeedCount, 0.5, 0.67, 1.5, 4.5);

    let time = 0;
    let enabled = false;
    let transitioning = false;
    let transitionStart = 0;
    let particleProgress = 0;
    let particleFrom = 0;

    function update(dt) {
      if (!transitioning) return;
      time += Math.max(0, dt);
      const particleTarget = enabled ? 1 : 0;
      const particleT = smoothstep((time - transitionStart) / DURATION);
      particleProgress = particleFrom + (particleTarget - particleFrom) * particleT;
      let complete = true;
      for (let i = 0; i < count; i++) {
        const localTime = time - transitionStart - delays[i];
        if (localTime < 0) {
          progress[i] = from[i];
          complete = false;
          continue;
        }
        const t = smoothstep(localTime / DURATION);
        const target = enabled ? targetStrength[i] : 0;
        const value = from[i] + (target - from[i]) * t;
        progress[i] = value;
        if (localTime < DURATION) complete = false;
      }
      if (complete) {
        for (let i = 0; i < count; i++) {
          progress[i] = enabled ? targetStrength[i] : 0;
        }
        particleProgress = particleTarget;
        transitioning = false;
      }
    }

    function setEnabled(value) {
      const next = Boolean(value);
      if (next === enabled) return;
      enabled = next;
      particleFrom = particleProgress;
      for (let i = 0; i < count; i++) from[i] = progress[i];
      transitionStart = time;
      transitioning = true;
    }

    return {
      count,
      targetR,
      targetG,
      targetB,
      targetStrength,
      hueBucket,
      hairRibbon,
      progress,
      particles,
      hues: HUES,
      update,
      setEnabled,
      get enabled() { return enabled; },
      get transitioning() { return transitioning; },
      get active() { return enabled || transitioning; },
      get particleProgress() { return particleProgress; },
      get averageProgress() {
        let total = 0;
        for (let i = 0; i < count; i++) total += progress[i];
        return total / count;
      },
    };
  }

  window.RainbowEffect = { create };
})();
