"use client";

import { useRef, useState } from "react";
import { ExternalLink, Maximize2, RotateCcw } from "lucide-react";
import "../study-atlas/study-atlas.css";
import "./live-anatomy.css";

// The five Nyxera Anatomy movement pages are served unchanged from public/live-anatomy/
// (only their site-root links were pointed at the local copies). See ATTRIBUTION.md there.
const VIEWER_URL = "/live-anatomy/index.html";

export default function LiveAnatomyView() {
  const stage = useRef<HTMLDivElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [notice, setNotice] = useState("");

  const fullscreen = async () => {
    try { await stage.current?.requestFullscreen(); }
    catch { setNotice("Tu navegador no permite la pantalla completa. Puedes usar «Abrir visor»."); }
  };

  return <section className="study-atlas-view live-anatomy-view" aria-labelledby="live-anatomy-title">
    <header className="study-atlas-heading">
      <div><h1 id="live-anatomy-title">Anatomía en vivo</h1><p>
        Cinco movimientos disecados y medidos fotograma a fotograma: curl de bíceps, flexión de brazos, elevación de talones, elevación lateral y puño.
      </p></div>
      <div className="study-atlas-actions">
        <button type="button" onClick={fullscreen}><Maximize2 size={16} /> Pantalla completa</button>
        <a href={VIEWER_URL} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} /> Abrir visor</a>
      </div>
    </header>
    {notice && <p role="status">{notice}</p>}
    <div className="study-atlas-stage live-anatomy-stage" ref={stage}>
      <iframe
        key={attempt}
        src={VIEWER_URL}
        title="Nyxera Anatomy: movimientos disecados en vivo (en inglés)"
        lang="en"
        allowFullScreen
        onLoad={() => setStatus("ready")}
        onError={() => setStatus("error")}
      />
      {status !== "ready" && <div className="study-atlas-status live-anatomy-status" role="status">
        <h2>{status === "loading" ? "Preparando los movimientos…" : "No se pudieron cargar los movimientos"}</h2>
        <p>{status === "loading" ? "Cargando las páginas y los videos." : "Comprueba la conexión e inténtalo de nuevo."}</p>
        {status === "error" && <button type="button" onClick={() => { setStatus("loading"); setAttempt(value => value + 1); }}><RotateCcw size={16} /> Reintentar</button>}
      </div>}
    </div>
    <p className="study-atlas-note">
      Contenido original de <a href="https://github.com/Nyxera0x/anatomy" target="_blank" rel="noopener noreferrer">Nyxera Anatomy</a> (@Nyxera0x), en inglés y sin modificar.
      Los especímenes se generaron con modelos de imagen y video y se midieron sobre la imagen: son material educativo, no disecciones reales.
    </p>
  </section>;
}
