import { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource-variable/inter/index.css";
import "./style.css";
import { book, stores } from "./book";
import Lab from "./Lab";

const Arrow = ({ angle = 0 }) => (
  <svg
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    style={{ transform: "rotate(" + angle + "deg)" }}
  >
    <path
      d="M3 12H21M13 4l8 8-8 8"
      stroke="currentColor"
      strokeWidth="1.8"
      fill="none"
    />
  </svg>
);
const brand = (
  <a className="brand" href="#inicio">
    <img src={import.meta.env.BASE_URL + "marca.svg"} alt="" />
    Aprende ML
  </a>
);
function Header() {
  const [open, set] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          toggle.current?.focus();
        }
      }}
    >
      {brand}
      <button
        ref={toggle}
        className="menu"
        aria-expanded={open}
        aria-controls="nav"
        onClick={() => set(!open)}
      >
        {open ? "Cerrar ×" : "Menú ☰"}
      </button>
      <nav id="nav" className={open ? "open" : ""} onClick={() => set(false)}>
        <a href="#laboratorio">Laboratorio</a>
        <a href="#contenido">Contenido</a>
        <a href="#aprendizaje">Aprendizajes</a>
      </nav>
      <a className="outline" href="#comprar" onClick={() => set(false)}>
        Comprar <Arrow angle={-45} />
      </a>
    </header>
  );
}

// A ruled, twisting dot surface echoes the data in the lab.
const wave = (
  <svg className="wave" aria-hidden="true" viewBox="0 0 740 620">
    {Array.from({ length: 36 }, (_, i) => {
      const t = i / 35;
      return (
        <path
          key={i}
          d={`M-40 ${380 + t * 120} C125 ${420 - t * 420} 230 ${20 + t * 760} 415 ${335 + t * 100} S655 ${75 + t * 340} 820 ${162 + t * 130}`}
          fill="none"
          stroke={i % 9 === 0 ? "#ef5926" : "#262521"}
          strokeWidth={i % 9 === 0 ? 2.6 : 1.9}
          strokeDasharray=".1 7"
          strokeLinecap="round"
        />
      );
    })}
    {[
      [84, 109],
      [644, 514],
      [65, 515],
      [672, 108],
    ].map(([x, y]) => (
      <path
        key={x}
        transform={`translate(${x},${y})`}
        d="M-6 0H6M0 -6V6"
        stroke="#555"
      />
    ))}
    {[
      [120, 295],
      [595, 299],
      [684, 214],
      [65, 425],
      [624, 415],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="6" fill="#f05a28" />
    ))}
  </svg>
);
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <section className="hero" aria-labelledby="title">
      <div className="intro">
        <div className="tag">
          01 / El libro <i /> {book.author}
        </div>
        <h1 id="title">
          Aprende cómo
          <br />
          aprenden las
          <br />
          máquinas<span>.</span>
        </h1>
      </div>
      <figure
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || !ref.current) return;
          const r = e.currentTarget.getBoundingClientRect();
          ref.current.style.transform = `perspective(1000px) rotateY(${((e.clientX - r.left) / r.width - 0.5) * 12}deg) rotateX(${(0.5 - (e.clientY - r.top) / r.height) * 9}deg)`;
        }}
        onPointerLeave={() => ref.current?.removeAttribute("style")}
      >
        {wave}
        <div ref={ref} className="tilt">
          <div className="book">
            <i aria-hidden="true" />
            <img
              src={book.cover}
              alt={book.title + " de " + book.author}
              fetchPriority="high"
            />
          </div>
        </div>
      </figure>
      <div className="summary">
        <p>
          Tu primer paso en el aprendizaje automático. Descubre cómo funcionan
          los algoritmos y crea tus propios modelos con Python.
        </p>
        <div className="actions">
          <a className="button" href="#comprar">
            Comprar el libro <Arrow angle={-45} />
          </a>
          <a className="link" href="#laboratorio">
            Probar el experimento <Arrow angle={90} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Contents() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, set] = useState(-1);
  return (
    <section id="contenido" className="section contents">
      <div>
        <div className="tag">03 / Guía de lectura</div>
        <h2>
          Dentro del libro<span>.</span>
        </h2>
        <p>
          Seis temas para explorar <em>{book.title}</em> a tu ritmo.
        </p>
        <button className="button" onClick={() => dialog.current?.showModal()}>
          Leer una muestra <Arrow />
        </button>
      </div>
      <div>
        {book.topics.map(([title, desc], i) => (
          <div className="row" key={title}>
            <h3>
              <button
                aria-expanded={i === active}
                aria-controls={"tema" + i}
                onClick={() => set(active === i ? -1 : i)}
              >
                <small>0{i + 1}</small>
                {title}
                <b aria-hidden="true">+</b>
              </button>
            </h3>
            <div id={"tema" + i} aria-hidden={i !== active} className="panel">
              <div>
                <p>{desc}</p>
              </div>
            </div>
          </div>
        ))}
        <a className="link" href={book.index}>
          Índice completo en Leanpub <Arrow angle={-45} />
        </a>
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="sample"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <article>
          <button
            className="close"
            aria-label="Cerrar"
            onClick={() => dialog.current?.close()}
          >
            ×
          </button>
          <div className="tag">Muestra gratuita</div>
          <h2 id="sample">{book.title}</h2>
          <p>{book.author}</p>
          {book.samples.map((s) => (
            <a
              className="button"
              key={s.format}
              target="_blank"
              rel="noopener"
              href={s.href}
            >
              Descargar muestra {s.format}
              <Arrow angle={90} />
            </a>
          ))}
          <a className="link" href={book.url}>
            Ver en Leanpub <Arrow angle={-45} />
          </a>
        </article>
      </dialog>
    </section>
  );
}

