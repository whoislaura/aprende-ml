import { useState, useEffect, useMemo } from "react";
import { generate, train } from "./kmeans";

const colors = ["#ff703f", "#f4f1ea", "#afbaff"];
export default function Lab() {
  const [points, setPoints] = useState(generate);
  const frames = useMemo(() => train(points), [points]);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [reduced, setReduced] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const duration = frames.length * 650;
  const done = elapsed >= duration;
  useEffect(() => {
    if (!running) return;
    let last = performance.now(),
      id: number;
    const tick = (now: number) => {
      const delta = Math.max(0, Math.min(now - last, 80));
      last = now;
      setElapsed((t) => Math.min(duration, t + delta));
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [running, duration]);
  useEffect(() => {
    if (done) setRunning(false);
  }, [done]);
  const t = elapsed / 650;
  const index = Math.min(Math.floor(t), frames.length - 1);
  const frame = frames[index];
  const progress = reduced ? 1 : Math.min(1, (t - index) * 1.5);
  const started = elapsed > 0 || running;
  const iteration = started ? Math.floor(index / 2) + 1 : 0;
  function reset(fresh = false) {
    setRunning(false);
    setElapsed(0);
    if (fresh) setPoints(generate());
  }
  const action = done
    ? "Repetir"
    : running
      ? "Pausar"
      : started
        ? "Reanudar"
        : "Entrenar modelo";
  const status = done
    ? "Tres grupos, sin etiquetas"
    : !started
      ? "Todo comienza con los datos"
      : !running
        ? "Entrenamiento en pausa"
        : index % 2
          ? "Se ajustan los centros"
          : "Cada punto elige su grupo";
  return (
    <section
      className="lab section"
      id="laboratorio"
      aria-labelledby="lab-title"
    >
      <div className="measure">
        <div className="tag">02 / Laboratorio interactivo</div>
        <h2 id="lab-title">
          Experimenta con el aprendizaje<span>.</span>
        </h2>
        <p>
          Los algoritmos no hacen magia. Encuentran patrones. Aprende a
          construirlos.
        </p>
        <div className="tools">
          <button
            className="button orange"
            onClick={() => {
              if (done) setElapsed(0);
              setRunning(!running || done);
            }}
          >
            <span aria-hidden="true">{running && !done ? "Ⅱ" : "▶"}</span>
            {action}
          </button>
          <button onClick={() => reset()}>Reiniciar</button>
          <button onClick={() => reset(true)}>Generar nuevos datos</button>
        </div>
      </div>
      <div className="plot">
        <div className="readout">
          <span>K-MEANS / K = 3</span>
          <span>ITERACIÓN {String(iteration).padStart(2, "0")}</span>
        </div>
        <svg
          viewBox="0 0 640 380"
          role="img"
          aria-label={
            started
              ? "Puntos agrupados por cercanía a tres centros marcados con cruces"
              : "Nube de puntos sin clasificar"
          }
        >
          {points.map(([x, y], i) => {
            const k = started ? frame.labels[i] : -1;
            return (
              <path
                key={i}
                transform={`translate(${x} ${y})`}
                fill={colors[k] || "#d8d5cd"}
                d={
                  k === 1
                    ? "M0 -6L6 5H-6Z"
                    : k === 2
                      ? "M-5 -5h10v10h-10Z"
                      : "M-5 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0"
                }
              />
            );
          })}
          {started &&
            frame.centers.map(([x, y], k) => {
              const [a, b] = frames[Math.max(0, index - 1)].centers[k];
              return (
                <g
                  key={k}
                  transform={`translate(${a + (x - a) * progress} ${b + (y - b) * progress})`}
                  stroke={colors[k]}
                  strokeWidth="3"
                >
                  <circle r="14" fill="#161616" />
                  <path d="M-8 0H8M0 -8V8" />
                </g>
              );
            })}
        </svg>
        <div className="status">
          <strong>{status}</strong>
          <div role="status">
            {done
              ? "Sin recibir ejemplos etiquetados, el modelo encontró tres grupos por cercanía. Así funciona el aprendizaje no supervisado."
              : started
                ? "Las cruces marcan el promedio de cada grupo. El proceso termina cuando los puntos dejan de cambiar de grupo."
                : "Pulsa «Entrenar modelo» para descubrir qué puntos se parecen entre sí."}
          </div>
        </div>
      </div>
    </section>
  );
}
