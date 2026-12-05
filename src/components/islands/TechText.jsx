'use client';

import { useEffect, useRef } from 'react';

import './TechText.css';

const LABEL_FONT = '10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
const FALLOFF_STEPS = 8;
const SPRING = 320;
const INHERIT = /^(currentcolor|inherit)$/i;
const INTRO_DELAY = 0.15;
const KICK_DECAY = 0.62;

const approach = (current, target, dt, seconds) => current + (target - current) * (1 - Math.exp(-dt / seconds));

const clamp01 = value => Math.min(1, Math.max(0, Number(value) || 0));

const smoothstep = (edge0, edge1, value) => {
  const t = clamp01((value - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

const noise = (...values) => {
  let h = 2166136261;
  for (const value of values) {
    h = Math.imul(h ^ (value | 0), 16777619);
    h ^= h >>> 13;
    h = Math.imul(h, 0x5bd1e995);
    h ^= h >>> 15;
  }
  return (h >>> 0) / 4294967296;
};

const signed = value => (value > 0 ? `+${value}` : value < 0 ? `−${-value}` : '0');

const TechText = ({
  text = 'React Bits',
  fontFamily = '',
  fontWeight = 600,
  fontSize = 150,
  letterSpacing = -0.05,
  color = 'currentColor',
  accentColor = 'currentColor',
  align = 'center',
  reach = 200,
  softness = 0.7,
  dashLength = 4,
  dashGap = 2,
  strokeWidth = 1.5,
  lineStyle = 'dashed',
  reveal = 'letter',
  specks = 15,
  selection = true,
  labels = true,
  draggable = true,
  bounce = 0.4,
  sweep = true,
  speed = 1,
  clickKick = true,
  intro = 'none',
  introDuration = 2,
  guides = false,
  className = '',
  style
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const settingsRef = useRef(null);
  const wakeRef = useRef(() => {});

  useEffect(() => {
    settingsRef.current = {
      text,
      fontFamily,
      fontWeight,
      fontSize,
      letterSpacing,
      color,
      accentColor,
      align,
      reach,
      softness,
      dashLength,
      dashGap,
      strokeWidth,
      lineStyle,
      reveal,
      specks,
      selection,
      labels,
      draggable,
      bounce,
      sweep,
      speed,
      clickKick,
      intro,
      introDuration,
      guides
    };
    wakeRef.current();
  });

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const scratch = document.createElement('canvas');
    const scratchCtx = scratch.getContext('2d');
    if (!container || !canvas || !ctx || !scratchCtx) return undefined;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let raf = 0;
    let last = performance.now();
    let visible = false;
    let alive = true;
    let layoutKey = '';
    let sizeDirty = true;
    let requestedFont = '';
    let word = null;
    let glyphs = [];
    let presence = 0;
    let clock = 0;
    let pulse = 0;
    let placed = false;
    let dragging = -1;
    let cursor = '';
    let introClock = 0;
    let introKind = '';
    let introducing = false;
    let fontsReady = !document.fonts;
    let guideAlpha = 0;
    const kicks = [];
    const press = { x: 0, y: 0, time: 0, index: -1 };
    const pointer = { x: 0, y: 0, inside: false };
    const grab = { x: 0, y: 0 };
    const lens = { x: 0, y: 0 };
    const frame = { x1: 0, y1: 0, x2: 0, y2: 0, alpha: 0, index: -1 };

    const invalidateLayout = () => {
      layoutKey = '';
      wakeRef.current();
    };

    const fontsLoaded = () => {
      fontsReady = true;
      invalidateLayout();
    };

    const family = s => s.fontFamily || getComputedStyle(container).fontFamily || 'sans-serif';
    const fontFor = (s, size) => `${s.fontWeight} ${size}px ${family(s)}`;

    const palette = s => {
      const current = getComputedStyle(container).color || '#000000';
      const pick = value => (!value || INHERIT.test(String(value).trim()) ? current : value);
      return { ink: pick(s.color), accent: pick(s.accentColor) };
    };

    const setFont = (target, s, size) => {
      target.font = fontFor(s, size);
      if ('letterSpacing' in target) target.letterSpacing = `${s.letterSpacing * size}px`;
      target.textAlign = 'left';
      target.textBaseline = 'alphabetic';
    };

    const sprite = (s, view, glyph, stroke, ink) => {
      const pad = Math.ceil(s.strokeWidth * 2 + 4);
      const left = glyph.box.x1 - pad;
      const top = glyph.box.y1 - pad;
      const w = glyph.box.x2 - glyph.box.x1 + pad * 2;
      const h = glyph.box.y2 - glyph.box.y1 + pad * 2;
      const image = document.createElement('canvas');
      image.addEventListener('contextrestored', invalidateLayout);
      image.width = Math.max(1, Math.ceil(w * dpr));
      image.height = Math.max(1, Math.ceil(h * dpr));
      const c = image.getContext('2d');
      if (!c) return { image, left, top };
      c.setTransform(dpr, 0, 0, dpr, -left * dpr, -top * dpr);
      setFont(c, s, view.size);
      if (stroke) {
        c.lineJoin = 'round';
        c.lineWidth = s.strokeWidth * 2;
        c.lineCap = 'butt';
        c.strokeStyle = ink;
        if (s.lineStyle !== 'solid') c.setLineDash([Math.max(1, s.dashLength), Math.max(1, s.dashGap)]);
        c.strokeText(glyph.char, glyph.x, view.baseline);
        c.setLineDash([]);
        c.globalCompositeOperation = 'destination-out';
        c.fillStyle = '#000000';
        c.fillText(glyph.char, glyph.x, view.baseline);
        c.globalCompositeOperation = 'source-over';
      } else {
        c.fillStyle = ink;
        c.fillText(glyph.char, glyph.x, view.baseline);
      }
      return { image, left, top };
    };

    const ensureLayout = (s, ink) => {
      const key = [
        s.text,
        family(s),
        s.fontWeight,
        s.fontSize,
        s.letterSpacing,
        s.align,
        ink,
        s.dashLength,
        s.dashGap,
        s.strokeWidth,
        s.lineStyle,
        width,
        height,
        dpr
      ].join('|');
      if (key === layoutKey && word) return word;
      layoutKey = key;
      const wanted = fontFor(s, 64);
      if (document.fonts && wanted !== requestedFont) {
        requestedFont = wanted;
        document.fonts.load(wanted, s.text || ' ').then(fontsLoaded, () => {});
      }

      const content = s.text || ' ';
      const refSize = 100;
      setFont(ctx, s, refSize);
      const refWidth = Math.max(1, ctx.measureText(content).width);
      const fitWidth = width * 0.92;
      const fitHeight = height * 0.72;
      const size = Math.max(12, Math.min(s.fontSize, (fitWidth / refWidth) * refSize, fitHeight));
      setFont(ctx, s, size);
      const metrics = ctx.measureText(content);
      const wordWidth = metrics.width;
      const asc = metrics.actualBoundingBoxAscent || size * 0.72;
      const desc = metrics.actualBoundingBoxDescent || size * 0.2;
      const cap = metrics.fontBoundingBoxAscent ? metrics.fontBoundingBoxAscent * 0.72 : asc;
      const xHeight = asc * 0.68;
      const baseline = height * 0.5 + (asc - desc) * 0.5;
      const startX =
        s.align === 'left' ? width * 0.04 : s.align === 'right' ? width * 0.96 - wordWidth : (width - wordWidth) * 0.5;

      const view = {
        size,
        baseline,
        startX,
        endX: startX + wordWidth,
        ascent: asc,
        descent: desc,
        capHeight: cap,
        xHeight,
        top: baseline - asc,
        bottom: baseline + desc,
        centerY: baseline - asc * 0.5
      };

      const chars = [...content];
      const built = [];
      for (let i = 0; i < chars.length; i += 1) {
        const ch = chars[i];
        const prefix = chars.slice(0, i).join('');
        const x = startX + ctx.measureText(prefix).width;
        const m = ctx.measureText(ch);
        const w = Math.max(1, m.width);
        const a = m.actualBoundingBoxAscent || asc;
        const d = m.actualBoundingBoxDescent || desc * 0.4;
        const l = m.actualBoundingBoxLeft ?? 0;
        const r = m.actualBoundingBoxRight ?? w;
        const box = {
          x1: x - l,
          y1: baseline - a,
          x2: x + r,
          y2: baseline + d
        };
        const glyph = {
          index: i,
          char: ch,
          x,
          advance: w,
          cx: (box.x1 + box.x2) * 0.5,
          cy: (box.y1 + box.y2) * 0.5,
          box,
          blank: !ch.trim()
        };
        if (!glyph.blank) {
          glyph.solid = sprite(s, view, glyph, false, ink);
          glyph.wire = sprite(s, view, glyph, true, ink);
        }
        built.push(glyph);
      }

      const prev = glyphs;
      glyphs = built.map((g, i) => ({
        ...g,
        ox: prev[i]?.ox ?? 0,
        oy: prev[i]?.oy ?? 0,
        vx: prev[i]?.vx ?? 0,
        vy: prev[i]?.vy ?? 0,
        reveal: prev[i]?.reveal ?? 0
      }));
      word = view;
      return view;
    };

    const drawSprinkle = (g, s, accent, amount) => {
      if (s.specks <= 0 || amount <= 0.02) return;
      const bw = Math.max(8, g.box.x2 - g.box.x1);
      const bh = Math.max(8, g.box.y2 - g.box.y1);
      const step = Math.floor(clock * 6);
      ctx.save();
      ctx.fillStyle = accent;
      for (let i = 0; i < s.specks; i += 1) {
        const tick = step + Math.floor(noise(g.index, i, 7) * 5);
        const life = noise(g.index, i, tick);
        if (life < 0.25) continue;
        const px = g.box.x1 + g.ox - 6 + noise(g.index, i, tick, 1) * (bw + 12);
        const py = g.box.y1 + g.oy - 6 + noise(g.index, i, tick, 2) * (bh + 12);
        const sz = noise(g.index, i, tick, 3) > 0.7 ? 2.5 : 1.5;
        ctx.globalAlpha = amount * (0.25 + 0.65 * noise(g.index, i, tick, 4));
        ctx.fillRect(Math.round(px), Math.round(py), sz, sz);
      }
      ctx.restore();
    };

    const drawGuides = (view, s, accent, alpha) => {
      if (!s.guides || alpha <= 0.01) return;
      const left = Math.max(12, view.startX - 24);
      const right = Math.min(width - 12, view.endX + 24);
      const lines = [
        { y: view.baseline - view.capHeight, label: 'CAP' },
        { y: view.baseline - view.xHeight, label: 'X' },
        { y: view.baseline, label: 'BASE' },
        { y: view.baseline + view.descent, label: 'DESC' }
      ];
      ctx.save();
      ctx.strokeStyle = accent;
      ctx.fillStyle = accent;
      ctx.font = LABEL_FONT;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 3]);
      for (const line of lines) {
        ctx.globalAlpha = alpha * 0.28;
        ctx.beginPath();
        ctx.moveTo(left, Math.round(line.y) + 0.5);
        ctx.lineTo(right, Math.round(line.y) + 0.5);
        ctx.stroke();
        ctx.globalAlpha = alpha * 0.55;
        ctx.fillText(line.label, left, line.y - 2);
      }
      ctx.restore();
    };

    const drawSelection = (s, view, accent, target, activeCount) => {
      if (!s.selection || frame.alpha <= 0.01) return;
      const pad = 6;
      const x1 = frame.x1 - pad;
      const y1 = frame.y1 - pad;
      const x2 = frame.x2 + pad;
      const y2 = frame.y2 + pad;
      const arm = 7;

      ctx.save();
      ctx.strokeStyle = accent;
      ctx.fillStyle = accent;
      ctx.globalAlpha = frame.alpha * 0.85;
      ctx.lineWidth = 1;

      ctx.beginPath();
      ctx.moveTo(x1, y1 + arm);
      ctx.lineTo(x1, y1);
      ctx.lineTo(x1 + arm, y1);
      ctx.moveTo(x2 - arm, y1);
      ctx.lineTo(x2, y1);
      ctx.lineTo(x2, y1 + arm);
      ctx.moveTo(x1, y2 - arm);
      ctx.lineTo(x1, y2);
      ctx.lineTo(x1 + arm, y2);
      ctx.moveTo(x2 - arm, y2);
      ctx.lineTo(x2, y2);
      ctx.lineTo(x2, y2 - arm);
      ctx.stroke();

      ctx.globalAlpha = frame.alpha * 0.16;
      ctx.setLineDash([2, 3]);
      ctx.strokeRect(x1 + 0.5, y1 + 0.5, x2 - x1 - 1, y2 - y1 - 1);
      ctx.setLineDash([]);

      if (s.labels && target) {
        ctx.globalAlpha = frame.alpha * 0.8;
        ctx.font = LABEL_FONT;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        const dx = Math.round(target.ox);
        const dy = Math.round(target.oy);
        const moved = Math.abs(dx) > 1 || Math.abs(dy) > 1;
        const caption = moved
          ? `${target.char}  ${signed(dx)},${signed(dy)}`
          : `${target.char}  ${Math.round(target.box.x2 - target.box.x1)}×${Math.round(target.box.y2 - target.box.y1)}`;
        ctx.fillText(caption, x1, y1 - 4);
      }

      if (dragging >= 0 && target) {
        ctx.globalAlpha = frame.alpha * 0.45;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.moveTo(target.cx, target.cy);
        ctx.lineTo(target.cx + target.ox, target.cy + target.oy);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      if (activeCount > 0 && view) {
        ctx.globalAlpha = frame.alpha * 0.25;
        ctx.fillRect(x1 - 1.5, y1 - 1.5, 3, 3);
        ctx.fillRect(x2 - 1.5, y1 - 1.5, 3, 3);
        ctx.fillRect(x1 - 1.5, y2 - 1.5, 3, 3);
        ctx.fillRect(x2 - 1.5, y2 - 1.5, 3, 3);
      }

      ctx.restore();
    };

    const drawAreaReveal = (s, ink, targetX, targetY, radius) => {
      const pad = Math.ceil(s.strokeWidth * 2 + 12);
      const softnessRatio = clamp01(s.softness);
      const innerR = radius * (1 - softnessRatio * 0.75);
      const outerR = Math.max(innerR + 1, radius);

      for (const g of glyphs) {
        if (g.blank || !g.solid || !g.wire) continue;
        const gx = g.box.x1 + g.ox;
        const gy = g.box.y1 + g.oy;
        const gw = g.box.x2 - g.box.x1;
        const gh = g.box.y2 - g.box.y1;
        const dist = Math.hypot(g.cx + g.ox - targetX, g.cy + g.oy - targetY);
        const reachDist = outerR + Math.hypot(gw, gh) * 0.5;
        if (dist > reachDist || presence <= 0.01) {
          ctx.drawImage(g.solid.image, g.solid.left + g.ox, g.solid.top + g.oy, g.solid.image.width / dpr, g.solid.image.height / dpr);
          continue;
        }

        const w = Math.max(1, Math.ceil(gw + pad * 2));
        const h = Math.max(1, Math.ceil(gh + pad * 2));
        if (scratch.width !== Math.ceil(w * dpr) || scratch.height !== Math.ceil(h * dpr)) {
          scratch.width = Math.ceil(w * dpr);
          scratch.height = Math.ceil(h * dpr);
        }
        const left = gx - pad;
        const top = gy - pad;
        scratchCtx.setTransform(dpr, 0, 0, dpr, -left * dpr, -top * dpr);
        scratchCtx.clearRect(left, top, w, h);
        scratchCtx.drawImage(
          g.solid.image,
          g.solid.left + g.ox,
          g.solid.top + g.oy,
          g.solid.image.width / dpr,
          g.solid.image.height / dpr
        );

        scratchCtx.save();
        scratchCtx.globalCompositeOperation = 'destination-out';
        const grad = scratchCtx.createRadialGradient(targetX, targetY, innerR, targetX, targetY, outerR);
        grad.addColorStop(0, `rgba(0,0,0,${presence})`);
        for (let i = 1; i < FALLOFF_STEPS; i += 1) {
          const t = i / FALLOFF_STEPS;
          grad.addColorStop(t, `rgba(0,0,0,${presence * (1 - smoothstep(0, 1, t))})`);
        }
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        scratchCtx.fillStyle = grad;
        scratchCtx.fillRect(left, top, w, h);
        scratchCtx.restore();

        ctx.drawImage(scratch, left, top, w, h);

        scratchCtx.setTransform(dpr, 0, 0, dpr, -left * dpr, -top * dpr);
        scratchCtx.clearRect(left, top, w, h);
        scratchCtx.drawImage(
          g.wire.image,
          g.wire.left + g.ox,
          g.wire.top + g.oy,
          g.wire.image.width / dpr,
          g.wire.image.height / dpr
        );
        scratchCtx.save();
        scratchCtx.globalCompositeOperation = 'destination-in';
        scratchCtx.fillStyle = grad;
        scratchCtx.fillRect(left, top, w, h);
        scratchCtx.restore();

        ctx.drawImage(scratch, left, top, w, h);
      }

      if (s.selection && presence > 0.02) {
        ctx.save();
        ctx.strokeStyle = ink;
        ctx.globalAlpha = presence * 0.2;
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 4]);
        ctx.beginPath();
        ctx.arc(targetX, targetY, radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    };

    const drawIntro = (s, view, ink, accent) => {
      const duration = Math.max(0.4, s.introDuration || 2);
      const t = clamp01((introClock - INTRO_DELAY) / duration);
      const nonBlank = glyphs.filter(g => !g.blank);
      const n = Math.max(1, nonBlank.length);

      if (introKind === 'type') {
        const cursorPos = t * n;
        const activeIdx = Math.min(n - 1, Math.floor(cursorPos));
        for (let i = 0; i < nonBlank.length; i += 1) {
          const g = nonBlank[i];
          const local = clamp01(cursorPos - i);
          if (local <= 0) continue;
          if (local < 0.75) {
            ctx.save();
            ctx.globalAlpha = smoothstep(0, 0.25, local);
            ctx.drawImage(g.wire.image, g.wire.left, g.wire.top, g.wire.image.width / dpr, g.wire.image.height / dpr);
            ctx.restore();
            drawSprinkle(g, s, accent, 0.7);
          } else {
            const fillMix = smoothstep(0.75, 1, local);
            ctx.save();
            ctx.globalAlpha = 1 - fillMix;
            ctx.drawImage(g.wire.image, g.wire.left, g.wire.top, g.wire.image.width / dpr, g.wire.image.height / dpr);
            ctx.globalAlpha = fillMix;
            ctx.drawImage(g.solid.image, g.solid.left, g.solid.top, g.solid.image.width / dpr, g.solid.image.height / dpr);
            ctx.restore();
          }
        }
        const cur = nonBlank[activeIdx];
        if (cur && t < 1) {
          frame.x1 = approach(frame.x1 || cur.box.x1, cur.box.x1, 0.016, 0.04);
          frame.y1 = approach(frame.y1 || cur.box.y1, cur.box.y1, 0.016, 0.04);
          frame.x2 = approach(frame.x2 || cur.box.x2, cur.box.x2, 0.016, 0.04);
          frame.y2 = approach(frame.y2 || cur.box.y2, cur.box.y2, 0.016, 0.04);
          frame.alpha = 1;
          drawSelection(s, view, accent, cur, 1);
        }
      } else if (introKind === 'assemble') {
        for (let i = 0; i < nonBlank.length; i += 1) {
          const g = nonBlank[i];
          const start = (i / n) * 0.45;
          const local = smoothstep(start, start + 0.55, t);
          if (local < 1) {
            const count = Math.max(12, s.specks * 2);
            ctx.save();
            ctx.fillStyle = accent;
            for (let k = 0; k < count; k += 1) {
              const sx = g.cx + (noise(i, k, 1) - 0.5) * 180 * (1 - local);
              const sy = g.cy + (noise(i, k, 2) - 0.5) * 140 * (1 - local);
              const tx = g.box.x1 + noise(i, k, 3) * (g.box.x2 - g.box.x1);
              const ty = g.box.y1 + noise(i, k, 4) * (g.box.y2 - g.box.y1);
              const px = sx + (tx - sx) * local;
              const py = sy + (ty - sy) * local;
              ctx.globalAlpha = (1 - local * 0.4) * 0.85;
              ctx.fillRect(Math.round(px), Math.round(py), 2, 2);
            }
            ctx.restore();
          }
          if (local > 0.45) {
            const mix = smoothstep(0.45, 1, local);
            ctx.save();
            ctx.globalAlpha = (1 - mix) * 0.9;
            ctx.drawImage(g.wire.image, g.wire.left, g.wire.top, g.wire.image.width / dpr, g.wire.image.height / dpr);
            ctx.globalAlpha = mix;
            ctx.drawImage(g.solid.image, g.solid.left, g.solid.top, g.solid.image.width / dpr, g.solid.image.height / dpr);
            ctx.restore();
          }
        }
      } else if (introKind === 'metrics') {
        const ruleAlpha = t < 0.85 ? smoothstep(0, 0.15, t) : 1 - smoothstep(0.85, 1, t);
        drawGuides(view, { ...s, guides: true }, accent, ruleAlpha);
        const clipProgress = smoothstep(0.2, 0.9, t);
        const clipTop = view.top + (view.bottom - view.top) * (1 - clipProgress);
        for (const g of nonBlank) {
          ctx.save();
          ctx.globalAlpha = smoothstep(0.05, 0.35, t) * (1 - smoothstep(0.7, 0.95, t));
          ctx.drawImage(g.wire.image, g.wire.left, g.wire.top, g.wire.image.width / dpr, g.wire.image.height / dpr);
          ctx.restore();
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, clipTop, width, height - clipTop);
          ctx.clip();
          ctx.drawImage(g.solid.image, g.solid.left, g.solid.top, g.solid.image.width / dpr, g.solid.image.height / dpr);
          ctx.restore();
        }
      }

      if (t >= 1) {
        introducing = false;
      }
    };

    const tick = now => {
      raf = 0;
      if (!alive || !visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      clock += dt;

      const s = settingsRef.current;
      if (!s) return;

      if (sizeDirty) {
        sizeDirty = false;
        const rect = container.getBoundingClientRect();
        dpr = Math.min(2, window.devicePixelRatio || 1);
        width = Math.max(1, rect.width);
        height = Math.max(1, rect.height);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        layoutKey = '';
      }

      const { ink, accent } = palette(s);
      const view = ensureLayout(s, ink);

      if (!placed) {
        placed = true;
        lens.x = width * 0.5;
        lens.y = view.centerY;
        if (s.intro && s.intro !== 'none' && !reducedMotion) {
          introKind = s.intro;
          introClock = 0;
          introducing = true;
        }
      }

      if (s.intro !== introKind && s.intro && s.intro !== 'none' && !reducedMotion) {
        introKind = s.intro;
        introClock = 0;
        introducing = true;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      if (introducing) {
        introClock += dt;
        drawIntro(s, view, ink, accent);
        raf = requestAnimationFrame(tick);
        return;
      }

      const sweeping = !pointer.inside && s.sweep && !reducedMotion;
      const targetPresence = pointer.inside || sweeping ? 1 : 0;
      presence = approach(presence, targetPresence, dt, pointer.inside ? 0.09 : 0.25);

      let targetX = pointer.x;
      let targetY = pointer.y;
      if (sweeping) {
        const span = Math.max(40, view.endX - view.startX);
        const pause = 2;
        const sweepDuration = 1 / ((s.speed || 1) * 0.35);
        const period = pause + sweepDuration;
        const t = clock % period;
        const wave = t < pause ? 0 : 0.5 - 0.5 * Math.cos(((t - pause) / sweepDuration) * Math.PI * 2);
        targetX = view.startX + wave * span;
        targetY = view.centerY;
      }

      lens.x = approach(lens.x, targetX, dt, pointer.inside ? 0.06 : 0.14);
      lens.y = approach(lens.y, targetY, dt, pointer.inside ? 0.06 : 0.14);

      const springK = SPRING;
      const damping = 2 * Math.sqrt(springK) * (1 - clamp01(s.bounce) * 0.72);
      let anyMotion = false;

      for (let i = kicks.length - 1; i >= 0; i -= 1) {
        kicks[i].age += dt;
        if (kicks[i].age > 1.2) kicks.splice(i, 1);
      }

      for (const g of glyphs) {
        if (g.blank) continue;
        if (dragging === g.index) {
          g.ox = pointer.x - grab.x;
          g.oy = pointer.y - grab.y;
          g.vx = 0;
          g.vy = 0;
          anyMotion = true;
        } else {
          const ax = -springK * g.ox - damping * g.vx;
          const ay = -springK * g.oy - damping * g.vy;
          g.vx += ax * dt;
          g.vy += ay * dt;
          g.ox += g.vx * dt;
          g.oy += g.vy * dt;
          if (Math.abs(g.ox) < 0.05 && Math.abs(g.oy) < 0.05 && Math.abs(g.vx) < 0.1 && Math.abs(g.vy) < 0.1) {
            g.ox = 0;
            g.oy = 0;
            g.vx = 0;
            g.vy = 0;
          } else {
            anyMotion = true;
          }
        }
      }

      let active = null;
      let bestDist = Infinity;
      if (presence > 0.02) {
        for (const g of glyphs) {
          if (g.blank) continue;
          const d = Math.hypot(g.cx + g.ox - lens.x, g.cy + g.oy - lens.y);
          if (d < bestDist) {
            bestDist = d;
            active = g;
          }
        }
        if (pointer.inside && active) {
          const maxPick = Math.max(s.reach, (active.box.x2 - active.box.x1) * 1.4);
          if (bestDist > maxPick) active = null;
        }
      }

      if (dragging >= 0) {
        active = glyphs[dragging] || active;
      }

      guideAlpha = approach(guideAlpha, active && s.guides ? 1 : 0, dt, 0.12);
      drawGuides(view, s, accent, guideAlpha);

      if (s.reveal === 'area') {
        drawAreaReveal(s, ink, lens.x, lens.y, s.reach);
        if (active && presence > 0.1) {
          drawSprinkle(active, s, accent, presence * 0.8);
        }
      } else {
        for (const g of glyphs) {
          if (g.blank || !g.solid || !g.wire) continue;
          const displaced = Math.hypot(g.ox, g.oy);
          const isTarget = s.reveal === 'letter' && active && active.index === g.index && presence > 0.05;
          const targetReveal = isTarget || displaced > 2 ? 1 : 0;
          g.reveal = approach(g.reveal, targetReveal, dt, targetReveal > g.reveal ? 0.06 : 0.14);

          if (displaced > 1.5) {
            ctx.save();
            ctx.globalAlpha = clamp01(displaced / 24) * 0.35;
            ctx.drawImage(g.wire.image, g.wire.left, g.wire.top, g.wire.image.width / dpr, g.wire.image.height / dpr);
            ctx.restore();
          }

          if (g.reveal < 0.99) {
            ctx.save();
            ctx.globalAlpha = 1 - g.reveal;
            ctx.drawImage(
              g.solid.image,
              g.solid.left + g.ox,
              g.solid.top + g.oy,
              g.solid.image.width / dpr,
              g.solid.image.height / dpr
            );
            ctx.restore();
          }

          if (g.reveal > 0.01) {
            ctx.save();
            ctx.globalAlpha = g.reveal;
            ctx.drawImage(
              g.wire.image,
              g.wire.left + g.ox,
              g.wire.top + g.oy,
              g.wire.image.width / dpr,
              g.wire.image.height / dpr
            );
            ctx.restore();
            drawSprinkle(g, s, accent, g.reveal);
          }
        }
      }

      if (active && (pointer.inside || sweeping || dragging >= 0)) {
        const tx1 = active.box.x1 + active.ox;
        const ty1 = active.box.y1 + active.oy;
        const tx2 = active.box.x2 + active.ox;
        const ty2 = active.box.y2 + active.oy;
        if (frame.alpha < 0.02) {
          frame.x1 = tx1;
          frame.y1 = ty1;
          frame.x2 = tx2;
          frame.y2 = ty2;
        } else {
          frame.x1 = approach(frame.x1, tx1, dt, 0.055);
          frame.y1 = approach(frame.y1, ty1, dt, 0.055);
          frame.x2 = approach(frame.x2, tx2, dt, 0.055);
          frame.y2 = approach(frame.y2, ty2, dt, 0.055);
        }
        frame.alpha = approach(frame.alpha, 1, dt, 0.08);
        frame.index = active.index;
      } else {
        frame.alpha = approach(frame.alpha, 0, dt, 0.14);
      }

      drawSelection(s, view, accent, active, active ? 1 : 0);

      const nextCursor = dragging >= 0 ? 'grabbing' : active && s.draggable ? 'grab' : '';
      if (nextCursor !== cursor) {
        cursor = nextCursor;
        container.style.cursor = cursor;
      }

      const keepAlive =
        pointer.inside ||
        sweeping ||
        anyMotion ||
        frame.alpha > 0.01 ||
        presence > 0.01 ||
        pulse > 0.01 ||
        !fontsReady;

      if (keepAlive) {
        raf = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!alive || !visible || raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    wakeRef.current = wake;

    const toLocal = e => {
      const rect = container.getBoundingClientRect();
      return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };

    const hitTest = (x, y) => {
      for (const g of glyphs) {
        if (g.blank) continue;
        if (x >= g.box.x1 + g.ox - 4 && x <= g.box.x2 + g.ox + 4 && y >= g.box.y1 + g.oy - 4 && y <= g.box.y2 + g.oy + 4) {
          return g;
        }
      }
      return null;
    };

    const triggerKick = index => {
      const s = settingsRef.current;
      if (!s?.clickKick || index < 0) return;
      for (const g of glyphs) {
        if (g.blank) continue;
        const dist = Math.abs(g.index - index);
        const factor = Math.pow(KICK_DECAY, dist);
        if (factor < 0.06) continue;
        g.vy -= 420 * factor;
        g.vx += (g.index - index) * 38 * factor;
      }
      kicks.push({ index, age: 0 });
      wake();
    };

    const onPointerEnter = e => {
      const p = toLocal(e);
      pointer.x = p.x;
      pointer.y = p.y;
      pointer.inside = true;
      wake();
    };

    const onPointerMove = e => {
      const p = toLocal(e);
      pointer.x = p.x;
      pointer.y = p.y;
      pointer.inside = true;
      wake();
    };

    const onPointerLeave = () => {
      pointer.inside = false;
      if (dragging < 0) wake();
    };

    const onPointerDown = e => {
      const s = settingsRef.current;
      if (!s) return;
      const p = toLocal(e);
      pointer.x = p.x;
      pointer.y = p.y;
      pointer.inside = true;
      const hit = hitTest(p.x, p.y);
      press.x = p.x;
      press.y = p.y;
      press.time = performance.now();
      press.index = hit ? hit.index : -1;
      if (hit && s.draggable) {
        dragging = hit.index;
        grab.x = p.x - hit.ox;
        grab.y = p.y - hit.oy;
        container.setPointerCapture?.(e.pointerId);
      }
      wake();
    };

    const onPointerUp = e => {
      const p = toLocal(e);
      const moved = Math.hypot(p.x - press.x, p.y - press.y);
      if (dragging >= 0) {
        container.releasePointerCapture?.(e.pointerId);
        dragging = -1;
      }
      if (moved < 6 && press.index >= 0) {
        triggerKick(press.index);
      }
      press.index = -1;
      wake();
    };

    const resizeObserver = new ResizeObserver(() => {
      sizeDirty = true;
      wake();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      entries => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible) wake();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(container);

    container.addEventListener('pointerenter', onPointerEnter);
    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerleave', onPointerLeave);
    container.addEventListener('pointerdown', onPointerDown);
    container.addEventListener('pointerup', onPointerUp);
    container.addEventListener('pointercancel', onPointerUp);

    return () => {
      alive = false;
      if (raf) cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener('pointerenter', onPointerEnter);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      container.removeEventListener('pointerdown', onPointerDown);
      container.removeEventListener('pointerup', onPointerUp);
      container.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  return (
    <div ref={containerRef} className={`tech-text ${className}`.trim()} style={style}>
      <canvas ref={canvasRef} className="tech-text__canvas" aria-label={text} />
    </div>
  );
};

export default TechText;
