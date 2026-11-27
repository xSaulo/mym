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

/* ---------- Música: un solo reproductor para toda la invitación ---------- */
function useMusica() {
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
    // el reproductor puede tardar en estar listo: se repite el pedido
    [500, 1400, 2800].forEach((t) => setTimeout(() => { if (quiere.current === on) enviar(f); }, t));
  }, [enviar]);
  useEffect(() => {
    const vis = () => { if (!document.hidden && quiere.current) enviar('playVideo'); };
    document.addEventListener('visibilitychange', vis);
    return () => document.removeEventListener('visibilitychange', vis);
  }, [enviar]);
  const id = CONFIG.cancion;
  const iframe = (
    <iframe
      ref={marco}
      title="Nuestra canción"
      aria-hidden="true"
      tabIndex={-1}
      allow="autoplay; encrypted-media"
      src={`https://www.youtube.com/embed/${id}?enablejsapi=1&playsinline=1&loop=1&playlist=${id}&controls=0&rel=0`}
      style={{ position: 'fixed', left: 0, bottom: 0, width: 200, height: 200, border: 0, opacity: 0, pointerEvents: 'none', zIndex: -1 }}
    />
  );
  return { sonando, poner, alternar: () => poner(!quiere.current), iframe };
}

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
