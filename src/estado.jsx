import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { animate } from 'framer-motion';
import { CONFIG } from './config.js';
import { reduceMovimiento } from './util.js';

const Ctx = createContext(null);
export const useMM = () => useContext(Ctx);

const VISTAS = ['sobre', 'inicio', 'detalles', 'rsvp', 'historia', 'revelar'];
const desdeHash = () => {
  const v = (location.hash || '').replace(/^#\/?/, '');
  return VISTAS.includes(v) ? v : 'sobre';
};

/* ---------- Música: un solo reproductor para toda la invitación ----------
   Con un archivo de audio propio (config: cancionArchivo) suena sin anuncios y
   arranca siempre al tocar el sello. Si no hay archivo, se usa YouTube. */
function useAudioPropio(src) {
  const audio = useRef(null);
  const [sonando, setSonando] = useState(false);
  const quiere = useRef(false);
  const fade = useRef(0);
  useEffect(() => {
    const a = new Audio(src);
    a.loop = true;
    a.preload = 'auto';
    a.setAttribute('playsinline', '');
    audio.current = a;
    const vis = () => { if (!document.hidden && quiere.current && a.paused) a.play().catch(() => {}); };
    document.addEventListener('visibilitychange', vis);
    return () => { document.removeEventListener('visibilitychange', vis); a.pause(); };
  }, [src]);
  const poner = useCallback((on) => {
    const a = audio.current;
    quiere.current = on;
    setSonando(on);
    if (!a) return;
    cancelAnimationFrame(fade.current);
    if (on) {
      a.volume = 0;
      // play() se llama dentro del toque: así iPhone y Android lo permiten
      const p = a.play();
      if (p && p.catch) p.catch(() => { quiere.current = false; setSonando(false); });
      const t0 = performance.now();
      const subir = (t) => { a.volume = Math.max(0, Math.min(1, (t - t0) / 1600)); if (a.volume < 1) fade.current = requestAnimationFrame(subir); };
      fade.current = requestAnimationFrame(subir);
    } else {
      a.pause();
    }
  }, []);
  return { sonando, poner, alternar: () => poner(!quiere.current), iframe: null };
}

function useYouTube(id) {
  const marco = useRef(null);
  const [sonando, setSonando] = useState(false);
  const quiere = useRef(false);
  const enviar = useCallback((func) => {
    const w = marco.current && marco.current.contentWindow;
    if (w) w.postMessage(JSON.stringify({ event: 'command', func, args: [] }), '*');
  }, []);
  const poner = useCallback((on) => {
    quiere.current = on;
    setSonando(on);
    const f = on ? 'playVideo' : 'pauseVideo';
    enviar(f);
    [500, 1400, 2800].forEach((t) => setTimeout(() => { if (quiere.current === on) enviar(f); }, t));
  }, [enviar]);
  useEffect(() => {
    const vis = () => { if (!document.hidden && quiere.current) enviar('playVideo'); };
    document.addEventListener('visibilitychange', vis);
    return () => document.removeEventListener('visibilitychange', vis);
  }, [enviar]);
  const iframe = id ? (
    <iframe
      ref={marco}
      title="Nuestra canción"
      aria-hidden="true"
      tabIndex={-1}
      allow="autoplay; encrypted-media"
      src={`https://www.youtube-nocookie.com/embed/${id}?enablejsapi=1&playsinline=1&loop=1&playlist=${id}&controls=0&rel=0`}
      style={{ position: 'fixed', left: 0, bottom: 0, width: 200, height: 200, border: 0, opacity: 0, pointerEvents: 'none', zIndex: -1 }}
    />
  ) : null;
  return { sonando, poner, alternar: () => poner(!quiere.current), iframe };
}

const ARCHIVO = (CONFIG.cancionArchivo || '').trim();
const useMusica = ARCHIVO ? () => useAudioPropio(ARCHIVO) : () => useYouTube(CONFIG.cancion);

/* ---------- Estado general ---------- */
export function MMProvider({ lienzo, para, children }) {
  const [vista, setVista] = useState(() => (lienzo ? 'sobre' : desdeHash()));
  const musica = useMusica();
  const vuelo = useRef(null);          // pieza que "vuela" hacia la siguiente sección
  const scrollInicio = useRef(0);
  const vistoInicio = useRef(false);

  const ir = useCallback((v) => {
    if (vista === 'inicio') scrollInicio.current = window.scrollY;
    setVista(v);
    if (!lienzo) {
      const h = v === 'sobre' ? '' : `#/${v}`;
      if (location.hash !== h) history.pushState(null, '', h || location.pathname + location.search);
    }
  }, [vista, lienzo]);

  useEffect(() => {
    if (lienzo) return;
    const pop = () => setVista(desdeHash());
    window.addEventListener('popstate', pop);
    return () => window.removeEventListener('popstate', pop);
  }, [lienzo]);

  /* toca una pieza: guarda su posición para que la sección nazca desde ahí */
  const volar = useCallback((clave, el, destino) => {
    if (el) {
      const r = el.getBoundingClientRect();
      vuelo.current = { clave, x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height };
    }
    ir(destino);
  }, [ir]);

  const valor = useMemo(() => ({ vista, ir, volar, vuelo, musica, para, lienzo, scrollInicio, vistoInicio }),
    [vista, ir, volar, musica, para, lienzo]);
  return <Ctx.Provider value={valor}>{children}{musica.iframe}</Ctx.Provider>;
}

/* La cabecera de una sección nace desde la pieza que se tocó en la mesa */
export function useVuelo(clave) {
  const ref = useRef(null);
  const { vuelo } = useMM();
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    const v = vuelo.current;
    const el = ref.current;
    if (!el || !v || v.clave !== clave) return;
    vuelo.current = null;
    if (reduceMovimiento()) return;
    const r = el.getBoundingClientRect();
    const dx = v.x - (r.left + r.width / 2);
    const dy = v.y - (r.top + r.height / 2);
    const s = Math.max(0.15, v.w / r.width);
    el.style.transformOrigin = '50% 50%';
    animate(el, { x: [dx, 0], y: [dy, 0], scale: [s, 1], rotate: [5, 0] }, { type: 'spring', stiffness: 70, damping: 16, mass: 1 });
  }, [clave, vuelo]);
  return ref;
}
