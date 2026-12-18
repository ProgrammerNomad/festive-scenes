import { useEffect, useRef } from "react";
const BUCKET_PX = 6;
const CURSOR_FLOW_RADIUS = 175;
const MAX_RELEASED_DOTS = 75;

// Persist growing snow mountain profile seamlessly across route changes.
let persistedHeights = null;

function smoothstep01(t) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

function createSoftSnowSprite(coreColor, midColor) {
  const size = 32;
  const half = size * 0.5;
  const offscreen = document.createElement("canvas");
  offscreen.width = size;
  offscreen.height = size;
  const octx = offscreen.getContext("2d");
  if (!octx) return offscreen;

  const grad = octx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, coreColor);
  grad.addColorStop(0.55, midColor);
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");

  octx.fillStyle = grad;
  octx.beginPath();
  octx.arc(half, half, half, 0, Math.PI * 2);
  octx.fill();
  return offscreen;
}

function getBaseTerrainHeight(x, width) {
  if (width <= 0) return 6;
  const t = x / width;
  // Undulating snowy mountain peaks along the bottom edge
  return Math.max(
    2,
    6.5 +
      Math.sin(t * Math.PI * 5.0 + 0.4) * 3.8 +
      Math.cos(t * Math.PI * 11.0 - 0.6) * 2.2,
  );
}

function buildResampledHeights(bucketCount, width, maxHeight) {
  const next = new Float32Array(bucketCount);
  if (persistedHeights && persistedHeights.length > 1) {
    const ratio = (persistedHeights.length - 1) / Math.max(1, bucketCount - 1);
    for (let i = 0; i < bucketCount; i += 1) {
      const srcIdx = Math.min(
        persistedHeights.length - 1,
        Math.round(i * ratio),
      );
      next[i] = Math.min(maxHeight, persistedHeights[srcIdx]);
    }
  } else {
    for (let i = 0; i < bucketCount; i += 1) {
      const x = Math.min(width, i * BUCKET_PX);
      next[i] = getBaseTerrainHeight(x, width);
    }
  }
  persistedHeights = next;
  return next;
}

function createAirParticle(width, height, randomY = false) {
  const radius = 1.2 + Math.random() * 2.2;
  const depth = (radius - 1.2) / 2.2;
  return {
    x: Math.random() * width,
    y: randomY ? Math.random() * height : -12 - Math.random() * 28,
    vx: (Math.random() - 0.5) * 10,
    vy: 24 + depth * 42 + Math.random() * 10,
    radius,
    depth,
    alpha: 0.34 + depth * 0.46,
    phase: Math.random() * Math.PI * 2,
    freq: 0.45 + Math.random() * 0.65,
  };
}

function computeAirCount(width, height) {
  const areaCount = Math.round((width * height) / 25000);
  return Math.max(30, Math.min(64, areaCount));
}

function depositSnowBucket(heights, centerX, radiusPx, amount, maxHeight) {
  const radiusBuckets = Math.max(1, radiusPx / BUCKET_PX);
  const centerBucket = centerX / BUCKET_PX;
  const startB = Math.max(0, Math.floor(centerBucket - radiusBuckets));
  const endB = Math.min(
    heights.length - 1,
    Math.ceil(centerBucket + radiusBuckets),
  );

  for (let b = startB; b <= endB; b += 1) {
    const dist = Math.abs(b - centerBucket) / radiusBuckets;
    if (dist < 1) {
      const gain = amount * (1 - dist * dist);
      heights[b] = Math.min(maxHeight, heights[b] + gain);
    }
  }
}

// Smooth continuous aerodynamic flow field shared across full-screen and panel canvases
function sampleAirFlow(x, y, timeSec, depth, phase) {
  const globalBreeze =
    Math.sin(timeSec * 0.28) * 24 + Math.cos(timeSec * 0.16) * 12;
  const swirlX =
    Math.sin(y * 0.0042 + timeSec * 0.65 + phase) * (16 + (1 - depth) * 12);
  const swirlY = Math.cos(x * 0.0038 - timeSec * 0.5 + phase) * 6;
  return {
    ax: globalBreeze * (0.7 + depth * 0.45) + swirlX,
    ay: 30 + depth * 46 + swirlY,
  };
}

