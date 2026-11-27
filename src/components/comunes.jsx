import { useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useAnimationFrame } from 'framer-motion';
import { useMM } from '../estado.jsx';
import { A } from '../assets.js';
import { SUAVE } from '../util.js';

/* filtro SVG para el borde de papel cortado a mano */
export function Filtros() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <filter id="mm-borde" x="-3%" y="-3%" width="106%" height="106%">
        <feTurbulence type="fractalNoise" baseFrequency=".04" numOctaves="3" seed="3" result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

/* cada sección entra con un fundido corto */
export function Pagina({ children, className = '' }) {
  return (
    <motion.main
      className={`relative min-h-dvh overflow-x-clip ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.45, ease: 'easeOut' } }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeIn' } }}
    >
      {children}
    </motion.main>
  );
}

/* aparece suave al entrar en pantalla */
export function Revela({ children, delay = 0, y = 28, className = '', as = 'div', ...rest }) {
  const C = motion[as];
  return (
    <C
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: SUAVE, delay }}
      {...rest}
    >
      {children}
    </C>
  );
}

export function Nav({ derecha }) {
  const { ir } = useMM();
  return (
    <motion.nav
      className="relative z-20 flex items-center justify-between px-[clamp(16px,4vw,48px)] py-4"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } }}
    >
      <button type="button" onClick={() => ir('inicio')} className="sc min-h-11 cursor-pointer text-[14px] text-vino">← Volver</button>
      {derecha && (
        <button type="button" onClick={() => ir(derecha[0])} className="sc min-h-11 cursor-pointer text-[14px] text-vino">{derecha[1]}</button>
      )}
    </motion.nav>
  );
}

export function Sello({ className = '', style }) {
  return <img src={A.sello} alt="" className={className} style={{ filter: 'drop-shadow(0 6px 8px rgba(20,20,8,.35))', ...style }} />;
}

export function Divisor({ className = '' }) {
  return (
    <div className={`mx-auto mt-5 flex w-[220px] items-center gap-3 ${className}`} aria-hidden="true">
      <motion.span className="foil h-px flex-1 origin-right" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: SUAVE }} />
      <motion.i className="block size-[9px] rotate-45 border border-oro" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.5, type: 'spring', stiffness: 260, damping: 14 }} />
      <motion.span className="foil h-px flex-1 origin-left" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: SUAVE }} />
    </div>
  );
}

export function Titulo({ children, sub, className = '' }) {
  return (
    <Revela className={`text-center ${className}`}>
      {sub && <p className="sc text-[14px] text-vino">{sub}</p>}
      <h2 className="script text-[clamp(46px,6vw,70px)] text-tinta">{children}</h2>
      <Divisor />
    </Revela>
  );
}

/* giro del disco: se detiene donde va y sigue desde ahí */
export function useGiro(sonando, segundosPorVuelta = 1.8) {
  const r = useMotionValue(0);
  const vel = useRef(0);
  useAnimationFrame((_, dt) => {
    const meta = sonando ? 360 / (segundosPorVuelta * 1000) : 0;
    vel.current += (meta - vel.current) * Math.min(1, dt / 260);   // arranca y frena suave
    if (vel.current > 0.0005) r.set((r.get() + vel.current * dt) % 360);
  });
  return r;
}

/* disquito flotante para pausar la música en cualquier sección */
export function MiniDisco() {
  const { musica, vista } = useMM();
  const visible = vista !== 'sobre';
  const giro = useGiro(musica.sonando);
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={musica.alternar}
          aria-label={musica.sonando ? 'Pausar la música' : 'Reproducir la música'}
          aria-pressed={musica.sonando}
          className="fixed right-3.5 z-50 size-14 cursor-pointer rounded-full"
          style={{ bottom: 'calc(14px + env(safe-area-inset-bottom))', filter: 'drop-shadow(0 6px 10px rgba(20,15,10,.4))' }}
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
        >
          <motion.img
            src={A.disco}
            alt=""
            className="size-full rounded-full"
            style={{ rotate: giro }}
          />
          {!musica.sonando && (
            <span className="absolute inset-0 flex items-center justify-center text-[20px] text-crema" style={{ textShadow: '0 1px 3px rgba(0,0,0,.6)' }}>♪</span>
          )}
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/* botón dorado/olivo de la casa */
export function Boton({ children, className = '', ...rest }) {
  const C = rest.href ? motion.a : motion.button;
  return (
    <C
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={`sc inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[14px] border border-oro bg-olivo px-5 text-[14px] tracking-[.12em] text-[#F0DFAF] no-underline shadow-[0_8px_18px_rgba(40,40,15,.25)] ${className}`}
      {...rest}
    >
      {children}
    </C>
  );
}
