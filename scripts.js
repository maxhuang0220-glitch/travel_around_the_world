(() => {
  'use strict';

  /* =========================================================
   * 1. 目的地設定（純粹第一人稱街景資料）
   * ========================================================= */
  const PLACES = [
    {
      id: 'kyoto',
      name: '京都・三年坂',
      country: '日本',
      coords: '34.9969° N, 135.7805° E',
      defaultTime: 'day',
      swatch: 'linear-gradient(180deg, #f3a6b8 0%, #c84032 55%, #3d2c26 100%)',
      minZ: -2,
      maxZ: 56,
      startX: 0,
      minX: -2.9,
      maxX: 2.9,
      particleType: 'sakura',
      waypoints: [
        { label: '入口石坂', z: 2 },
        { label: '提燈茶屋', z: 26 },
        { label: '五重塔前', z: 50 }
      ]
    },
    {
      id: 'jiufen',
      name: '九份・豎崎路',
      country: '台灣',
      coords: '25.1095° N, 121.8452° E',
      defaultTime: 'sunset',
      swatch: 'linear-gradient(180deg, #4b3a63 0%, #d95232 55%, #f5b95b 100%)',
      minZ: -2,
      maxZ: 54,
      startX: 0,
      minX: -2.1,
      maxX: 2.1,
      particleType: 'mist',
      waypoints: [
        { label: '老街入口', z: 2 },
        { label: '紅燈籠道', z: 25 },
        { label: '山海觀景', z: 48 }
      ]
    },
    {
      id: 'paris',
      name: '巴黎・鐵塔大道',
      country: '法國',
      coords: '48.8584° N, 2.2945° E',
      defaultTime: 'day',
      swatch: 'linear-gradient(180deg, #7da8cf 0%, #e6dcc8 55%, #5c6d7e 100%)',
      minZ: -2,
      maxZ: 64,
      startX: 0,
      minX: -5.4,
      maxX: 5.4,
      particleType: 'dust',
      waypoints: [
        { label: '林蔭大道', z: 2 },
        { label: '街角咖啡座', z: 30 },
        { label: '鐵塔視野', z: 58 }
      ]
    },
    {
      id: 'venice',
      name: '威尼斯・大運河畔',
      country: '義大利',
      coords: '45.4371° N, 12.3326° E',
      defaultTime: 'day',
      swatch: 'linear-gradient(180deg, #6db3db 0%, #d9825c 55%, #2a8792 100%)',
      minZ: -2,
      maxZ: 58,
      startX: 5.0,
      minX: 4.1,
      maxX: 6.1,
      particleType: 'dust',
      waypoints: [
        { label: '水岸步道', z: 2 },
        { label: '貢多拉碼頭', z: 24 },
        { label: '石拱橋邊', z: 48 }
      ]
    },
    {
      id: 'santorini',
      name: '聖托里尼・伊亞',
      country: '希臘',
      coords: '36.4618° N, 25.3753° E',
      defaultTime: 'sunset',
      swatch: 'linear-gradient(180deg, #3c6fb5 0%, #f5f3ef 50%, #f0955e 100%)',
      minZ: -2,
      maxZ: 54,
      startX: -0.2,
      minX: -2.2,
      maxX: 2.0,
      particleType: 'dust',
      waypoints: [
        { label: '白牆小徑', z: 2 },
        { label: '藍頂教堂', z: 23 },
        { label: '愛琴海崖', z: 48 }
      ]
    },
    {
      id: 'zermatt',
      name: '策馬特・阿爾卑斯街',
      country: '瑞士',
      coords: '46.0207° N, 7.7491° E',
      defaultTime: 'day',
      swatch: 'linear-gradient(180deg, #6894c4 0%, #eef3f8 55%, #5c4333 100%)',
      minZ: -2,
      maxZ: 58,
      startX: 0,
      minX: -2.8,
      maxX: 2.8,
      particleType: 'snow',
      waypoints: [
        { label: '村口雪道', z: 2 },
        { label: '木屋街區', z: 28 },
        { label: '馬特洪峰景', z: 52 }
      ]
    }
  ];

  const EYE_HEIGHT = 1.65;
  const NEAR = 0.35;

  /* =========================================================
   * 2. 光線與色彩工具
   * ========================================================= */
  const TIME_PALETTES = {
    day: {
      skyTop: [62, 122, 198],
      skyMid: [128, 178, 224],
      skyHorizon: [224, 236, 246],
      fog: [216, 228, 238],
      fogDensity: 1.0,
      sunColor: '#fff8de',
      sunEl: 0.42,
      sunAz: 0.28,
      ambient: [255, 252, 245],
      ambientStrength: 0.12,
      shadeMul: 1.0,
      windowLit: 0.18,
      lampGlow: 0.0,
      starAlpha: 0.0,
      cloudColor: [255, 255, 255],
      cloudAlpha: 0.62,
      hillFar: '#8aa5be',
      hillNear: '#6a879e'
    },
    sunset: {
      skyTop: [46, 52, 102],
      skyMid: [152, 92, 118],
      skyHorizon: [246, 166, 108],
      fog: [232, 154, 114],
      fogDensity: 1.12,
      sunColor: '#ffd28e',
      sunEl: 0.12,
      sunAz: 0.08,
      ambient: [255, 166, 108],
      ambientStrength: 0.28,
      shadeMul: 0.84,
      windowLit: 0.78,
      lampGlow: 0.75,
      starAlpha: 0.18,
      cloudColor: [255, 196, 162],
      cloudAlpha: 0.56,
      hillFar: '#7d5a76',
      hillNear: '#583f56'
    },
    night: {
      skyTop: [10, 15, 32],
      skyMid: [22, 33, 62],
      skyHorizon: [44, 58, 92],
      fog: [28, 39, 64],
      fogDensity: 1.18,
      sunColor: '#e4eeff',
      sunEl: 0.34,
      sunAz: -0.22,
      ambient: [58, 82, 128],
      ambientStrength: 0.48,
      shadeMul: 0.52,
      windowLit: 0.96,
      lampGlow: 1.0,
      starAlpha: 0.92,
      cloudColor: [64, 78, 112],
      cloudAlpha: 0.28,
      hillFar: '#1d2740',
      hillNear: '#151c2e'
    }
  };

  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    const n = parseInt(clean, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function wrapAngle(a) {
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  }

  function seededRandom(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function shadeHex(hex, dist, pal, extraMul = 1, fogFar = 128, fogMax = 0.86) {
    const rgb = hexToRgb(hex);
    const m = pal.shadeMul * extraMul;
    let r = rgb[0] * m;
    let g = rgb[1] * m;
    let b = rgb[2] * m;

    // 環境光染色
    const amb = pal.ambient;
    const as = pal.ambientStrength;
    r = lerp(r, amb[0], as * 0.65);
    g = lerp(g, amb[1], as * 0.65);
    b = lerp(b, amb[2], as * 0.65);

    // 距離霧氣（大氣透視）
    const fogT = clamp(((dist - 12) / (fogFar - 12)) * pal.fogDensity, 0, fogMax);
    r = lerp(r, pal.fog[0], fogT);
    g = lerp(g, pal.fog[1], fogT);
    b = lerp(b, pal.fog[2], fogT);

    return `rgb(${Math.round(clamp(r, 0, 255))},${Math.round(clamp(g, 0, 255))},${Math.round(clamp(b, 0, 255))})`;
  }

  function shadeEmissive(hex, dist, pal, intensity = 1) {
    const rgb = hexToRgb(hex);
    const fogT = clamp(((dist - 20) / 145) * pal.fogDensity * 0.55, 0, 0.52);
    const r = lerp(rgb[0] * intensity, pal.fog[0], fogT);
    const g = lerp(rgb[1] * intensity, pal.fog[1], fogT);
    const b = lerp(rgb[2] * intensity, pal.fog[2], fogT);
    return `rgb(${Math.round(clamp(r, 0, 255))},${Math.round(clamp(g, 0, 255))},${Math.round(clamp(b, 0, 255))})`;
  }

  /* =========================================================
   * 3. 輕量 3D 投影與近平面裁剪引擎
   * ========================================================= */
  const cam = {
    x: 0,
    y: EYE_HEIGHT,
    z: 2,
    yaw: 0,
    pitch: 0.02,
    fov: 1.0,
    targetX: 0,
    targetZ: 2,
    targetYaw: 0,
    targetPitch: 0.02,
    targetFov: 1.0,
    bobPhase: 0,
    cosY: 1,
    sinY: 0,
    cosP: 1,
    sinP: 0,
    focal: 600,
    halfW: 500,
    halfH: 300
  };

  function updateCameraTrig(width, height) {
    cam.cosY = Math.cos(cam.yaw);
    cam.sinY = Math.sin(cam.yaw);
    cam.cosP = Math.cos(cam.pitch);
    cam.sinP = Math.sin(cam.pitch);
    cam.halfW = width * 0.5;
    cam.halfH = height * 0.5;
    const baseFocal = Math.min(width, height * 1.18) * 0.78;
    cam.focal = baseFocal * cam.fov;
  }

  function toCamSpace(wx, wy, wz) {
    const dx = wx - cam.x;
    const dy = wy - cam.y;
    const dz = wz - cam.z;
    const rx = dx * cam.cosY - dz * cam.sinY;
    const rz = dx * cam.sinY + dz * cam.cosY;
    const ry = dy * cam.cosP - rz * cam.sinP;
    const rz2 = dy * cam.sinP + rz * cam.cosP;
    return { x: rx, y: ry, z: rz2 };
  }

  function projectCam(p) {
    const inv = cam.focal / p.z;
    return {
      x: cam.halfW + p.x * inv,
      y: cam.halfH - p.y * inv
    };
  }

  function clipPolyNear(pts) {
    const out = [];
    const len = pts.length;
    if (len < 3) return out;
    let prev = pts[len - 1];
    let prevIn = prev.z >= NEAR;

    for (let i = 0; i < len; i++) {
      const curr = pts[i];
      const currIn = curr.z >= NEAR;
      if (currIn !== prevIn) {
        const t = (NEAR - prev.z) / (curr.z - prev.z);
        out.push({
          x: prev.x + (curr.x - prev.x) * t,
          y: prev.y + (curr.y - prev.y) * t,
          z: NEAR
        });
      }
      if (currIn) {
        out.push(curr);
      }
      prev = curr;
      prevIn = currIn;
    }
    return out;
  }

  function drawWorldPoly(ctx, pts, fillStyle, strokeStyle = null, lineWidth = 1) {
    const camPts = new Array(pts.length);
    let anyIn = false;
    for (let i = 0; i < pts.length; i++) {
      const cp = toCamSpace(pts[i][0], pts[i][1], pts[i][2]);
      camPts[i] = cp;
      if (cp.z >= NEAR) anyIn = true;
    }
    if (!anyIn) return false;

    const clipped = clipPolyNear(camPts);
    if (clipped.length < 3) return false;

    ctx.beginPath();
    for (let i = 0; i < clipped.length; i++) {
      const sp = projectCam(clipped[i]);
      if (i === 0) ctx.moveTo(sp.x, sp.y);
      else ctx.lineTo(sp.x, sp.y);
    }
    ctx.closePath();
    if (fillStyle) {
      ctx.fillStyle = fillStyle;
      ctx.fill();
    }
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
    return true;
  }

  function drawWorldLine(ctx, a, b, strokeStyle, lineWidth = 1.5) {
    let ca = toCamSpace(a[0], a[1], a[2]);
    let cb = toCamSpace(b[0], b[1], b[2]);
    if (ca.z < NEAR && cb.z < NEAR) return false;
    if (ca.z < NEAR) {
      const t = (NEAR - ca.z) / (cb.z - ca.z);
      ca = { x: lerp(ca.x, cb.x, t), y: lerp(ca.y, cb.y, t), z: NEAR };
    } else if (cb.z < NEAR) {
      const t = (NEAR - cb.z) / (ca.z - cb.z);
      cb = { x: lerp(cb.x, ca.x, t), y: lerp(cb.y, ca.y, t), z: NEAR };
    }
    const sa = projectCam(ca);
    const sb = projectCam(cb);
    ctx.beginPath();
    ctx.moveTo(sa.x, sa.y);
    ctx.lineTo(sb.x, sb.y);
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
    return true;
  }

  function drawGlowSprite(ctx, wx, wy, wz, radiusWorld, colorRgb, alpha) {
    if (alpha <= 0.01) return;
    const cp = toCamSpace(wx, wy, wz);
    if (cp.z < NEAR + 0.2) return;
    const sp = projectCam(cp);
    const sr = (radiusWorld / cp.z) * cam.focal;
    if (sr < 1 || sp.x < -sr || sp.x > cam.halfW * 2 + sr || sp.y < -sr || sp.y > cam.halfH * 2 + sr) return;
    const g = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, sr);
    g.addColorStop(0, `rgba(${colorRgb},${alpha})`);
    g.addColorStop(0.35, `rgba(${colorRgb},${alpha * 0.45})`);
    g.addColorStop(1, `rgba(${colorRgb},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  function projectDirToScreen(az, el) {
    // az=0 朝 +Z, az>0 朝右 (+X)
    const wx = Math.sin(az) * Math.cos(el);
    const wy = Math.sin(el);
    const wz = Math.cos(az) * Math.cos(el);
    const rx = wx * cam.cosY - wz * cam.sinY;
    const rz = wx * cam.sinY + wz * cam.cosY;
    const ry = wy * cam.cosP - rz * cam.sinP;
    const rz2 = wy * cam.sinP + rz * cam.cosP;
    if (rz2 <= 0.08) return null;
    const inv = cam.focal / rz2;
    return { x: cam.halfW + rx * inv, y: cam.halfH - ry * inv, z: rz2 };
  }

  /* =========================================================
   * 4. 場景建構輔助函式
   * ========================================================= */
  function makeWallX(x, z0, z1, y0, y1, nx, color, shade, details = []) {
    const cx = x;
    const cy = (y0 + y1) * 0.5;
    const cz = (z0 + z1) * 0.5;
    return {
      kind: 'wall',
      cx, cy, cz,
      normal: [nx, 0, 0],
      pts: [
        [x, y0, z0],
        [x, y0, z1],
        [x, y1, z1],
        [x, y1, z0]
      ],
      color,
      shade,
      details
    };
  }

  function makeBoxPoly(cx, cy, cz, pts, color, shade = 1, normal = null, stroke = null) {
    return { kind: 'poly', cx, cy, cz, pts, color, shade, normal, stroke };
  }

  function addSolidBox(objects, x0, x1, y0, y1, z0, z1, cFront, cSide, cTop = null) {
    const cx = (x0 + x1) * 0.5;
    const cy = (y0 + y1) * 0.5;
    const cz = (z0 + z1) * 0.5;
    objects.push(makeBoxPoly(cx, cy, z0, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], cFront, 0.96, [0, 0, -1]));
    objects.push(makeBoxPoly(cx, cy, z1, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], cFront, 0.9, [0, 0, 1]));
    objects.push(makeBoxPoly(x0, cy, cz, [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], cSide, 1.0, [-1, 0, 0]));
    objects.push(makeBoxPoly(x1, cy, cz, [[x1, y0, z0], [x1, y0, z1], [x1, y1, z1], [x1, y1, z0]], cSide, 0.92, [1, 0, 0]));
    if (cTop) {
      objects.push(makeBoxPoly(cx, y1, cz, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], cTop, 1.06, [0, 1, 0]));
    }
  }

  function buildStreetFacadeDetails(rand, x, nx, z0, z1, h, opts) {
    const details = [];
    const width = z1 - z0;
    const floors = opts.floors || Math.max(2, Math.floor(h / 3.1));
    const cols = Math.max(1, Math.floor(width / (opts.colWidth || 2.1)));
    const off = 0.035;

    // 底部店面基座或門
    if (opts.groundBase) {
      details.push({
        type: 'poly',
        pts: [
          [x + nx * off, 0, z0],
          [x + nx * off, 0, z1],
          [x + nx * off, opts.baseHeight || 2.9, z1],
          [x + nx * off, opts.baseHeight || 2.9, z0]
        ],
        color: opts.groundBase,
        shade: 0.92
      });
    }

    // 簷口橫線
    if (opts.cornice) {
      details.push({
        type: 'poly',
        pts: [
          [x + nx * 0.14, h - 0.35, z0 - 0.08],
          [x + nx * 0.14, h - 0.35, z1 + 0.08],
          [x + nx * 0.14, h + 0.05, z1 + 0.08],
          [x + nx * 0.14, h + 0.05, z0 - 0.08]
        ],
        color: opts.cornice,
        shade: 1.04
      });
    }

    // 屋簷突出（日式 / 台式 / 歐式）
    if (opts.eaveColor) {
      const eh = opts.eaveHeight || h;
      const depth = opts.eaveDepth || 0.95;
      details.push({
        type: 'poly',
        pts: [
          [x + nx * 0.02, eh + 0.55, z0 - 0.12],
          [x + nx * 0.02, eh + 0.55, z1 + 0.12],
          [x + nx * depth, eh - 0.12, z1 + 0.12],
          [x + nx * depth, eh - 0.12, z0 - 0.12]
        ],
        color: opts.eaveColor,
        shade: 0.88
      });
    }

    // 樓層間遮棚
    if (opts.awningColor && rand() > 0.25) {
      const ayTop = opts.awningY || 3.15;
      const awZ0 = z0 + 0.3;
      const awZ1 = z1 - 0.3;
      const stripes = Math.max(4, Math.floor((awZ1 - awZ0) / 0.55));
      for (let s = 0; s < stripes; s++) {
        const sz0 = lerp(awZ0, awZ1, s / stripes);
        const sz1 = lerp(awZ0, awZ1, (s + 1) / stripes);
        const col = (opts.awningStripe && s % 2 === 1) ? opts.awningStripe : opts.awningColor;
        details.push({
          type: 'poly',
          pts: [
            [x + nx * 0.05, ayTop, sz0],
            [x + nx * 0.05, ayTop, sz1],
            [x + nx * 1.15, ayTop - 0.65, sz1],
            [x + nx * 1.15, ayTop - 0.65, sz0]
          ],
          color: col,
          shade: 0.98
        });
      }
    }

    // 各樓層窗戶
    for (let f = 0; f < floors; f++) {
      const fy = 0.85 + f * ((h - 1.35) / floors);
      const winH = f === 0 && opts.shopWindow ? 1.85 : (opts.winH || 1.45);
      const winW = f === 0 && opts.shopWindow ? 1.45 : (opts.winW || 0.95);
      for (let c = 0; c < cols; c++) {
        const cz = z0 + (c + 0.5) * (width / cols);
        const isLit = rand() < (opts.litProb || 0.62);
        const frameC = opts.frameColor || '#3c3a37';

        // 窗框
        details.push({
          type: 'poly',
          pts: [
            [x + nx * 0.045, fy - 0.08, cz - winW * 0.5 - 0.08],
            [x + nx * 0.045, fy - 0.08, cz + winW * 0.5 + 0.08],
            [x + nx * 0.045, fy + winH + 0.08, cz + winW * 0.5 + 0.08],
            [x + nx * 0.045, fy + winH + 0.08, cz - winW * 0.5 - 0.08]
          ],
          color: frameC,
          shade: 0.88
        });

        // 玻璃窗（黃昏/夜晚點燈）
        details.push({
          type: 'window',
          pts: [
            [x + nx * 0.06, fy, cz - winW * 0.5],
            [x + nx * 0.06, fy, cz + winW * 0.5],
            [x + nx * 0.06, fy + winH, cz + winW * 0.5],
            [x + nx * 0.06, fy + winH, cz - winW * 0.5]
          ],
          dayColor: opts.glassDay || '#5b7188',
          litColor: opts.glassLit || '#ffcf7d',
          isLit
        });

        // 小陽台欄杆（歐式 / 瑞士）
        if (opts.balconyColor && f >= 1) {
          details.push({
            type: 'line',
            a: [x + nx * 0.24, fy + 0.55, cz - winW * 0.62],
            b: [x + nx * 0.24, fy + 0.55, cz + winW * 0.62],
            color: opts.balconyColor,
            width: 2
          });
          details.push({
            type: 'poly',
            pts: [
              [x + nx * 0.22, fy - 0.08, cz - winW * 0.62],
              [x + nx * 0.22, fy - 0.08, cz + winW * 0.62],
              [x + nx * 0.22, fy + 0.06, cz + winW * 0.62],
              [x + nx * 0.22, fy + 0.06, cz - winW * 0.62]
            ],
            color: opts.balconyColor,
            shade: 0.9
          });
        }

        // 木窗百葉（威尼斯 / 聖托里尼）
        if (opts.shutterColor && f >= 1) {
          details.push({
            type: 'poly',
            pts: [
              [x + nx * 0.055, fy, cz - winW * 0.5 - 0.34],
              [x + nx * 0.055, fy, cz - winW * 0.5 - 0.05],
              [x + nx * 0.055, fy + winH, cz - winW * 0.5 - 0.05],
              [x + nx * 0.055, fy + winH, cz - winW * 0.5 - 0.34]
            ],
            color: opts.shutterColor,
            shade: 0.96
          });
          details.push({
            type: 'poly',
            pts: [
              [x + nx * 0.055, fy, cz + winW * 0.5 + 0.05],
              [x + nx * 0.055, fy, cz + winW * 0.5 + 0.34],
              [x + nx * 0.055, fy + winH, cz + winW * 0.5 + 0.34],
              [x + nx * 0.055, fy + winH, cz + winW * 0.5 + 0.05]
            ],
            color: opts.shutterColor,
            shade: 0.92
          });
        }
      }
    }

    return details;
  }

  function addStreetLamp(objects, glows, x, z, h = 4.4, poleColor = '#282c32', lightHex = '#ffdf9a') {
    objects.push({
      kind: 'pole',
      cx: x, cy: h * 0.5, cz: z,
      a: [x, 0, z],
      b: [x, h, z],
      color: poleColor,
      width: 3.5
    });
    objects.push({
      kind: 'lampHead',
      cx: x, cy: h + 0.14, cz: z,
      r: 0.2,
      color: lightHex
    });
    glows.push({ x, y: h + 0.16, z, r: 2.3, rgb: '255,212,130', strength: 0.55 });
  }

  function addLantern(objects, glows, x, y, z, color = '#e84930', r = 0.24) {
    objects.push({
      kind: 'lantern',
      cx: x, cy: y, cz: z,
      r,
      color
    });
    const rgb = color === '#fff0c8' ? '255,230,170' : '255,112,68';
    glows.push({ x, y, z, r: 1.9, rgb, strength: 0.5 });
  }

  function addTree(objects, x, z, trunkH, crownR, crownColor, trunkColor = '#4c3a2d', style = 'round') {
    objects.push({
      kind: 'pole',
      cx: x, cy: trunkH * 0.5, cz: z,
      a: [x, 0, z],
      b: [x, trunkH, z],
      color: trunkColor,
      width: 5.5
    });
    if (style === 'pine') {
      for (let i = 0; i < 3; i++) {
        const y0 = trunkH * 0.65 + i * crownR * 0.85;
        const y1 = y0 + crownR * 1.65;
        const rad = crownR * (1 - i * 0.24);
        objects.push({
          kind: 'poly',
          cx: x, cy: (y0 + y1) * 0.5, cz: z,
          pts: [[x - rad, y0, z], [x + rad, y0, z], [x, y1, z]],
          color: crownColor,
          shade: 0.94 + i * 0.05
        });
        objects.push({
          kind: 'poly',
          cx: x, cy: (y0 + y1) * 0.5, cz: z,
          pts: [[x, y0, z - rad], [x, y0, z + rad], [x, y1, z]],
          color: crownColor,
          shade: 0.84 + i * 0.05
        });
        // 樹梢積雪
        objects.push({
          kind: 'poly',
          cx: x, cy: y1 - 0.12, cz: z,
          pts: [[x - rad * 0.45, y1 - crownR * 0.62, z], [x + rad * 0.45, y1 - crownR * 0.62, z], [x, y1 + 0.02, z]],
          color: '#eff5fc',
          shade: 1.0
        });
      }
    } else {
      objects.push({
        kind: 'foliage',
        cx: x, cy: trunkH + crownR * 0.55, cz: z,
        r: crownR,
        color: crownColor
      });
    }
  }

  function addTorii(objects, z, halfW = 3.2, h = 5.4) {
    const col = '#be3225';
    const cap = '#292222';
    // 雙柱
    objects.push({ kind: 'pole', cx: -halfW, cy: h * 0.5, cz: z, a: [-halfW, 0, z], b: [-halfW, h, z], color: col, width: 10 });
    objects.push({ kind: 'pole', cx: halfW, cy: h * 0.5, cz: z, a: [halfW, 0, z], b: [halfW, h, z], color: col, width: 10 });
    // 下橫樑 (貫)
    objects.push(makeBoxPoly(0, h * 0.78, z, [
      [-halfW - 0.85, h * 0.74, z],
      [halfW + 0.85, h * 0.74, z],
      [halfW + 0.85, h * 0.82, z],
      [-halfW - 0.85, h * 0.82, z]
    ], col, 0.98));
    // 上橫樑 (島木 + 笠木)
    objects.push(makeBoxPoly(0, h * 0.98, z, [
      [-halfW - 1.25, h * 0.91, z],
      [halfW + 1.25, h * 0.91, z],
      [halfW + 1.38, h * 1.06, z],
      [-halfW - 1.38, h * 1.06, z]
    ], col, 1.0));
    objects.push(makeBoxPoly(0, h * 1.09, z, [
      [-halfW - 1.48, h * 1.03, z],
      [halfW + 1.48, h * 1.03, z],
      [halfW + 1.6, h * 1.15, z],
      [-halfW - 1.6, h * 1.15, z]
    ], cap, 0.92));
    // 中央額束牌匾
    objects.push(makeBoxPoly(0, h * 0.88, z - 0.04, [
      [-0.36, h * 0.78, z - 0.04],
      [0.36, h * 0.78, z - 0.04],
      [0.36, h * 0.97, z - 0.04],
      [-0.36, h * 0.97, z - 0.04]
    ], '#221e1c', 0.9));
  }

  /* =========================================================
   * 5. 六大世界街景建構
   * ========================================================= */
  function buildScene(placeId) {
    const ground = [];
    const objects = [];
    const glows = [];
    const cables = [];
    const dynamicProps = [];
    let landmark = null;
    let hills = [];
    let seaHorizon = null;

    if (placeId === 'kyoto') {
      const rand = seededRandom(101);
      // 石坂路面與兩側木造町家
      for (let z = -22; z < 84; z += 4) {
        ground.push({ pts: [[-4.8, 0, z], [4.8, 0, z], [4.8, 0, z + 4], [-4.8, 0, z + 4]], color: (Math.floor(z / 4) % 2 === 0) ? '#73706b' : '#6c6964', z: z + 2 });
        ground.push({ pts: [[-4.8, 0.06, z], [-3.5, 0.06, z], [-3.5, 0.06, z + 4], [-4.8, 0.06, z + 4]], color: '#868078', z: z + 2 });
        ground.push({ pts: [[3.5, 0.06, z], [4.8, 0.06, z], [4.8, 0.06, z + 4], [3.5, 0.06, z + 4]], color: '#868078', z: z + 2 });
      }

      const woodColors = ['#5b4638', '#685140', '#4f3e33', '#735a46'];
      for (let side of [-1, 1]) {
        const x = side * 4.8;
        const nx = -side;
        for (let z = -20; z < 66; z += 7.5) {
          const z1 = z + 7.2;
          const h = 5.4 + rand() * 1.9;
          const c = woodColors[Math.floor(rand() * woodColors.length)];
          const details = buildStreetFacadeDetails(rand, x, nx, z, z1, h, {
            floors: 2,
            colWidth: 2.0,
            frameColor: '#2e241f',
            glassDay: '#6d5e4e',
            glassLit: '#ffd084',
            eaveColor: '#2f3237',
            eaveHeight: 3.1,
            eaveDepth: 0.9,
            litProb: 0.78
          });
          // 上層斜瓦屋頂
          details.push({
            type: 'poly',
            pts: [
              [x + nx * 0.05, h + 1.15, z - 0.1],
              [x + nx * 0.05, h + 1.15, z1 + 0.1],
              [x + nx * 1.1, h - 0.1, z1 + 0.1],
              [x + nx * 1.1, h - 0.1, z - 0.1]
            ],
            color: '#34383d',
            shade: 0.92
          });
          objects.push(makeWallX(x, z, z1, 0, h, nx, c, 1.0, details));
          if (rand() > 0.25) {
            addLantern(objects, glows, x + nx * 0.85, 2.75, z + 3.6, rand() > 0.45 ? '#fff0c8' : '#e04f38', 0.24);
          }
          if (rand() > 0.52 && z > 2) {
            addTree(objects, x + nx * -1.4, z + 3.5, 4.2, 2.5, '#f2b7c7', '#4a362c', 'round');
          }
        }
      }
      addTorii(objects, 21, 3.25, 5.4);
      addTorii(objects, 46, 3.25, 5.4);
      addTree(objects, -3.9, 13, 3.4, 2.1, '#f5c2d1', '#4b382f');
      addTree(objects, 3.9, 36, 3.5, 2.2, '#f0aec2', '#4b382f');
      landmark = { type: 'pagoda', x: 0, z: 80 };
      hills = [
        { amp: 0.12, base: 0.01, freq: 2.0, phase: 0.4, far: true },
        { amp: 0.075, base: -0.01, freq: 3.1, phase: 1.5, far: false }
      ];
    }

    if (placeId === 'jiufen') {
      const rand = seededRandom(202);
      for (let z = -20; z < 66; z += 3.2) {
        const shade = (Math.floor(z / 3.2) % 2 === 0) ? '#555250' : '#4a4745';
        ground.push({ pts: [[-3.7, 0, z], [3.7, 0, z], [3.7, 0, z + 3.2], [-3.7, 0, z + 3.2]], color: shade, z: z + 1.6 });
        // 石階水平邊線
        ground.push({ pts: [[-3.7, 0.015, z], [3.7, 0.015, z], [3.7, 0.015, z + 0.18], [-3.7, 0.015, z + 0.18]], color: '#6b6763', z: z + 0.1 });
      }
      const wallPalette = ['#6b5d50', '#5f5247', '#75665a', '#4f4842'];
      for (let side of [-1, 1]) {
        const x = side * 3.7;
        const nx = -side;
        for (let z = -18; z < 60; z += 6.5) {
          const z1 = z + 6.3;
          const h = 6.2 + rand() * 3.2;
          const c = wallPalette[Math.floor(rand() * wallPalette.length)];
          const details = buildStreetFacadeDetails(rand, x, nx, z, z1, h, {
            floors: Math.max(2, Math.floor(h / 2.8)),
            colWidth: 1.9,
            frameColor: '#2d241f',
            glassDay: '#534c48',
            glassLit: '#ffbe66',
            eaveColor: '#2f3235',
            eaveHeight: 3.0,
            eaveDepth: 0.72,
            balconyColor: '#3a2b22',
            litProb: 0.9
          });
          objects.push(makeWallX(x, z, z1, 0, h, nx, c, 1.0, details));
        }
      }
      // 懸掛整條老街的紅燈籠串
      for (let z = 3; z <= 57; z += 5.4) {
        const droop = 0.55;
        const baseH = 4.35 + ((z / 5.4) % 2 === 0 ? 0.25 : 0);
        cables.push({ a: [-3.6, baseH, z], b: [3.6, baseH, z], droop });
        const count = 5;
        for (let i = 0; i < count; i++) {
          const t = (i + 0.5) / count;
          const lx = lerp(-3.3, 3.3, t);
          const sag = Math.sin(t * Math.PI) * droop;
          addLantern(objects, glows, lx, baseH - sag - 0.16, z, '#e33b28', 0.26);
        }
      }
      seaHorizon = { color: '#2b4d6e', rightStart: -1.1, rightEnd: 1.1 };
      hills = [
        { amp: 0.15, base: 0.02, freq: 2.2, phase: 0.9, far: true },
        { amp: 0.09, base: -0.01, freq: 3.5, phase: 2.1, far: false }
      ];
    }

    if (placeId === 'paris') {
      const rand = seededRandom(303);
      for (let z = -22; z < 98; z += 5) {
        ground.push({ pts: [[-9.6, 0, z], [9.6, 0, z], [9.6, 0, z + 5], [-9.6, 0, z + 5]], color: '#53575f', z: z + 2.5 });
        // 左右寬人行道
        ground.push({ pts: [[-9.6, 0.12, z], [-5.3, 0.12, z], [-5.3, 0.12, z + 5], [-9.6, 0.12, z + 5]], color: '#b4afa4', z: z + 2.5 });
        ground.push({ pts: [[5.3, 0.12, z], [9.6, 0.12, z], [9.6, 0.12, z + 5], [5.3, 0.12, z + 5]], color: '#b4afa4', z: z + 2.5 });
        // 中央虛線
        if (Math.floor(z / 5) % 2 === 0 && z < 84) {
          ground.push({ pts: [[-0.12, 0.02, z + 0.6], [0.12, 0.02, z + 0.6], [0.12, 0.02, z + 3.2], [-0.12, 0.02, z + 3.2]], color: '#d7d5ce', z: z + 1.9 });
        }
      }
      // 奧斯曼建築
      const stoneColors = ['#ddd2be', '#e2d8c5', '#d5c9b3'];
      const awningPairs = [
        ['#8e3338', '#ece4d4'],
        ['#2f5946', '#eae3d3'],
        ['#2f4769', '#eae3d3']
      ];
      for (let side of [-1, 1]) {
        const x = side * 9.6;
        const nx = -side;
        for (let z = -18; z < 76; z += 11) {
          const z1 = z + 10.6;
          const h = 13.8 + rand() * 1.4;
          const pair = awningPairs[Math.floor(rand() * awningPairs.length)];
          const details = buildStreetFacadeDetails(rand, x, nx, z, z1, h, {
            floors: 5,
            colWidth: 2.3,
            groundBase: '#cfc3ae',
            cornice: '#c9bc9f',
            frameColor: '#4c463e',
            glassDay: '#6b8096',
            glassLit: '#ffda98',
            balconyColor: '#2a2e33',
            awningColor: pair[0],
            awningStripe: pair[1],
            awningY: 3.3,
            shopWindow: true,
            litProb: 0.56
          });
          // 藍灰板岩馬薩德斜屋頂
          details.push({
            type: 'poly',
            pts: [
              [x + nx * 0.08, h, z],
              [x + nx * 0.08, h, z1],
              [x + nx * -1.4, h + 2.8, z1],
              [x + nx * -1.4, h + 2.8, z]
            ],
            color: '#4f5d6b',
            shade: 0.94
          });
          objects.push(makeWallX(x, z, z1, 0, h, nx, stoneColors[Math.floor(rand() * stoneColors.length)], 1.0, details));
        }

        // 行道樹與巴黎街燈
        for (let z = 6; z < 74; z += 14) {
          addTree(objects, side * 6.4, z, 3.6, 2.3, '#587f4d', '#4c3f34', 'round');
          addStreetLamp(objects, glows, side * 5.65, z + 7, 4.6, '#23282f', '#ffdfa0');
        }
      }
      landmark = { type: 'eiffel', x: 0, z: 112 };
      hills = [];
    }

    if (placeId === 'venice') {
      const rand = seededRandom(404);
      for (let z = -22; z < 84; z += 4) {
        // 運河水面
        ground.push({ pts: [[-4.4, 0, z], [3.6, 0, z], [3.6, 0, z + 4], [-4.4, 0, z + 4]], color: (Math.floor(z / 4) % 2 === 0) ? '#2f828f' : '#297986', z: z + 2, isWater: true });
        // 右側石砌步道
        ground.push({ pts: [[3.6, 0.25, z], [7.2, 0.25, z], [7.2, 0.25, z + 4], [3.6, 0.25, z + 4]], color: '#c4baab', z: z + 2 });
        ground.push({ pts: [[3.6, 0.25, z], [3.6, 0.25, z + 4], [3.6, 0, z + 4], [3.6, 0, z]], color: '#8d8478', z: z + 2 });
      }
      const veniceColors = ['#d97d60', '#e3b06b', '#cf6352', '#e8d7be', '#c9937a', '#d4a359'];
      // 左側運河宮殿
      for (let z = -20; z < 74; z += 8.5) {
        const z1 = z + 8.3;
        const h = 9.2 + rand() * 3.2;
        const c = veniceColors[Math.floor(rand() * veniceColors.length)];
        const details = buildStreetFacadeDetails(rand, -4.4, 1, z, z1, h, {
          floors: 3,
          colWidth: 2.2,
          cornice: '#efe5d4',
          frameColor: '#eee7db',
          shutterColor: rand() > 0.4 ? '#3c5e4b' : '#4a5763',
          glassDay: '#3e5466',
          glassLit: '#ffcf7d',
          litProb: 0.65
        });
        objects.push(makeWallX(-4.4, z, z1, 0, h, 1, c, 1.0, details));
      }
      // 右側步道店家
      for (let z = -20; z < 74; z += 9) {
        const z1 = z + 8.8;
        const h = 8.4 + rand() * 2.8;
        const c = veniceColors[Math.floor(rand() * veniceColors.length)];
        const details = buildStreetFacadeDetails(rand, 7.2, -1, z, z1, h, {
          floors: 3,
          colWidth: 2.3,
          cornice: '#ede2d0',
          frameColor: '#ede4d5',
          shutterColor: '#3f5d4b',
          awningColor: '#9e3e34',
          awningStripe: '#f2e8d9',
          awningY: 3.1,
          shopWindow: true,
          glassDay: '#495b6b',
          glassLit: '#ffd485',
          litProb: 0.68
        });
        objects.push(makeWallX(7.2, z, z1, 0.25, h, -1, c, 1.0, details));
      }
      // 彩繪繫船柱 (Paline) 與街燈
      for (let z = 4; z < 70; z += 9) {
        objects.push({ kind: 'pole', cx: -3.4, cy: 1.0, cz: z, a: [-3.4, -0.1, z], b: [-3.4, 2.2, z], color: (z % 18 === 4) ? '#3263a8' : '#b83d30', width: 5.5 });
        addStreetLamp(objects, glows, 4.0, z + 3, 4.2, '#22262b', '#ffe0a2');
      }
      // 跨運河石拱橋 (z = 36)
      for (let i = 0; i < 8; i++) {
        const t0 = i / 8;
        const t1 = (i + 1) / 8;
        const x0 = lerp(-4.4, 3.6, t0);
        const x1 = lerp(-4.4, 3.6, t1);
        const y0 = 0.25 + Math.sin(t0 * Math.PI) * 2.55;
        const y1 = 0.25 + Math.sin(t1 * Math.PI) * 2.55;
        objects.push(makeBoxPoly((x0 + x1) * 0.5, (y0 + y1) * 0.5, 36, [
          [x0, y0, 34.4],
          [x1, y1, 34.4],
          [x1, y1, 37.6],
          [x0, y0, 37.6]
        ], '#d2c8b6', 1.0));
        objects.push(makeBoxPoly((x0 + x1) * 0.5, (y0 + y1) * 0.5 + 0.65, 34.4, [
          [x0, y0, 34.4],
          [x1, y1, 34.4],
          [x1, y1 + 0.85, 34.4],
          [x0, y0 + 0.85, 34.4]
        ], '#bfb4a0', 0.94));
      }
      // 輕輕晃動的貢多拉
      dynamicProps.push({ type: 'gondola', x: 0.2, z: 16, phase: 0.4 });
      dynamicProps.push({ type: 'gondola', x: -1.4, z: 50, phase: 2.1 });
      landmark = null;
      hills = [];
    }

    if (placeId === 'santorini') {
      const rand = seededRandom(505);
      for (let z = -22; z < 66; z += 4) {
        ground.push({ pts: [[-3.8, 0, z], [3.3, 0, z], [3.3, 0, z + 4], [-3.8, 0, z + 4]], color: '#e5dfd6', z: z + 2 });
        // 愛琴海懸崖右側矮牆
        objects.push(makeBoxPoly(3.25, 0.55, z + 2, [[3.1, 0, z], [3.4, 0, z], [3.4, 1.05, z], [3.1, 1.05, z]], '#f7f5f0', 0.96, [0, 0, -1]));
        objects.push(makeBoxPoly(3.1, 0.55, z + 2, [[3.1, 0, z], [3.1, 0, z + 4], [3.1, 1.05, z + 4], [3.1, 1.05, z]], '#f2efe9', 0.98, [-1, 0, 0]));
        objects.push(makeBoxPoly(3.25, 1.05, z + 2, [[3.05, 1.05, z], [3.45, 1.05, z], [3.45, 1.05, z + 4], [3.05, 1.05, z + 4]], '#fbfaf7', 1.05, [0, 1, 0]));
      }
      // 左側純白基克拉澤斯建築
      for (let z = -18; z < 60; z += 7.4) {
        const z1 = z + 7.0;
        const h = 4.2 + rand() * 2.8;
        const details = buildStreetFacadeDetails(rand, -3.8, 1, z, z1, h, {
          floors: h > 5.8 ? 2 : 1,
          colWidth: 2.3,
          frameColor: '#1f64ba',
          shutterColor: '#2570cc',
          glassDay: '#355f8f',
          glassLit: '#ffdf9e',
          litProb: 0.55
        });
        objects.push(makeWallX(-3.8, z, z1, 0, h, 1, '#f8f6f2', 1.0, details));
        // 九重葛桃紅花叢
        if (rand() > 0.35) {
          objects.push({ kind: 'foliage', cx: -3.2, cy: 2.8 + rand() * 0.9, cz: z + 3.2, r: 0.95, color: '#d9387a' });
        }
      }
      // 指標性藍頂教堂
      addSolidBox(objects, -9.8, -4.0, 0, 5.2, 22, 31, '#faf8f4', '#f2efe9', '#fbfaf7');
      landmark = { type: 'blueDome', x: -6.8, y: 5.2, z: 26.5, r: 2.9 };
      // 遠景愛琴海與火山島
      seaHorizon = { color: '#1b649c', rightStart: -0.05, rightEnd: 2.8 };
      hills = [
        { amp: 0.055, base: -0.025, freq: 1.8, phase: 2.2, far: true }
      ];
    }

    if (placeId === 'zermatt') {
      const rand = seededRandom(606);
      for (let z = -22; z < 84; z += 4) {
        ground.push({ pts: [[-4.8, 0, z], [4.8, 0, z], [4.8, 0, z + 4], [-4.8, 0, z + 4]], color: '#9ea8b3', z: z + 2 });
        // 街邊積雪
        ground.push({ pts: [[-4.8, 0.08, z], [-3.2, 0.08, z], [-3.2, 0.08, z + 4], [-4.8, 0.08, z + 4]], color: '#eaf1f8', z: z + 2 });
        ground.push({ pts: [[3.2, 0.08, z], [4.8, 0.08, z], [4.8, 0.08, z + 4], [3.2, 0.08, z + 4]], color: '#eaf1f8', z: z + 2 });
      }
      const chaletColors = ['#5c4230', '#694b36', '#4f3828', '#73533d'];
      for (let side of [-1, 1]) {
        const x = side * 4.8;
        const nx = -side;
        for (let z = -18; z < 66; z += 8.6) {
          const z1 = z + 8.0;
          const h = 6.2 + rand() * 2.0;
          const details = buildStreetFacadeDetails(rand, x, nx, z, z1, h, {
            floors: 2,
            colWidth: 2.2,
            frameColor: '#ede8e1',
            glassDay: '#536c84',
            glassLit: '#ffc96d',
            balconyColor: '#412d20',
            litProb: 0.85
          });
          // 厚積雪屋簷
          details.push({
            type: 'poly',
            pts: [
              [x + nx * 0.02, h + 1.15, z - 0.3],
              [x + nx * 0.02, h + 1.15, z1 + 0.3],
              [x + nx * 1.15, h - 0.05, z1 + 0.3],
              [x + nx * 1.15, h - 0.05, z - 0.3]
            ],
            color: '#edf3f9',
            shade: 1.02
          });
          objects.push(makeWallX(x, z, z1, 0, h, nx, chaletColors[Math.floor(rand() * chaletColors.length)], 1.0, details));
          if (rand() > 0.35 && z > 2) {
            addTree(objects, side * 3.7, z + 4.1, 1.5, 1.55, '#2b5542', '#3d2c21', 'pine');
          }
          if (rand() > 0.48) {
            addStreetLamp(objects, glows, side * 3.35, z + 1.4, 3.8, '#262b30', '#ffe2a6');
          }
        }
      }
      landmark = { type: 'matterhorn', x: 0, z: 142 };
      hills = [
        { amp: 0.14, base: 0.02, freq: 2.8, phase: 0.2, far: true }
      ];
    }

    return { ground, objects, glows, cables, dynamicProps, landmark, hills, seaHorizon };
  }

  /* =========================================================
   * 6. 遠景地標繪製（五重塔、艾菲爾鐵塔、藍頂教堂、馬特洪峰）
   * ========================================================= */
  function drawLandmark(ctx, lm, pal, timeSec) {
    if (!lm) return;

    if (lm.type === 'pagoda') {
      const { x, z } = lm;
      const dist = Math.hypot(x - cam.x, z - cam.z);
      const bodyC = shadeHex('#b83c2d', dist, pal, 0.92, 140, 0.72);
      const roofC = shadeHex('#2c3035', dist, pal, 0.96, 140, 0.72);
      const goldC = shadeEmissive('#ffd582', dist, pal, 0.6 + pal.windowLit * 0.45);
      for (let i = 0; i < 5; i++) {
        const y0 = i * 5.2;
        const w = 5.4 - i * 0.62;
        drawWorldPoly(ctx, [[x - w, y0, z], [x + w, y0, z], [x + w, y0 + 3.6, z], [x - w, y0 + 3.6, z]], bodyC);
        drawWorldPoly(ctx, [[x - w * 1.42, y0 + 3.4, z - 0.1], [x + w * 1.42, y0 + 3.4, z - 0.1], [x + w * 0.85, y0 + 5.6, z], [x - w * 0.85, y0 + 5.6, z]], roofC);
        if (pal.windowLit > 0.35) {
          drawWorldPoly(ctx, [[x - 0.8, y0 + 1.0, z - 0.15], [x + 0.8, y0 + 1.0, z - 0.15], [x + 0.8, y0 + 2.4, z - 0.15], [x - 0.8, y0 + 2.4, z - 0.15]], goldC);
        }
      }
      drawWorldLine(ctx, [x, 26.2, z], [x, 38.5, z], roofC, 4);
      if (pal.lampGlow > 0.3) {
        drawGlowSprite(ctx, x, 14, z - 2, 12, '255,190,108', pal.lampGlow * 0.25);
      }
    }

    if (lm.type === 'eiffel') {
      const { x, z } = lm;
      const dist = Math.hypot(x - cam.x, z - cam.z);
      const col = shadeHex('#685c4f', dist, pal, 0.94, 190, 0.72);
      const litCol = pal.lampGlow > 0.25 ? shadeEmissive('#f2ba66', dist, pal, 0.88) : col;
      // 四層梯形結構
      drawWorldPoly(ctx, [[x - 16, 0, z], [x - 9, 0, z], [x - 6.8, 16, z], [x - 11, 16, z]], litCol);
      drawWorldPoly(ctx, [[x + 9, 0, z], [x + 16, 0, z], [x + 11, 16, z], [x + 6.8, 16, z]], litCol);
      drawWorldPoly(ctx, [[x - 10.5, 16, z], [x + 10.5, 16, z], [x + 5.8, 32, z], [x - 5.8, 32, z]], litCol);
      drawWorldPoly(ctx, [[x - 5.2, 32, z], [x + 5.2, 32, z], [x + 1.8, 52, z], [x - 1.8, 52, z]], litCol);
      drawWorldPoly(ctx, [[x - 1.4, 52, z], [x + 1.4, 52, z], [x + 0.3, 62, z], [x - 0.3, 62, z]], litCol);
      // 第一與第二觀景層平台
      drawWorldPoly(ctx, [[x - 11.8, 15.2, z - 0.2], [x + 11.8, 15.2, z - 0.2], [x + 11.8, 16.9, z - 0.2], [x - 11.8, 16.9, z - 0.2]], col);
      drawWorldPoly(ctx, [[x - 6.8, 31.2, z - 0.2], [x + 6.8, 31.2, z - 0.2], [x + 6.8, 32.8, z - 0.2], [x - 6.8, 32.8, z - 0.2]], col);
      // 夜晚柔和閃爍燈光
      if (pal.lampGlow > 0.45) {
        drawGlowSprite(ctx, x, 26, z - 2, 24, '255,204,116', pal.lampGlow * 0.32);
        const pulse = 0.55 + Math.sin(timeSec * 3.2) * 0.35;
        drawGlowSprite(ctx, x, 62, z - 1, 7, '255,244,205', pulse * pal.lampGlow * 0.6);
      }
    }

    if (lm.type === 'blueDome') {
      const { x, y, z, r } = lm;
      const dist = Math.hypot(x - cam.x, z - cam.z);
      const drumC = shadeHex('#f6f4ef', dist, pal, 1.0);
      const domeC = shadeHex('#1f6fd1', dist, pal, 1.02);
      const crossC = shadeHex('#ffffff', dist, pal, 1.05);
      // 圓鼓基座與藍圓頂多層切面
      const segs = 12;
      for (let i = 0; i < segs; i++) {
        const a0 = (i / segs) * Math.PI * 2;
        const a1 = ((i + 1) / segs) * Math.PI * 2;
        drawWorldPoly(ctx, [
          [x + Math.cos(a0) * r, y, z + Math.sin(a0) * r],
          [x + Math.cos(a1) * r, y, z + Math.sin(a1) * r],
          [x + Math.cos(a1) * r, y + 1.5, z + Math.sin(a1) * r],
          [x + Math.cos(a0) * r, y + 1.5, z + Math.sin(a0) * r]
        ], drumC);
        for (let ring = 0; ring < 3; ring++) {
          const e0 = (ring / 3) * (Math.PI * 0.5);
          const e1 = ((ring + 1) / 3) * (Math.PI * 0.5);
          const r0 = Math.cos(e0) * r * 1.02;
          const r1 = Math.cos(e1) * r * 1.02;
          const h0 = y + 1.45 + Math.sin(e0) * r * 0.92;
          const h1 = y + 1.45 + Math.sin(e1) * r * 0.92;
          const shade = 0.88 + Math.cos(a0 + 0.6) * 0.14;
          drawWorldPoly(ctx, [
            [x + Math.cos(a0) * r0, h0, z + Math.sin(a0) * r0],
            [x + Math.cos(a1) * r0, h0, z + Math.sin(a1) * r0],
            [x + Math.cos(a1) * r1, h1, z + Math.sin(a1) * r1],
            [x + Math.cos(a0) * r1, h1, z + Math.sin(a0) * r1]
          ], shadeHex('#1c6fd6', dist, pal, shade));
        }
      }
      const topY = y + 1.45 + r * 0.92;
      drawWorldLine(ctx, [x, topY, z], [x, topY + 1.15, z], crossC, 3);
      drawWorldLine(ctx, [x - 0.35, topY + 0.78, z], [x + 0.35, topY + 0.78, z], crossC, 3);
    }

    if (lm.type === 'matterhorn') {
      const { x, z } = lm;
      const dist = Math.hypot(x - cam.x, z - cam.z);
      const snowLight = shadeHex('#f3f7fc', dist, pal, 1.02, 230, 0.55);
      const snowShade = shadeHex('#8ea7c4', dist, pal, 0.94, 230, 0.58);
      const rockC = shadeHex('#5c6675', dist, pal, 0.88, 230, 0.58);
      // 兩側遠山肩坡
      drawWorldPoly(ctx, [[x - 86, 0, z + 6], [x - 24, 0, z + 2], [x - 38, 36, z + 4]], rockC);
      drawWorldPoly(ctx, [[x + 22, 0, z + 2], [x + 88, 0, z + 6], [x + 42, 32, z + 4]], snowShade);
      // 馬特洪峰標誌性雙切面錐體
      drawWorldPoly(ctx, [[x - 42, 0, z], [x - 4, 0, z - 8], [x - 2, 74, z]], snowShade);
      drawWorldPoly(ctx, [[x - 4, 0, z - 8], [x + 40, 0, z], [x - 2, 74, z]], snowLight);
      drawWorldPoly(ctx, [[x - 22, 36, z - 2], [x - 4, 0, z - 8], [x - 2, 74, z]], rockC);
    }
  }

  /* =========================================================
   * 7. 粒子、星星、雲朵
   * ========================================================= */
  const stars = (() => {
    const r = seededRandom(777);
    const list = [];
    for (let i = 0; i < 130; i++) {
      list.push({
        az: (r() - 0.5) * Math.PI * 2,
        el: 0.08 + r() * 0.72,
        size: 0.9 + r() * 1.4,
        phase: r() * Math.PI * 2
      });
    }
    return list;
  })();

  const clouds = (() => {
    const r = seededRandom(888);
    const list = [];
    for (let i = 0; i < 16; i++) {
      list.push({
        az: (r() - 0.5) * Math.PI * 2,
        el: 0.14 + r() * 0.34,
        speed: 0.004 + r() * 0.006,
        scale: 0.7 + r() * 0.9
      });
    }
    return list;
  })();

  const particles = (() => {
    const r = seededRandom(999);
    const list = [];
    for (let i = 0; i < 70; i++) {
      list.push({
        x: (r() - 0.5) * 16,
        y: r() * 8,
        z: r() * 44,
        speedY: 0.35 + r() * 0.55,
        drift: r() * Math.PI * 2,
        size: 0.04 + r() * 0.045
      });
    }
    return list;
  })();

  /* =========================================================
   * 8. 主渲染器與互動狀態
   * ========================================================= */
  const canvas = document.getElementById('streetCanvas');
  const ctx = canvas.getContext('2d');
  const fadeCurtain = document.getElementById('fadeCurtain');
  const placeNameEl = document.getElementById('placeName');
  const placeMetaEl = document.getElementById('placeMeta');
  const spotLabelEl = document.getElementById('spotLabel');
  const timeSwitch = document.getElementById('timeSwitch');
  const togglePlacesBtn = document.getElementById('togglePlacesBtn');
  const placesDrawer = document.getElementById('placesDrawer');
  const closePlacesBtn = document.getElementById('closePlacesBtn');
  const placesList = document.getElementById('placesList');
  const waypointsBar = document.getElementById('waypointsBar');
  const hintToast = document.getElementById('hintToast');
  const compassBtn = document.getElementById('compassBtn');
  const compassNeedle = document.getElementById('compassNeedle');
  const zoomInBtn = document.getElementById('zoomInBtn');
  const zoomOutBtn = document.getElementById('zoomOutBtn');
  const fullscreenBtn = document.getElementById('fullscreenBtn');

  let currentPlace = PLACES[0];
  let currentTime = currentPlace.defaultTime;
  let scene = buildScene(currentPlace.id);
  let width = 0;
  let height = 0;
  let dpr = 1;
  let lastFrame = performance.now();
  let navArrowsScreen = [];
  let hasInteracted = false;

  const keys = new Set();

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function markInteracted() {
    if (!hasInteracted) {
      hasInteracted = true;
      hintToast.classList.add('hidden');
    }
  }

  function updateUI() {
    placeNameEl.textContent = currentPlace.name;
    placeMetaEl.textContent = `${currentPlace.country} · ${currentPlace.coords}`;
    updateSpotLabel();

    timeSwitch.querySelectorAll('button').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.time === currentTime);
    });

    placesList.querySelectorAll('.place-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.id === currentPlace.id);
    });
  }

  function updateSpotLabel() {
    let bestIdx = 0;
    let bestDist = Infinity;
    currentPlace.waypoints.forEach((wp, i) => {
      const d = Math.abs(cam.z - wp.z);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    });
    spotLabelEl.textContent = currentPlace.waypoints[bestIdx].label;
    waypointsBar.querySelectorAll('.waypoint-btn').forEach((btn, i) => {
      btn.classList.toggle('active', i === bestIdx);
    });
  }

  function renderPlacesList() {
    placesList.innerHTML = '';
    PLACES.forEach((place) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'place-item';
      btn.dataset.id = place.id;
      btn.innerHTML = `
        <span class="place-swatch" style="background:${place.swatch}"></span>
        <span class="place-item-text">
          <span class="place-item-title">${place.name}</span>
          <span class="place-item-sub">${place.country} · ${place.coords}</span>
        </span>
      `;
      btn.addEventListener('click', () => {
        setDrawerOpen(false);
        if (place.id !== currentPlace.id) {
          travelTo(place.id);
        }
      });
      placesList.appendChild(btn);
    });
  }

  function renderWaypoints() {
    waypointsBar.innerHTML = '';
    currentPlace.waypoints.forEach((wp) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'waypoint-btn';
      btn.textContent = wp.label;
      btn.addEventListener('click', () => {
        markInteracted();
        cam.targetZ = clamp(wp.z, currentPlace.minZ, currentPlace.maxZ);
        cam.targetX = currentPlace.startX;
      });
      waypointsBar.appendChild(btn);
    });
  }

  function setDrawerOpen(open) {
    placesDrawer.classList.toggle('open', open);
    placesDrawer.setAttribute('aria-hidden', String(!open));
    togglePlacesBtn.setAttribute('aria-expanded', String(open));
  }

  function travelTo(placeId) {
    const next = PLACES.find((p) => p.id === placeId);
    if (!next) return;
    fadeCurtain.classList.add('active');
    setTimeout(() => {
      currentPlace = next;
      currentTime = next.defaultTime;
      scene = buildScene(next.id);
      cam.x = cam.targetX = next.startX;
      cam.z = cam.targetZ = next.waypoints[0].z;
      cam.yaw = cam.targetYaw = 0;
      cam.pitch = cam.targetPitch = 0.02;
      cam.fov = cam.targetFov = 1.0;
      renderWaypoints();
      updateUI();
      setTimeout(() => fadeCurtain.classList.remove('active'), 80);
    }, 360);
  }

  /* 繪製天空、星星、日月、雲層、遠景山巒與海平線 */
  function drawSkyAndHorizon(pal, timeSec) {
    const horizonY = cam.halfH + Math.tan(cam.pitch) * cam.focal;
    const clampedH = clamp(horizonY, -height, height * 2);

    const skyGrad = ctx.createLinearGradient(0, Math.min(0, clampedH - height * 0.9), 0, clampedH + 30);
    skyGrad.addColorStop(0, `rgb(${pal.skyTop[0]},${pal.skyTop[1]},${pal.skyTop[2]})`);
    skyGrad.addColorStop(0.58, `rgb(${pal.skyMid[0]},${pal.skyMid[1]},${pal.skyMid[2]})`);
    skyGrad.addColorStop(1, `rgb(${pal.skyHorizon[0]},${pal.skyHorizon[1]},${pal.skyHorizon[2]})`);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    // 星星
    if (pal.starAlpha > 0.02) {
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const p = projectDirToScreen(s.az, s.el);
        if (!p || p.y > horizonY || p.x < -10 || p.x > width + 10) continue;
        const twinkle = 0.65 + Math.sin(timeSec * 1.9 + s.phase) * 0.35;
        ctx.fillStyle = `rgba(255,252,240,${pal.starAlpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 太陽或月亮
    const cel = projectDirToScreen(pal.sunAz, pal.sunEl);
    if (cel && cel.x > -200 && cel.x < width + 200) {
      const glowR = currentTime === 'sunset' ? 190 : 120;
      const halo = ctx.createRadialGradient(cel.x, cel.y, 4, cel.x, cel.y, glowR);
      halo.addColorStop(0, currentTime === 'night' ? 'rgba(235,244,255,0.92)' : 'rgba(255,246,214,0.92)');
      halo.addColorStop(0.18, currentTime === 'sunset' ? 'rgba(255,180,104,0.52)' : 'rgba(255,232,175,0.28)');
      halo.addColorStop(1, 'rgba(255,210,150,0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cel.x, cel.y, glowR, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = pal.sunColor;
      ctx.beginPath();
      ctx.arc(cel.x, cel.y, currentTime === 'night' ? 16 : 22, 0, Math.PI * 2);
      ctx.fill();
    }

    // 雲朵（錨定在 360° 天球上）
    const cRgb = `${pal.cloudColor[0]},${pal.cloudColor[1]},${pal.cloudColor[2]}`;
    for (let i = 0; i < clouds.length; i++) {
      const cl = clouds[i];
      const az = wrapAngle(cl.az + timeSec * cl.speed);
      const p = projectDirToScreen(az, cl.el);
      if (!p || p.y > horizonY + 10 || p.x < -220 || p.x > width + 220) continue;
      const s = cl.scale * cam.fov * 64;
      ctx.fillStyle = `rgba(${cRgb},${pal.cloudAlpha})`;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, s * 1.15, s * 0.3, 0, 0, Math.PI * 2);
      ctx.ellipse(p.x - s * 0.45, p.y - s * 0.08, s * 0.65, s * 0.25, 0, 0, Math.PI * 2);
      ctx.ellipse(p.x + s * 0.5, p.y - s * 0.05, s * 0.6, s * 0.22, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 遠海（聖托里尼 / 九份遠眺）
    if (scene.seaHorizon) {
      const seaCol = shadeHex(scene.seaHorizon.color, 95, pal, 0.96, 175, 0.6);
      ctx.fillStyle = seaCol;
      ctx.fillRect(0, horizonY - 2, width, height - horizonY + 4);
    }

    // 遠山輪廓
    if (scene.hills.length > 0) {
      const steps = 64;
      scene.hills.forEach((h) => {
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let i = 0; i <= steps; i++) {
          const sx = (i / steps) * width;
          const angOffset = Math.atan((sx - cam.halfW) / cam.focal);
          const worldAz = cam.yaw + angOffset;
          const el = h.base +
            Math.abs(Math.sin(worldAz * h.freq + h.phase)) * h.amp +
            Math.sin(worldAz * (h.freq * 2.3) + 0.7) * (h.amp * 0.28);
          const sy = horizonY - Math.tan(el) * cam.focal;
          ctx.lineTo(sx, sy);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = h.far ? pal.hillFar : pal.hillNear;
        ctx.fill();
      });
    }

    // 地平線底色（避免往下看時露出天空）
    if (horizonY < height && !scene.seaHorizon) {
      ctx.fillStyle = `rgb(${pal.fog[0]},${pal.fog[1]},${pal.fog[2]})`;
      ctx.fillRect(0, horizonY, width, height - horizonY + 2);
    }
  }

  /* 繪製建築牆面與其附屬窗戶 / 遮棚（避免 Z-fighting） */
  function drawWall(ctx, w, pal) {
    const dot = w.normal[0] * (cam.x - w.cx) + w.normal[2] * (cam.z - w.cz);
    if (dot <= 0.01) return;
    const dist = Math.hypot(w.cx - cam.x, w.cz - cam.z);
    drawWorldPoly(ctx, w.pts, shadeHex(w.color, dist, pal, w.shade));

    for (let i = 0; i < w.details.length; i++) {
      const d = w.details[i];
      if (d.type === 'poly') {
        drawWorldPoly(ctx, d.pts, shadeHex(d.color, dist, pal, d.shade || 1));
      } else if (d.type === 'line') {
        drawWorldLine(ctx, d.a, d.b, shadeHex(d.color, dist, pal, 0.9), d.width || 2);
      } else if (d.type === 'window') {
        const useLit = d.isLit && pal.windowLit > 0.25;
        const c = useLit
          ? shadeEmissive(d.litColor, dist, pal, 0.65 + pal.windowLit * 0.35)
          : shadeHex(d.dayColor, dist, pal, 0.95);
        drawWorldPoly(ctx, d.pts, c);
      }
    }
  }

  function drawSceneObjects(pal, timeSec) {
    const drawList = [];
    for (let i = 0; i < scene.objects.length; i++) {
      const obj = scene.objects[i];
      const dist2 = (obj.cx - cam.x) ** 2 + (obj.cz - cam.z) ** 2;
      if (dist2 > 180 * 180) continue;
      drawList.push({ obj, dist2 });
    }

    // 威尼斯貢多拉動態位置
    for (let i = 0; i < scene.dynamicProps.length; i++) {
      const dp = scene.dynamicProps[i];
      const z = dp.z + Math.sin(timeSec * 0.16 + dp.phase) * 1.4;
      const dist2 = (dp.x - cam.x) ** 2 + (z - cam.z) ** 2;
      drawList.push({ obj: { kind: 'gondola', x: dp.x, z, bob: Math.sin(timeSec * 1.6 + dp.phase) * 0.04 }, dist2 });
    }

    drawList.sort((a, b) => b.dist2 - a.dist2);

    for (let i = 0; i < drawList.length; i++) {
      const { obj, dist2 } = drawList[i];
      const dist = Math.sqrt(dist2);
      if (obj.kind === 'wall') {
        drawWall(ctx, obj, pal);
      } else if (obj.kind === 'poly') {
        if (obj.normal) {
          const dot =
            obj.normal[0] * (cam.x - obj.cx) +
            obj.normal[1] * (cam.y - obj.cy) +
            obj.normal[2] * (cam.z - obj.cz);
          if (dot <= 0.01) continue;
        }
        drawWorldPoly(ctx, obj.pts, shadeHex(obj.color, dist, pal, obj.shade || 1), obj.stroke || null);
      } else if (obj.kind === 'pole') {
        const w = clamp((obj.width / Math.max(dist, 2)) * 9, 1.2, 22);
        drawWorldLine(ctx, obj.a, obj.b, shadeHex(obj.color, dist, pal, 0.94), w);
      } else if (obj.kind === 'lampHead') {
        const cp = toCamSpace(obj.cx, obj.cy, obj.cz);
        if (cp.z < NEAR) continue;
        const sp = projectCam(cp);
        const r = clamp((obj.r / cp.z) * cam.focal, 2, 16);
        ctx.fillStyle = pal.lampGlow > 0.2 ? shadeEmissive(obj.color, dist, pal, 1.0) : '#f0ede4';
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, r, 0, Math.PI * 2);
        ctx.fill();
      } else if (obj.kind === 'lantern') {
        const cp = toCamSpace(obj.cx, obj.cy, obj.cz);
        if (cp.z < NEAR) continue;
        const sp = projectCam(cp);
        const r = clamp((obj.r / cp.z) * cam.focal, 2, 24);
        ctx.fillStyle = shadeEmissive(obj.color, dist, pal, 0.72 + pal.lampGlow * 0.35);
        ctx.beginPath();
        ctx.ellipse(sp.x, sp.y, r * 0.78, r * 1.05, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (obj.kind === 'foliage') {
        const cp = toCamSpace(obj.cx, obj.cy, obj.cz);
        if (cp.z < NEAR) continue;
        const sp = projectCam(cp);
        const r = clamp((obj.r / cp.z) * cam.focal, 4, 180);
        const cMain = shadeHex(obj.color, dist, pal, 1.0);
        const cDark = shadeHex(obj.color, dist, pal, 0.84);
        ctx.fillStyle = cDark;
        ctx.beginPath();
        ctx.arc(sp.x - r * 0.35, sp.y + r * 0.14, r * 0.72, 0, Math.PI * 2);
        ctx.arc(sp.x + r * 0.36, sp.y + r * 0.18, r * 0.68, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = cMain;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y - r * 0.08, r * 0.82, 0, Math.PI * 2);
        ctx.fill();
      } else if (obj.kind === 'gondola') {
        const { x, z, bob } = obj;
        const hull = shadeHex('#191b1f', dist, pal, 0.92);
        const trim = shadeHex('#b8893d', dist, pal, 1.0);
        drawWorldPoly(ctx, [
          [x - 0.55, 0.05 + bob, z - 2.6],
          [x + 0.55, 0.05 + bob, z - 2.6],
          [x + 0.72, 0.52 + bob, z - 0.8],
          [x - 0.72, 0.52 + bob, z - 0.8]
        ], hull);
        drawWorldPoly(ctx, [
          [x - 0.72, 0.52 + bob, z - 0.8],
          [x + 0.72, 0.52 + bob, z - 0.8],
          [x + 0.14, 1.05 + bob, z + 3.2],
          [x - 0.14, 1.05 + bob, z + 3.2]
        ], hull);
        drawWorldLine(ctx, [x, 0.4 + bob, z + 2.8], [x, 1.45 + bob, z + 3.3], trim, 2.5);
      }
    }
  }

  /* 繪製地面與水面漣漪 */
  function drawGround(pal, timeSec) {
    const sorted = scene.ground.slice().sort((a, b) => Math.abs(b.z - cam.z) - Math.abs(a.z - cam.z));
    for (let i = 0; i < sorted.length; i++) {
      const g = sorted[i];
      const dist = Math.abs(g.z - cam.z);
      drawWorldPoly(ctx, g.pts, shadeHex(g.color, dist, pal, g.isWater ? 1.05 : 1.0));
      if (g.isWater) {
        const rAlpha = currentTime === 'night' ? 0.22 : 0.34;
        for (let r = 0; r < 2; r++) {
          const rz = g.z - 1.2 + r * 2.1 + Math.sin(timeSec * 0.9 + g.z + r) * 0.35;
          const rx0 = -3.4 + Math.sin(timeSec * 0.7 + r + g.z) * 0.4;
          const rx1 = rx0 + 1.8;
          drawWorldLine(ctx, [rx0, 0.02, rz], [rx1, 0.02, rz], `rgba(255,244,220,${rAlpha})`, 1.4);
        }
      }
    }
  }

  /* 繪製地面導航箭頭（像 Google 街景一樣可點擊前進 / 後退） */
  function drawNavMarkers() {
    navArrowsScreen = [];
    const candidates = [];
    if (cam.z < currentPlace.maxZ - 1.5) {
      candidates.push({ dir: 1, z: Math.min(currentPlace.maxZ, cam.z + 10.5) });
    }
    if (cam.z > currentPlace.minZ + 1.5) {
      candidates.push({ dir: -1, z: Math.max(currentPlace.minZ, cam.z - 10.5) });
    }

    candidates.forEach(({ dir, z }) => {
      const mx = currentPlace.startX;
      const y = currentPlace.id === 'venice' ? 0.32 : 0.08;
      const cp = toCamSpace(mx, y, z);
      if (cp.z < 1.8) return;
      const sp = projectCam(cp);
      if (sp.x < 40 || sp.x > width - 40 || sp.y < 60 || sp.y > height - 40) return;
      const rx = clamp((1.15 / cp.z) * cam.focal, 18, 42);
      const ry = rx * 0.42;

      ctx.save();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(sp.x, sp.y, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 內嵌方向箭頭
      const arrowH = ry * 0.46;
      const arrowW = rx * 0.34;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      if (dir === 1) {
        ctx.moveTo(sp.x - arrowW, sp.y + arrowH * 0.45);
        ctx.lineTo(sp.x, sp.y - arrowH * 0.65);
        ctx.lineTo(sp.x + arrowW, sp.y + arrowH * 0.45);
      } else {
        ctx.moveTo(sp.x - arrowW, sp.y - arrowH * 0.45);
        ctx.lineTo(sp.x, sp.y + arrowH * 0.65);
        ctx.lineTo(sp.x + arrowW, sp.y - arrowH * 0.45);
      }
      ctx.stroke();
      ctx.restore();

      navArrowsScreen.push({ x: sp.x, y: sp.y, rx: rx + 10, ry: ry + 12, targetZ: z });
    });
  }

  /* 繪製飄落櫻花 / 雪花 / 薄霧粒子 */
  function drawParticles(dt, pal) {
    const type = currentPlace.particleType;
    if (!type) return;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y -= p.speedY * dt * (type === 'snow' ? 1.15 : type === 'sakura' ? 0.72 : 0.25);
      p.x += Math.sin(p.drift + performance.now() * 0.0012) * dt * (type === 'sakura' ? 0.65 : 0.25);
      if (p.y < 0.1) {
        p.y = 7.8;
        p.z = cam.z + 2 + ((i * 7.3) % 34);
      }
      const wz = p.z;
      const cp = toCamSpace(cam.x + p.x * 0.7, p.y, wz);
      if (cp.z < 1.2 || cp.z > 36) continue;
      const sp = projectCam(cp);
      const sr = clamp((p.size / cp.z) * cam.focal, 1.3, 6.5);

      if (type === 'sakura') {
        ctx.fillStyle = `rgba(255,204,218,${currentTime === 'night' ? 0.45 : 0.85})`;
        ctx.beginPath();
        ctx.ellipse(sp.x, sp.y, sr * 1.2, sr * 0.7, p.drift, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === 'snow') {
        ctx.fillStyle = `rgba(255,255,255,${currentTime === 'night' ? 0.62 : 0.88})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sr, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === 'mist') {
        ctx.fillStyle = `rgba(${pal.fog[0]},${pal.fog[1]},${pal.fog[2]},0.08)`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sr * 12, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = `rgba(255,244,214,${currentTime === 'sunset' ? 0.34 : 0.16})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sr * 0.75, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function updateMovement(dt) {
    const moveSpeed = 10.5;
    const turnSpeed = 1.65;
    const forwardX = Math.sin(cam.yaw);
    const forwardZ = Math.cos(cam.yaw);

    if (keys.has('KeyW') || keys.has('ArrowUp')) {
      markInteracted();
      cam.targetX += forwardX * moveSpeed * dt;
      cam.targetZ += forwardZ * moveSpeed * dt;
    }
    if (keys.has('KeyS') || keys.has('ArrowDown')) {
      markInteracted();
      cam.targetX -= forwardX * moveSpeed * dt;
      cam.targetZ -= forwardZ * moveSpeed * dt;
    }
    if (keys.has('KeyA') || keys.has('ArrowLeft')) {
      markInteracted();
      cam.targetYaw -= turnSpeed * dt;
    }
    if (keys.has('KeyD') || keys.has('ArrowRight')) {
      markInteracted();
      cam.targetYaw += turnSpeed * dt;
    }

    cam.targetX = clamp(cam.targetX, currentPlace.minX, currentPlace.maxX);
    cam.targetZ = clamp(cam.targetZ, currentPlace.minZ, currentPlace.maxZ);
    cam.targetPitch = clamp(cam.targetPitch, -0.32, 0.56);
    cam.targetFov = clamp(cam.targetFov, 0.78, 1.85);

    const smooth = 1 - Math.exp(-8.5 * dt);
    const prevZ = cam.z;
    cam.x = lerp(cam.x, cam.targetX, smooth);
    cam.z = lerp(cam.z, cam.targetZ, smooth);
    cam.yaw = lerp(cam.yaw, cam.targetYaw, smooth);
    cam.pitch = lerp(cam.pitch, cam.targetPitch, smooth);
    cam.fov = lerp(cam.fov, cam.targetFov, smooth);

    // 走路時輕微自然的視線起伏
    const speed = Math.abs(cam.z - prevZ) / Math.max(dt, 0.001);
    if (speed > 0.25) {
      cam.bobPhase += dt * Math.min(speed * 1.4, 9.5);
    }
    cam.y = EYE_HEIGHT + Math.sin(cam.bobPhase) * Math.min(speed * 0.004, 0.042);

    // 同步羅盤指針與當前節點標籤
    const deg = (-cam.yaw * 180) / Math.PI;
    compassNeedle.setAttribute('transform', `rotate(${deg.toFixed(1)} 20 20)`);
    updateSpotLabel();
  }

  function renderFrame(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    const timeSec = now * 0.001;
    const pal = TIME_PALETTES[currentTime];

    updateMovement(dt);
    updateCameraTrig(width, height);

    drawSkyAndHorizon(pal, timeSec);
    drawLandmark(ctx, scene.landmark, pal, timeSec);
    drawGround(pal, timeSec);

    // 橫跨街道的纜線（九份燈籠串）
    for (let i = 0; i < scene.cables.length; i++) {
      const c = scene.cables[i];
      let prev = null;
      for (let s = 0; s <= 6; s++) {
        const t = s / 6;
        const pt = [
          lerp(c.a[0], c.b[0], t),
          lerp(c.a[1], c.b[1], t) - Math.sin(t * Math.PI) * c.droop,
          lerp(c.a[2], c.b[2], t)
        ];
        if (prev) drawWorldLine(ctx, prev, pt, 'rgba(28,24,22,0.85)', 1.5);
        prev = pt;
      }
    }

    drawSceneObjects(pal, timeSec);

    // 黃昏與夜晚的燈光柔暈
    if (pal.lampGlow > 0.05) {
      for (let i = 0; i < scene.glows.length; i++) {
        const g = scene.glows[i];
        drawGlowSprite(ctx, g.x, g.y, g.z, g.r, g.rgb, g.strength * pal.lampGlow);
      }
    }

    drawParticles(dt, pal);
    drawNavMarkers();

    // 柔和電影感暗角
    const vig = ctx.createRadialGradient(cam.halfW, cam.halfH, Math.min(width, height) * 0.34, cam.halfW, cam.halfH, Math.max(width, height) * 0.72);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(8,10,16,0.34)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, width, height);

    requestAnimationFrame(renderFrame);
  }

  /* =========================================================
   * 9. 滑鼠、觸控與鍵盤事件
   * ========================================================= */
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;
  let movedDist = 0;

  function findHoveredArrow(px, py) {
    for (let i = 0; i < navArrowsScreen.length; i++) {
      const a = navArrowsScreen[i];
      if (Math.abs(px - a.x) <= a.rx && Math.abs(py - a.y) <= a.ry) {
        return a;
      }
    }
    return null;
  }

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    movedDist = 0;
    canvas.classList.add('dragging');
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (isDragging) {
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      movedDist += Math.hypot(dx, dy);
      if (movedDist > 4) markInteracted();

      const sens = 0.0044 / cam.fov;
      cam.targetYaw -= dx * sens;
      cam.targetPitch += dy * sens;
    } else {
      const hit = findHoveredArrow(e.clientX, e.clientY);
      canvas.classList.toggle('hover-nav', Boolean(hit));
    }
  });

  function endDrag(e) {
    if (!isDragging) return;
    isDragging = false;
    canvas.classList.remove('dragging');
    if (movedDist < 6) {
      const arrow = findHoveredArrow(e.clientX, e.clientY);
      if (arrow) {
        markInteracted();
        cam.targetZ = arrow.targetZ;
        cam.targetX = currentPlace.startX;
      } else {
        const horizonY = cam.halfH + Math.tan(cam.pitch) * cam.focal;
        if (e.clientY > horizonY + 24) {
          markInteracted();
          const step = Math.cos(cam.yaw) >= 0 ? 9.5 : -9.5;
          cam.targetZ = clamp(cam.targetZ + step, currentPlace.minZ, currentPlace.maxZ);
        }
      }
    }
  }

  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    markInteracted();
    cam.targetFov = clamp(cam.targetFov - e.deltaY * 0.0009, 0.78, 1.85);
  }, { passive: false });

  window.addEventListener('keydown', (e) => {
    if (e.code === 'KeyR') {
      cam.targetYaw = 0;
      cam.targetPitch = 0.02;
      cam.targetFov = 1.0;
    } else if (e.key === '+' || e.key === '=') {
      cam.targetFov = clamp(cam.targetFov + 0.14, 0.78, 1.85);
    } else if (e.key === '-') {
      cam.targetFov = clamp(cam.targetFov - 0.14, 0.78, 1.85);
    } else {
      keys.add(e.code);
    }
  });

  window.addEventListener('keyup', (e) => keys.delete(e.code));

  timeSwitch.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-time]');
    if (!btn) return;
    currentTime = btn.dataset.time;
    updateUI();
  });

  togglePlacesBtn.addEventListener('click', () => {
    setDrawerOpen(!placesDrawer.classList.contains('open'));
  });

  closePlacesBtn.addEventListener('click', () => setDrawerOpen(false));

  compassBtn.addEventListener('click', () => {
    cam.targetYaw = 0;
    cam.targetPitch = 0.02;
  });

  zoomInBtn.addEventListener('click', () => {
    cam.targetFov = clamp(cam.targetFov + 0.18, 0.78, 1.85);
  });

  zoomOutBtn.addEventListener('click', () => {
    cam.targetFov = clamp(cam.targetFov - 0.18, 0.78, 1.85);
  });

  fullscreenBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
    } else {
      document.exitFullscreen?.();
    }
  });

  window.addEventListener('resize', resize);

  /* 啟動 */
  resize();
  renderPlacesList();
  renderWaypoints();
  updateUI();
  requestAnimationFrame(renderFrame);
})();