function applySmoothCursorAirflow(p, pointer, dt, radius, weight = 1) {
  if (!pointer.active) return 0;
  const dx = p.x - pointer.x;
  const dy = p.y - pointer.y;
  const distSq = dx * dx + dy * dy;
  if (distSq >= radius * radius) return 0;

  const dist = Math.max(6, Math.sqrt(distSq));
  const u = 1 - dist / radius;
  const s = smoothstep01(u);
  const nx = dx / dist;
  const ny = dy / dist;

  const pushForce = (1150 * s + 750 * s * s) * weight;
  const wakeX = pointer.vx * 0.85 * s * weight;
  const wakeY = pointer.vy * 0.65 * s * weight;
  const tangentX = -ny * 90 * s * weight;
  const tangentY = nx * 60 * s * weight;

  p.vx += (nx * pushForce + wakeX + tangentX) * dt;
  p.vy += (ny * pushForce * 0.88 + wakeY + tangentY) * dt;
  return s;
}

function relaxBuckets(heights) {
  const maxStepDiff = 1.6;
  for (let pass = 0; pass < 2; pass += 1) {
    for (let i = 0; i < heights.length - 1; i += 1) {
      const diff = heights[i] - heights[i + 1];
      if (diff > maxStepDiff) {
        const shift = (diff - maxStepDiff) * 0.32;
        heights[i] -= shift;
        heights[i + 1] += shift;
      } else if (diff < -maxStepDiff) {
        const shift = (-diff - maxStepDiff) * 0.32;
        heights[i + 1] -= shift;
        heights[i] += shift;
      }
    }
  }
}

