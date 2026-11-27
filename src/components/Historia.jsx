import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { useMM, useVuelo } from '../estado.jsx';
import { A } from '../assets.js';
import { CONFIG } from '../config.js';
import { SUAVE } from '../util.js';
import { Pagina, Nav, Revela } from './comunes.jsx';

const MOMENTOS = ['Nos conocimos', 'Primera cita', 'Dijimos sí'];

function LineaDeTiempo() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const alto = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });
  return (
    <div ref={ref} className="relative mx-auto mt-16 w-full max-w-[640px] pl-[38px] text-left" aria-label="Nuestra historia en momentos">
      {/* la línea dorada se dibuja mientras bajas */}
      <motion.div className="foil absolute bottom-2.5 left-[13px] top-2.5 w-px origin-top" style={{ scaleY: alto }} />
      {MOMENTOS.map((m, i) => (
        <motion.div key={m} className="relative flex items-center gap-5 py-3.5 [&+&]:mt-[18px]"
          initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.8, ease: SUAVE }}>
          <motion.span className="absolute left-[-31px] top-1/2 size-3 -translate-y-1/2 rounded-full bg-oro"
            style={{ boxShadow: '0 0 0 4px #ECEBE6,0 0 0 5px rgba(201,163,94,.8)' }}
            initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3, type: 'spring', stiffness: 320, damping: 12 }} />
          <motion.div className="w-[clamp(104px,30vw,150px)] flex-none bg-[#FBFAF6] p-[7px] pb-6 papel luz"
            initial={{ rotate: i % 2 ? 10 : -10 }} whileInView={{ rotate: i % 2 ? 3.5 : -4 }} viewport={{ once: true }} transition={{ type: 'spring', stiffness: 90, damping: 12 }}>
            <div className="foto-muestra aspect-square"><span>Foto {i + 1}</span></div>
          </motion.div>
          <div>
            <p className="sc m-0 text-[13px] text-vino">{m}</p>
            <p className="script m-0 mt-1 text-[clamp(34px,8vw,44px)] leading-[1.05]">[Año]</p>
            <p className="m-0 mt-1 text-[18px] italic text-tinta-suave">[Lugar]</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function Historia() {
  const { ir } = useMM();
  const cab = useVuelo('hist');
  return (
    <Pagina>
      <Nav derecha={['rsvp', 'R.S.V.P.']} />
      <section className="px-5 pb-28 pt-2 text-center">
        {/* encabezado: el mismo arco que se tocó en la mesa */}
        <div ref={cab} className="relative mx-auto h-[min(108vw,470px)] w-[min(78vw,340px)] luz-alta">
          <div className="papel borde-mano absolute inset-0" style={{ borderRadius: '170px 170px 12px 12px' }} />
          <div className="marco-foil absolute inset-3" style={{ borderRadius: '158px 158px 7px 7px' }} />
          <motion.div className="relative flex h-full flex-col items-center justify-center pt-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }}>
            <motion.img src={A.sello} alt="" className="size-[70px]" style={{ filter: 'drop-shadow(0 6px 8px rgba(20,20,8,.35))' }}
              initial={{ scale: 1.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.9, type: 'spring', stiffness: 280, damping: 13 }} />
            <h1 className="script m-0 mt-3 text-[clamp(52px,15vw,70px)] leading-[.95] text-vino">Nuestra<br />historia</h1>
            <p className="sc mt-3 text-[14px] text-olivo">{CONFIG.novia} &amp; {CONFIG.novio}</p>
          </motion.div>
        </div>

        {/* collage de fotos */}
        <div className="relative mx-auto mt-14 h-[min(118vw,560px)] w-[min(92vw,620px)]">
          <motion.div className="absolute left-[6%] top-[4%] flex h-[92%] w-[30%] flex-col gap-[3%] bg-[#FBFAF6] papel p-[3%] pb-[9%] luz"
            initial={{ opacity: 0, y: 40, rotate: -12 }} whileInView={{ opacity: 1, y: 0, rotate: -5 }} viewport={{ once: true, amount: 0.3 }} transition={{ type: 'spring', stiffness: 80, damping: 14 }}>
            {[1, 2, 3, 4].map((n) => <div key={n} className="foto-muestra flex-1"><span>Foto {n}</span></div>)}
          </motion.div>
          <motion.div className="absolute left-[36%] top-[6%] w-[58%] bg-[#FBFAF6] papel p-[2.2%] pb-[9%] luz"
            initial={{ opacity: 0, y: 50, rotate: 12 }} whileInView={{ opacity: 1, y: 0, rotate: 4 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.15, type: 'spring', stiffness: 80, damping: 14 }}>
            <div className="foto-muestra aspect-[4/3.3]"><span>Foto principal</span></div>
          </motion.div>
          <motion.img src={A.sello} alt="" className="absolute left-[60%] top-[64%] w-[13%]" style={{ filter: 'drop-shadow(0 6px 8px rgba(20,20,8,.4))' }}
            initial={{ opacity: 0, scale: 1.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.5, type: 'spring', stiffness: 280, damping: 13 }} />
          <motion.img src={A.ramoBlanco} alt="" className="pointer-events-none absolute bottom-[-8%] right-0 w-[31%] origin-[50%_90%] md:right-[-22%] md:w-[27%]" style={{ filter: 'drop-shadow(0 12px 14px rgba(40,30,15,.25))' }}
            initial={{ opacity: 0, rotate: 20, y: 30 }} whileInView={{ opacity: 1, rotate: 6, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3, type: 'spring', stiffness: 60, damping: 11 }} />
        </div>

        {/* relato */}
        <div className="mx-auto mt-16 max-w-[720px] text-left text-[clamp(19px,1.7vw,22px)] leading-[1.75] text-tinta-suave">
          <Revela as="p" className="mb-6 first-letter:float-left first-letter:pr-2.5 first-letter:pt-2 first-letter:font-script first-letter:text-[3.4em] first-letter:leading-[.8] first-letter:text-vino">[Aquí va su historia. Por ejemplo: cómo se conocieron, dónde fue su primera cita y qué fue lo primero que les llamó la atención del otro.]</Revela>
          <Revela as="p" className="mb-6">[Un segundo párrafo con los momentos que los marcaron: viajes, retos, risas y cómo su amor fue creciendo con el tiempo.]</Revela>
          <Revela as="p" className="mb-6">[Un cierre con la propuesta de matrimonio y lo felices que están de compartir este nuevo comienzo con las personas que más quieren.]</Revela>
        </div>

        <LineaDeTiempo />

        <Revela className="mt-20 flex flex-col items-center gap-2.5">
          <p className="script text-[clamp(40px,5vw,60px)] text-vino">Y esto es solo el comienzo…</p>
          <button type="button" onClick={() => ir('inicio')} className="sc mt-6 min-h-11 cursor-pointer text-[14px] text-olivo underline underline-offset-4">← Volver a la invitación</button>
        </Revela>
      </section>
    </Pagina>
  );
}
