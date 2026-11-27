import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMM, useVuelo } from '../estado.jsx';
import { A } from '../assets.js';
import { CONFIG } from '../config.js';
import { fechaCorta, SUAVE } from '../util.js';
import { Pagina, Nav, Boton } from './comunes.jsx';

export default function Revelar() {
  const { ir } = useMM();
  const caja = useVuelo('rev');
  const [abierta, setAbierta] = useState(false);
  return (
    <Pagina className="flex flex-col">
      <Nav derecha={['rsvp', 'R.S.V.P.']} />
      <section className="flex flex-1 flex-col items-center justify-center px-4 pb-24 pt-4 text-center">
        <motion.p className="sc text-[clamp(14px,1.4vw,17px)] text-vino" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>Únete a nosotros en la boda de</motion.p>
        <motion.h1 className="script mt-2.5 text-[clamp(56px,7vw,92px)]" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.8, ease: SUAVE }}>{CONFIG.novia} &amp; {CONFIG.novio}</motion.h1>

        <div ref={caja} className="relative mt-11 aspect-[460/300] w-[min(88vw,460px)] [container-type:inline-size]" style={{ perspective: 1400 }}>
          {/* base y fondo de la caja */}
          <div className="absolute inset-0 rounded-[14px] papel-vino fibras" style={{ boxShadow: '0 26px 44px rgba(30,10,10,.35), inset 0 0 0 1px rgba(201,163,94,.6)' }} />
          <div className="absolute inset-[6%] flex items-center justify-center gap-[6%] rounded-[8px] papel-olivo p-[6%]" style={{ boxShadow: 'inset 0 10px 24px rgba(0,0,0,.45)' }}>
            <motion.div className="flex h-full w-[24%] flex-col gap-[4%] bg-[#FBFAF6] p-[3%] pb-[8%] shadow-[0_8px_14px_rgba(0,0,0,.35)]"
              animate={abierta ? { rotate: -4, y: 0, opacity: 1 } : { rotate: -10, y: 20, opacity: 0 }} transition={{ delay: abierta ? 1.1 : 0, type: 'spring', stiffness: 90, damping: 12 }}>
              {[0, 1, 2].map((i) => <div key={i} className="foto-muestra flex-1" />)}
            </motion.div>
            <motion.div className="text-left text-crema" animate={abierta ? { opacity: 1, x: 0 } : { opacity: 0, x: 16 }} transition={{ delay: abierta ? 1.3 : 0, duration: 0.7, ease: SUAVE }}>
              <p className="sc m-0 text-[3cqw] text-oro-claro">Guarda la fecha</p>
              <p className="script m-0 mt-1 text-[9.5cqw]">{fechaCorta}</p>
              <p className="sc m-0 mt-1.5 text-[2.7cqw] text-oro-claro">{CONFIG.lugarCorto}</p>
            </motion.div>
          </div>
          {/* tapa */}
          <motion.div className="absolute inset-0 flex origin-right items-center justify-between rounded-[14px] papel-vino fibras px-[9%]"
            style={{ boxShadow: '0 10px 24px rgba(30,10,10,.35), inset 0 0 0 1px rgba(201,163,94,.7)' }}
            animate={abierta ? { x: '68%', rotateY: -32, opacity: 0.0 } : { x: 0, rotateY: 0, opacity: 1 }}
            transition={{ delay: abierta ? 0.55 : 0, duration: 1.3, ease: [0.6, 0.05, 0.25, 1] }}>
            <span className="marco-foil absolute inset-2.5 rounded-[8px]" />
            <p className="script relative m-0 text-left text-[8cqw] leading-[1.05] text-crema">Presiona<br />para revelar</p>
            {/* el sello se levanta y se rompe en dos */}
            <button type="button" onClick={() => setAbierta(true)} aria-label="Revelar la sorpresa" disabled={abierta}
              className="relative size-[clamp(84px,24cqw,112px)] flex-none cursor-pointer">
              {[0, 1].map((m) => (
                <motion.img key={m} src={A.sello} alt="" className="absolute inset-0 size-full"
                  style={{ clipPath: m ? 'polygon(55% 0,100% 0,100% 100%,45% 100%,53% 62%,47% 38%)' : 'polygon(0 0,55% 0,47% 38%,53% 62%,45% 100%,0 100%)', filter: 'drop-shadow(0 8px 12px rgba(0,0,0,.45))' }}
                  animate={abierta ? { x: m ? 36 : -34, y: 30, rotate: m ? 22 : -26, opacity: 0 } : { x: 0, y: 0, rotate: 0, opacity: 1, scale: [1, 1.06, 1] }}
                  transition={abierta ? { duration: 0.7, ease: [0.3, 0.6, 0.3, 1] } : { scale: { repeat: Infinity, duration: 2.2, ease: 'easeInOut' } }} />
              ))}
            </button>
          </motion.div>
        </div>

        <AnimatePresence>
          {abierta && (
            <motion.div className="mt-11 flex flex-col items-center gap-3" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 1.6, duration: 0.8, ease: SUAVE }}>
              <Boton onClick={() => ir('inicio')} className="min-h-[54px] rounded-[18px] px-8 text-[16px] tracking-[.16em]">Ver la invitación</Boton>
              <button type="button" onClick={() => setAbierta(false)} className="sc min-h-11 cursor-pointer text-[13px] text-vino underline underline-offset-4">Cerrar la caja</button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </Pagina>
  );
}