export default function ChristmasSnowfall({
  season,
  dark,
  forceWhite = false,
  zIndex = 1200,
  persistState = true,
  interactive = true,
} = {}) {
  const canvasRef = useRef(null);

  const themeColor = (light, night) => (dark ? night : light);
  const themedCore = themeColor(
    "rgba(59, 130, 246, 0.96)",
    "rgba(255, 255, 255, 0.98)",
  );
  const themedMid = themeColor(
    "rgba(96, 165, 250, 0.58)",
    "rgba(224, 242, 254, 0.58)",
  );
  const themedBackMountain = themeColor(
    "rgba(203, 224, 250, 0.55)",
    "rgba(148, 163, 184, 0.28)",
  );
  const themedBankTop = themeColor(
    "rgba(255, 255, 255, 0.98)",
    "rgba(255, 255, 255, 0.88)",
  );
  const themedBankMid = themeColor(
    "rgba(224, 240, 255, 0.92)",
    "rgba(226, 232, 240, 0.68)",
  );
  const themedBankBase = themeColor(
    "rgba(191, 219, 254, 0.88)",
    "rgba(148, 163, 184, 0.42)",
  );
  const themedBankStroke = themeColor(
    "rgba(147, 197, 253, 0.55)",
    "rgba(255, 255, 255, 0.62)",
  );

  const spriteCoreColor = forceWhite ? "rgba(255, 255, 255, 0.98)" : themedCore;
  const spriteMidColor = forceWhite ? "rgba(224, 242, 254, 0.58)" : themedMid;
  const backMountainColor = forceWhite
    ? "rgba(148, 163, 184, 0.28)"
    : themedBackMountain;
  const bankTopColor = forceWhite ? "rgba(255, 255, 255, 0.85)" : themedBankTop;
  const bankMidColor = forceWhite ? "rgba(226, 232, 240, 0.62)" : themedBankMid;
  const bankBaseColor = forceWhite
    ? "rgba(148, 163, 184, 0.36)"
    : themedBankBase;
  const bankStrokeColor = forceWhite
    ? "rgba(255, 255, 255, 0.55)"
    : themedBankStroke;

  const paletteRef = useRef({});
  paletteRef.current = {
    spriteCoreColor,
    spriteMidColor,
    backMountainColor,
    bankTopColor,
    bankMidColor,
    bankBaseColor,
    bankStrokeColor,
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const lowPower =
      navigator.hardwareConcurrency <= 4 || navigator.connection?.saveData;
    const pixelRatio = () =>
      Math.min(
        devicePixelRatio || 1,
        lowPower || innerWidth < 768 ? 1 : 1.5,
        Math.sqrt(2500000 / (innerWidth * innerHeight)),
      );
    const count = (w, h) =>
      Math.round(
        computeAirCount(w, h) * (lowPower ? 0.55 : w < 768 ? 0.75 : 1),
      );
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = pixelRatio();
    let maxSnowHeight = width < 768 ? 15 : 24;
    let bucketCount = Math.max(24, Math.ceil(width / BUCKET_PX) + 1);
    let targetHeights = persistState
      ? buildResampledHeights(bucketCount, width, maxSnowHeight)
      : (() => {
          const arr = new Float32Array(bucketCount);
          for (let i = 0; i < bucketCount; i += 1) {
            arr[i] = getBaseTerrainHeight(
              Math.min(width, i * BUCKET_PX),
              width,
            );
          }
          return arr;
        })();
    let displayHeights = new Float32Array(targetHeights);
    const releasedDots = [];
    let releasedCarry = 0;

    let cachedCoreColor = paletteRef.current.spriteCoreColor;
    let snowSprite = createSoftSnowSprite(
      paletteRef.current.spriteCoreColor,
      paletteRef.current.spriteMidColor,
    );

    const airParticles = Array.from({ length: count(width, height) }, () =>
      createAirParticle(width, height, true),
    );

    const getFloorYAt = (x) => {
      const bIdx = Math.max(
        0,
        Math.min(bucketCount - 1, Math.round(x / BUCKET_PX)),
      );
      return height - displayHeights[bIdx];
    };

    const pointer = {
      active: false,
      x: width * 0.5,
      y: height * 0.5,
      rawVx: 0,
      rawVy: 0,
      vx: 0,
      vy: 0,
      lastX: width * 0.5,
      lastY: height * 0.5,
      lastTime: performance.now(),
    };

    const setupViewport = () => {
      const prevWidth = width || 1;
      const prevHeight = height || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = pixelRatio();
      maxSnowHeight = width < 768 ? 15 : 24;
      bucketCount = Math.max(24, Math.ceil(width / BUCKET_PX) + 1);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      targetHeights = persistState
        ? buildResampledHeights(bucketCount, width, maxSnowHeight)
        : (() => {
            const arr = new Float32Array(bucketCount);
            for (let i = 0; i < bucketCount; i += 1) {
              arr[i] = getBaseTerrainHeight(
                Math.min(width, i * BUCKET_PX),
                width,
              );
            }
            return arr;
          })();
      displayHeights = new Float32Array(targetHeights);

      const scaleX = width / prevWidth;
      const scaleY = height / prevHeight;

      for (let i = 0; i < airParticles.length; i += 1) {
        airParticles[i].x *= scaleX;
        airParticles[i].y *= scaleY;
      }
      for (let i = 0; i < releasedDots.length; i += 1) {
        releasedDots[i].x *= scaleX;
        releasedDots[i].y *= scaleY;
      }

      const desired = count(width, height);
      while (airParticles.length < desired) {
        airParticles.push(createAirParticle(width, height, true));
      }
      if (airParticles.length > desired) {
        airParticles.length = desired;
      }
    };

    setupViewport();

    const updatePointer = (clientX, clientY) => {
      const now = performance.now();
      const dtMove = Math.max(0.008, (now - pointer.lastTime) / 1000);
      const dx = clientX - pointer.lastX;
      const dy = clientY - pointer.lastY;

      pointer.rawVx = Math.max(-1200, Math.min(1200, dx / dtMove));
      pointer.rawVy = Math.max(-1200, Math.min(1200, dy / dtMove));
      pointer.x = clientX;
      pointer.y = clientY;
      pointer.lastX = clientX;
      pointer.lastY = clientY;
      pointer.lastTime = now;
      pointer.active = true;
    };

    const handlePointerMove = (e) => {
      updatePointer(e.clientX, e.clientY);
    };

    let dragging = false;
    let burst = false;
    const press = (e) => {
      updatePointer(e.clientX, e.clientY);
      if (pointer.y < getFloorYAt(pointer.x) - 10) return;
      dragging = true;
      burst = true;
      releasedCarry += width < 768 ? 6 : 12;
    };
    const release = (e) => {
      dragging = false;
      if (e.pointerType !== "mouse") clearPointer();
    };
    const handleTouchMove = (e) => {
      if (e.touches && e.touches.length > 0) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const clearPointer = () => {
      dragging = false;
      pointer.active = false;
      pointer.rawVx = 0;
      pointer.rawVy = 0;
    };

    const mountTime = performance.now();
    let lastFrameTime = mountTime;
    let animFrameId = 0;

    let slowFrames = 0;
    const frame = (now) => {
      animFrameId = window.requestAnimationFrame(frame);
      if (document.hidden) {
        lastFrameTime = now;
        return;
      }

      const elapsed = now - lastFrameTime;
      const interval = lowPower || width < 768 ? 32 : 16;
      if (elapsed < interval) return;
      slowFrames = elapsed > 50 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
      if (slowFrames > 12 && airParticles.length > 12) {
        airParticles.length = Math.ceil(airParticles.length * 0.8);
        slowFrames = 0;
      }
      if (!dragging && now - pointer.lastTime > 400) pointer.active = false;
      const dt = Math.min(0.055, Math.max(0.002, (now - lastFrameTime) / 1000));
      lastFrameTime = now;
      const timeSec = (now - mountTime) * 0.001;

      const palette = paletteRef.current;
      if (palette.spriteCoreColor !== cachedCoreColor) {
        cachedCoreColor = palette.spriteCoreColor;
        snowSprite = createSoftSnowSprite(
          palette.spriteCoreColor,
          palette.spriteMidColor,
        );
      }

      const velBlend = 1 - Math.exp(-20 * dt);
      pointer.vx += (pointer.rawVx - pointer.vx) * velBlend;
      pointer.vy += (pointer.rawVy - pointer.vy) * velBlend;
      pointer.rawVx *= Math.exp(-6.5 * dt);
      pointer.rawVy *= Math.exp(-6.5 * dt);

      const airEase = 1 - Math.exp(-2.8 * dt);
      const gust =
        42 *
        Math.pow(Math.max(0, Math.sin(timeSec * 0.39)), 8) *
        Math.cos(timeSec * 0.2);
      let mountainModified = false;

      // 1) Top snow falling continuously in air flow & growing snow mountains on landing
      for (let i = 0; i < airParticles.length; i += 1) {
        const p = airParticles[i];
        const { ax, ay } = sampleAirFlow(p.x, p.y, timeSec, p.depth, p.phase);
        const s = applySmoothCursorAirflow(
          p,
          pointer,
          dt,
          CURSOR_FLOW_RADIUS,
          1,
        );
        const localAirEase = airEase * (1 - 0.72 * s);

        p.vx += (ax + gust - p.vx) * localAirEase;
        p.vy += (ay - p.vy) * localAirEase;

        p.vx = Math.max(-480, Math.min(480, p.vx));
        p.vy = Math.max(-400, Math.min(420, p.vy));

        p.x += p.vx * dt;
        p.y += p.vy * dt;

        if (p.x > width + 14) p.x = -14;
        else if (p.x < -14) p.x = width + 14;

        if (p.y < -52) {
          p.y = -12;
          p.vy = Math.max(10, p.vy);
        }

        const floorY = getFloorYAt(p.x);
        if (p.y >= floorY) {
          const cursorBlockingHere =
            pointer.active &&
            Math.hypot(p.x - pointer.x, floorY - pointer.y) < 95;

          if (!cursorBlockingHere && p.x >= 0 && p.x <= width) {
            depositSnowBucket(
              targetHeights,
              p.x,
              18 + p.depth * 14,
              0.72 + p.depth * 0.65,
              maxSnowHeight,
            );
            mountainModified = true;
          }

          p.x = Math.random() * width;
          p.y = -10 - Math.random() * 24;
          p.vx *= 0.45;
          p.vy = 22 + p.depth * 36;
        }
      }

      // 2) Cursor touching bottom snow mountain erodes it and releases dots flowing out like top snow
      const cursorOnMountain =
        pointer.active && pointer.y >= getFloorYAt(pointer.x) - 18;

      if (cursorOnMountain || burst) {
        burst = false;
        const carveRadius = dragging ? 48 : 32;
        const startB = Math.max(
          0,
          Math.floor((pointer.x - carveRadius) / BUCKET_PX),
        );
        const endB = Math.min(
          bucketCount - 1,
          Math.ceil((pointer.x + carveRadius) / BUCKET_PX),
        );
        const cursorSpeed = Math.hypot(pointer.vx, pointer.vy);
        let erodedAmount = 0;

        for (let b = startB; b <= endB; b += 1) {
          const bx = b * BUCKET_PX;
          const absDx = Math.abs(bx - pointer.x);
          if (absDx < carveRadius && targetHeights[b] > 0.25) {
            const w = smoothstep01(1 - absDx / carveRadius);
            const erode = Math.min(
              targetHeights[b],
              (12 + Math.min(28, cursorSpeed * 0.04)) * w * dt,
            );
            if (erode > 0) {
              targetHeights[b] -= erode;
              erodedAmount += erode;
              mountainModified = true;
            }
          }
        }

        if (dragging && erodedAmount) {
          const edge = Math.round(
            (pointer.x + Math.sign(pointer.vx || 1) * carveRadius) / BUCKET_PX,
          );
          for (let j = edge - 2; j <= edge + 2; j++) {
            if (j >= 0 && j < bucketCount)
              targetHeights[j] = Math.min(
                maxSnowHeight,
                targetHeights[j] + erodedAmount * 0.13,
              );
          }
        }
        releasedCarry += erodedAmount * 0.42;
        while (releasedCarry >= 1) {
          releasedCarry -= 1;
          if (releasedDots.length < (width < 768 ? 22 : MAX_RELEASED_DOTS)) {
            const offsetX = (Math.random() - 0.5) * carveRadius * 1.4;
            const sx = Math.max(4, Math.min(width - 4, pointer.x + offsetX));
            const bIdx = Math.max(
              0,
              Math.min(bucketCount - 1, Math.round(sx / BUCKET_PX)),
            );
            const sy = height - displayHeights[bIdx] - 2;
            const dir = offsetX >= 0 ? 1 : -1;
            const radius = 1.2 + Math.random() * 2.2;
            const depth = (radius - 1.2) / 2.2;
            releasedDots.push({
              x: sx,
              y: sy,
              vx:
                dir * (38 + Math.random() * 68) +
                pointer.vx * 0.35 +
                (Math.random() - 0.5) * 26,
              vy: -(24 + Math.random() * 48) + pointer.vy * 0.18,
              radius,
              depth,
              alpha: 0.34 + depth * 0.46,
              fadeIn: 0,
              phase: Math.random() * Math.PI * 2,
              grace: 0.28,
            });
          }
        }
      }

      // 3) Dots released from mountain flow smoothly in air & move away from cursor just like top snow
      for (let i = releasedDots.length - 1; i >= 0; i -= 1) {
        const rd = releasedDots[i];
        rd.fadeIn = Math.min(1, rd.fadeIn + 6.5 * dt);
        if (rd.grace > 0) rd.grace -= dt;

        const { ax, ay } = sampleAirFlow(
          rd.x,
          rd.y,
          timeSec,
          rd.depth,
          rd.phase,
        );
        const s = applySmoothCursorAirflow(
          rd,
          pointer,
          dt,
          CURSOR_FLOW_RADIUS,
          1.05,
        );
        const localAirEase = airEase * (1 - 0.72 * s);

        rd.vx += (ax - rd.vx) * localAirEase;
        rd.vy += (ay - rd.vy) * localAirEase;

        rd.vx = Math.max(-460, Math.min(460, rd.vx));
        rd.vy = Math.max(-360, Math.min(380, rd.vy));

        rd.x += rd.vx * dt;
        rd.y += rd.vy * dt;

        if (rd.x > width + 14 || rd.x < -14) {
          releasedDots.splice(i, 1);
          continue;
        }

        const floorY = getFloorYAt(rd.x);
        if (rd.grace <= 0 && rd.vy > 0 && rd.y >= floorY) {
          depositSnowBucket(
            targetHeights,
            rd.x,
            14 + rd.depth * 10,
            0.35,
            maxSnowHeight,
          );
          mountainModified = true;
          releasedDots.splice(i, 1);
        }
      }

      if (mountainModified) {
        relaxBuckets(targetHeights);
      }

      // Keep mountains growing until near max cap so snow visibly stores & builds below
      const softCap = maxSnowHeight * 0.82;
      for (let i = 0; i < targetHeights.length; i += 1) {
        if (targetHeights[i] > softCap) {
          targetHeights[i] -= (targetHeights[i] - softCap) * 0.04 * dt;
        }
      }

      const heightEase = 1 - Math.exp(-3.4 * dt);
      for (let i = 0; i < displayHeights.length; i += 1) {
        displayHeights[i] +=
          (targetHeights[i] - displayHeights[i]) * heightEase;
      }

      // Render cleanly: snow mountains below + falling top snow & released dots above
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // A) Background secondary mountain ridge for snowy depth
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i < displayHeights.length; i += 1) {
        const x = Math.min(width, i * BUCKET_PX);
        const shiftIdx = Math.min(
          displayHeights.length - 1,
          Math.max(0, i + 7),
        );
        const h = displayHeights[shiftIdx] * 0.78 + 4 + 2 * Math.sin(x * 0.024);
        ctx.lineTo(x, height - h);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = palette.backMountainColor;
      ctx.fill();

      // B) Main growing snow mountains at the bottom (no resting dots on them)
      const traceMountainTop = () => {
        ctx.moveTo(0, height - displayHeights[0]);
        for (let i = 1; i < displayHeights.length; i += 1) {
          const prevX = (i - 1) * BUCKET_PX;
          const currX = Math.min(width, i * BUCKET_PX);
          const midX = (prevX + currX) * 0.5;
          const prevY = height - displayHeights[i - 1];
          const currY = height - displayHeights[i];
          ctx.quadraticCurveTo(prevX, prevY, midX, (prevY + currY) * 0.5);
        }
        ctx.lineTo(width, height - displayHeights[displayHeights.length - 1]);
      };

      const grad = ctx.createLinearGradient(
        0,
        height - maxSnowHeight,
        0,
        height,
      );
      grad.addColorStop(0, palette.bankTopColor);
      grad.addColorStop(0.5, palette.bankMidColor);
      grad.addColorStop(1, palette.bankBaseColor);

      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, height - displayHeights[0]);
      for (let i = 1; i < displayHeights.length; i += 1) {
        const prevX = (i - 1) * BUCKET_PX;
        const currX = Math.min(width, i * BUCKET_PX);
        const midX = (prevX + currX) * 0.5;
        const prevY = height - displayHeights[i - 1];
        const currY = height - displayHeights[i];
        ctx.quadraticCurveTo(prevX, prevY, midX, (prevY + currY) * 0.5);
      }
      ctx.lineTo(width, height - displayHeights[displayHeights.length - 1]);
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.beginPath();
      traceMountainTop();
      ctx.strokeStyle = palette.bankStrokeColor;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // C) Top snow falling smoothly in the air
      for (let i = 0; i < airParticles.length; i += 1) {
        const p = airParticles[i];
        const drawSize = p.radius * 3.1;
        const edge = Math.abs(p.x / width - 0.5) * 2;
        const shimmer = Math.pow(
          Math.max(0, Math.sin(timeSec * 1.8 + p.phase)),
          12,
        );
        ctx.globalAlpha = p.alpha * (0.42 + edge * 0.38 + shimmer * 0.19);
        if (p.y < 110) ctx.globalAlpha *= 0.4;
        if (p.depth > 0.79) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.phase + timeSec * p.freq * 0.55);
          ctx.strokeStyle =
            season === "newyear" && i % 2 ? "#e5ac36" : palette.spriteCoreColor;
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          for (let arm = 0; arm < 6; arm++) {
            ctx.moveTo(0, 0);
            ctx.lineTo(0, -5);
            if (p.depth > 0.89) {
              ctx.moveTo(-1.6, -4);
              ctx.lineTo(0, -2.5);
              ctx.lineTo(1.6, -4);
            }
            ctx.rotate(Math.PI / 3);
          }
          ctx.stroke();
          ctx.restore();
          continue;
        }
        if (p.depth < 0.35) ctx.globalAlpha *= 0.65;
        ctx.drawImage(
          snowSprite,
          p.x - drawSize * 0.5,
          p.y - drawSize * 0.5,
          drawSize,
          drawSize,
        );
      }

      // D) Snow dots released out of the mountain flowing smoothly away from cursor
      for (let i = 0; i < releasedDots.length; i += 1) {
        const rd = releasedDots[i];
        const drawSize = rd.radius * 3.1;
        ctx.globalAlpha = rd.alpha * rd.fadeIn;
        ctx.drawImage(
          snowSprite,
          rd.x - drawSize * 0.5,
          rd.y - drawSize * 0.5,
          drawSize,
          drawSize,
        );
      }

      ctx.globalAlpha = 1;
    };

    const visibility = () => {
      cancelAnimationFrame(animFrameId);
      clearPointer();
      lastFrameTime = performance.now();
      if (!document.hidden) animFrameId = requestAnimationFrame(frame);
    };
    visibility();
    document.addEventListener("visibilitychange", visibility);
    if (interactive) {
      window.addEventListener("pointerdown", press, { passive: true });
      window.addEventListener("pointerup", release);
      window.addEventListener("pointercancel", release);
      window.addEventListener("touchend", clearPointer);

      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      window.addEventListener("touchmove", handleTouchMove, { passive: true });
      document.addEventListener("mouseleave", clearPointer);
      window.addEventListener("blur", clearPointer);
    }
    window.addEventListener("resize", setupViewport);

    return () => {
      window.cancelAnimationFrame(animFrameId);
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("touchend", clearPointer);
      window.removeEventListener("resize", setupViewport);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("mouseleave", clearPointer);
      window.removeEventListener("blur", clearPointer);
    };
  }, [persistState, season, interactive]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex,
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          position: "absolute",
          inset: 0,
          display: "block",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
