import { useEffect, useRef } from "react";
import { useMathEngine } from "../../hooks/useMathEngine";

export function GraphCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { ready, compute } = useMathEngine();

  const X_MIN = -10;
  const X_MAX = 10;

  useEffect(() => {
    if (!ready || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const points = compute('x^2', X_MIN, X_MAX, 500);

    if (!points || !Array.isArray(points) || points.length === 0) return;

    let yMin = Infinity, yMax = -Infinity;
    for (const p of points) {
      if (p.y < yMin) yMin = p.y;
      if (p.y > yMax) yMax = p.y;
    }

    const yRange = yMax - yMin || 1;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.beginPath();
    ctx.strokeStyle = 'blue';
    ctx.lineWidth = 2;

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const screenX = (p.x - X_MIN) / (X_MAX - X_MIN) * canvas.width;
      const screenY = canvas.height - (p.y - yMin) / yRange * canvas.height;

      if (i === 0) ctx.moveTo(screenX, screenY);
      else ctx.lineTo(screenX, screenY);
    }
    ctx.stroke();

  }, [ready, compute]);

  return <canvas ref={canvasRef} width={800} height={600} />;
}