function Diagram({ index }: { index: number }) {
  const nodes = [
    [12, 12],
    [12, 58],
    [58, 8],
    [58, 35],
    [58, 62],
    [105, 35],
  ];
  return (
    <svg
      className="diagram"
      aria-hidden="true"
      viewBox="0 0 120 70"
      stroke="currentColor"
      fill="none"
    >
      {index === 0 ? (
        <>
          <circle cx="58" cy="35" r="31" />
          <circle cx="58" cy="35" r="20" />
          <path d="M58 35L82 16M10 35H106M58 0V70" />
          <circle cx="82" cy="16" r="5" fill="#f05a28" />
        </>
      ) : index === 1 ? (
        <>
          {[0, 1, 5].flatMap((i) =>
            [2, 3, 4].map((j) => (
              <line
                key={i + "-" + j}
                x1={nodes[i][0]}
                y1={nodes[i][1]}
                x2={nodes[j][0]}
                y2={nodes[j][1]}
              />
            )),
          )}
          {nodes.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="5"
              fill={i === 5 ? "#f05a28" : "#f4f1ea"}
            />
          ))}
        </>
      ) : (
        <>
          <path d="M5 60L110 10" stroke="#f05a28" strokeWidth="2" />
          {[49, 53, 35, 42, 24, 37, 23, 10, 18].map((y, i) => (
            <circle key={i} cx={10 + i * 12} cy={y} r="3" fill="currentColor" />
          ))}
        </>
      )}
    </svg>
  );
}
function Purchase() {
  const [country, setCountry] = useState("");
  const [paper, setPaper] = useState(false);
  const store = stores[country];
  return (
    <section className="section buy" id="comprar">
      <img src={book.cover} width="640" height="828" alt={book.title} />
      <div>
        <div className="tag">05 / Adquiere el libro</div>
        <h2>
          {book.title}
          <span>.</span>
        </h2>
        <p>{book.author}</p>
        {Object.keys(stores).length > 0 && (
          <label>
            País para la edición impresa
            <select
              value={country}
              onChange={(e) => {
                setCountry(e.target.value);
                setPaper(false);
              }}
            >
              <option value="">Selecciona tu país</option>
              {Object.keys(stores).map((c) => (
                <option key={c}>{c}</option>
              ))}
              <option value="otro">Otro país</option>
            </select>
          </label>
        )}
        {store && (
          <div className="formats">
            {["Digital", "Papel"].map((label, i) => (
              <button
                key={label}
                aria-pressed={paper === !!i}
                onClick={() => setPaper(!!i)}
              >
                {label}
              </button>
            ))}
          </div>
        )}
        <div aria-live="polite">
          {country === "otro" && (
            <p>
              Para tu país solo tenemos un enlace verificado para la edición
              digital.
            </p>
          )}
          <strong>
            {paper
              ? "Precio y disponibilidad en Amazon"
              : book.price + " · PDF y EPUB"}
          </strong>
          <a className="button" href={paper ? store : book.url}>
            {paper ? "Ver en Amazon" : "Obtener en Leanpub"}
            <Arrow angle={-45} />
          </a>
        </div>
      </div>
    </section>
  );
}
function App() {
  return (
    <div id="inicio">
      <Header />
      <main>
        <Hero />
        <Lab />
        <Contents />
        <section id="aprendizaje" className="section learning">
          <div className="tag">04 / Aprendizajes</div>
          <h2>
            ¿Qué aprenderás<span>?</span>
          </h2>
          {book.skills.map(([title, description], i) => (
            <div className="skill" key={title}>
              <Diagram index={i} />
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </section>
        <Purchase />
      </main>
      <footer>
        {brand}
        <small>Guía independiente del libro de {book.author}</small>
        <a href="#inicio">
          Volver arriba <Arrow angle={-90} />
        </a>
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

