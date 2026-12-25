import { useEffect, useRef } from 'react';

/** Hero backdrop: a small network of agents passing messages. Dots near the pointer light up. */
export default function Network() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, frame = 0, last = 0, visible = true;
    const mouse = { x: -999, y: -999 };
    type Node = { x: number; y: number; vx: number; vy: number };
    let nodes: Node[] = [];
    let messages: { a: number; b: number; t: number }[] = [];

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const scale = Math.min(devicePixelRatio, 2);
      w = box.width; h = box.height;
      canvas.width = w * scale; canvas.height = h * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      const count = Math.min(46, Math.round((w * h) / 17000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 9, vy: (Math.random() - 0.5) * 9,
      }));
      messages = [];
      if (still) draw(0);
    };

    const draw = (dt: number) => {
      const color = getComputedStyle(canvas).color;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = ctx.fillStyle = color;
      const links: [number, number][] = [];
      nodes.forEach((n, i) => {
        n.x += n.vx * dt; n.y += n.vy * dt;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
        n.x = Math.max(0, Math.min(w, n.x)); n.y = Math.max(0, Math.min(h, n.y));
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(n.x - nodes[j].x, n.y - nodes[j].y);
          if (d > 170) continue;
          links.push([i, j]);
          ctx.globalAlpha = 0.38 * (1 - d / 170);
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke();
        }
        const near = Math.max(0, 1 - Math.hypot(n.x - mouse.x, n.y - mouse.y) / 190);
        ctx.globalAlpha = 0.35 + near * 0.65;
        ctx.beginPath(); ctx.arc(n.x, n.y, 2 + near * 3, 0, 7); ctx.fill();
      });
      if (links.length && messages.length < 6 && Math.random() < 0.04) {
        const [a, b] = links[Math.floor(Math.random() * links.length)];
        messages.push({ a, b, t: 0 });
      }
      ctx.globalAlpha = 0.95;
      messages = messages.filter((m) => (m.t += dt * 0.7) < 1);
      messages.forEach(({ a, b, t }) => {
        ctx.beginPath();
        ctx.arc(nodes[a].x + (nodes[b].x - nodes[a].x) * t, nodes[a].y + (nodes[b].y - nodes[a].y) * t, 2.6, 0, 7);
        ctx.fill();
      });
    };

    const loop = (now: number) => {
      if (!visible) return;
      draw(Math.min((now - last) / 1000, 0.05)); last = now;
      frame = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      mouse.x = e.clientX - box.left; mouse.y = e.clientY - box.top;
    };
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting; cancelAnimationFrame(frame);
      if (visible && !still) { last = performance.now(); frame = requestAnimationFrame(loop); }
    });
    const size = new ResizeObserver(resize);
    size.observe(canvas); watch.observe(canvas);
    addEventListener('pointermove', move);
    return () => { cancelAnimationFrame(frame); watch.disconnect(); size.disconnect(); removeEventListener('pointermove', move); };
  }, []);
  return <canvas ref={ref} className="network" aria-hidden="true" />;
}
