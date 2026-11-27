import { useEffect } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { MMProvider, useMM } from './estado.jsx';
import { Filtros, MiniDisco } from './components/comunes.jsx';
import Sobre from './components/Sobre.jsx';
import Inicio from './components/Inicio.jsx';
import Detalles from './components/Detalles.jsx';
import RSVP from './components/RSVP.jsx';
import Historia from './components/Historia.jsx';
import Revelar from './components/Revelar.jsx';

const VISTAS = { sobre: Sobre, inicio: Inicio, detalles: Detalles, rsvp: RSVP, historia: Historia, revelar: Revelar };

function Escenario() {
  const { vista } = useMM();
  const V = VISTAS[vista] || Sobre;
  return (
    <>
      <AnimatePresence mode="wait">
        <V key={vista} />
      </AnimatePresence>
      <MiniDisco />
    </>
  );
}

/* scroll suave con rueda/trackpad (en el celular se usa el scroll natural) */
function useScrollSuave(activo) {
  useEffect(() => {
    if (!activo || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const l = new Lenis({ autoRaf: true, lerp: 0.11 });
    return () => l.destroy();
  }, [activo]);
}

export default function App({ lienzo = false, para = '' }) {
  useScrollSuave(!lienzo);
  return (
    <MotionConfig reducedMotion="user">
      <MMProvider lienzo={lienzo} para={para}>
        <Filtros />
        <Escenario />
      </MMProvider>
    </MotionConfig>
  );
}
