import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useAnimate, AnimatePresence } from 'framer-motion';
import { useMM } from '../estado.jsx';
import { A } from '../assets.js';
import { CONFIG } from '../config.js';
import { FECHA, fechaTexto, u, SUAVE, reduceMovimiento } from '../util.js';
import { Pagina, useGiro } from './comunes.jsx';

/* ======================================================================
   1 · Sobre abierto (entra en ~3 s: sube, se abre, sale la invitación…)
   ====================================================================== */
function Hero({ yaVisto }) {
  const d = (t) => (yaVisto ? 0 : t);
  const ini = (v) => (yaVisto ? false : v);
  return (
    <section className="relative mx-auto w-full max-w-[640px] [container-type:inline-size]" style={{ aspectRatio: '600 / 700', '--u': 'calc(100cqw / 600)' }}>
      {/* solapa: llega cerrada y se abre hacia arriba */}
      <motion.div className="absolute papel-vino fibras origin-bottom brightness-90"
        style={{ left: 0, top: u(40), width: u(600), height: u(230), clipPath: 'polygon(0 100%,50% 0,100% 100%)' }}
        initial={ini({ opacity: 0, y: 46, scaleY: -1, zIndex: 6 })}
        animate={{ opacity: 1, y: 0, scaleY: [-1, -1, 1], zIndex: [6, 6, 0] }}
        transition={{ opacity: { duration: 0.5, delay: d(0) }, y: { duration: 0.55, ease: SUAVE }, scaleY: { duration: d(1.3), times: [0, 0.45, 1], ease: [0.45, 0, 0.25, 1] }, zIndex: { duration: d(1.3), times: [0, 0.75, 0.76] } }} />
      <motion.div className="absolute forro origin-bottom"
        style={{ left: u(30), top: u(70), width: u(540), height: u(200), clipPath: 'polygon(0 100%,50% 0,100% 100%)' }}
        initial={ini({ opacity: 0, scaleY: 0 })} animate={{ opacity: 1, scaleY: 1 }}
        transition={{ delay: d(0.95), duration: 0.45, ease: SUAVE }} />
      {/* fondo del sobre */}
      <motion.div className="absolute papel-vino fibras"
        style={{ left: 0, top: u(268), width: u(600), height: u(380), boxShadow: '1px 2px 2px rgba(40,20,15,.35),10px 22px 34px rgba(40,20,15,.3)' }}
        initial={ini({ opacity: 0, y: 46 })} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: SUAVE }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(0,0,0,.5),rgba(0,0,0,.12) 34%,transparent 60%)' }} />
      </motion.div>
      {/* la invitación sale del sobre */}
      <motion.div className="absolute [container-type:inline-size]" style={{ left: u(100), top: u(150), width: u(380), height: u(470), rotate: -4 }}
        initial={ini({ opacity: 0, y: '55%', clipPath: 'inset(0 0 50% 0)' })}
        animate={{ opacity: 1, y: '0%', clipPath: 'inset(-10% -10% -10% -10%)' }}
        transition={{ delay: d(1.25), duration: 1, ease: SUAVE }}>
        <div className="papel borde-mano absolute inset-0" style={{ clipPath: 'polygon(5.8cqw 0,calc(100% - 5.8cqw) 0,100% 5.8cqw,100% calc(100% - 5.8cqw),calc(100% - 5.8cqw) 100%,5.8cqw 100%,0 calc(100% - 5.8cqw),0 5.8cqw)' }} />
        <div className="marco-foil absolute inset-[3.7cqw]" />
        <div className="marco-foil absolute inset-[5.3cqw] opacity-50" />
        <div className="relative flex h-full flex-col items-center pt-[14.7cqw] text-center">
          <p className="sc m-0 text-[3.7cqw] leading-[1.6] text-vino">Estás invitado a<br />la boda de</p>
          <p className="script m-0 mt-[4.2cqw] text-[15.8cqw] text-tinta">{CONFIG.novia} &amp;</p>
          <p className="script m-0 text-[15.8cqw] text-tinta">{CONFIG.novio}</p>
          <p className="sc m-0 mt-[5.8cqw] text-[3.95cqw] text-olivo">{fechaTexto}</p>
          <p className="sc m-0 mt-[1.6cqw] text-[3.4cqw] text-olivo">{CONFIG.lugarCorto}</p>
        </div>
      </motion.div>
      {/* bolsillo */}
      <motion.div className="absolute" style={{ left: 0, top: u(430), width: u(600), height: u(218), filter: 'drop-shadow(0 -5px 7px rgba(25,6,6,.38))' }}
        initial={ini({ opacity: 0, y: 46 })} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: SUAVE }}>
        <div className="absolute inset-0 papel-vino fibras brightness-110" style={{ clipPath: 'polygon(0 0,50% 45%,100% 0,100% 100%,0 100%)' }} />
        <svg viewBox="0 0 600 218" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
          <path d="M0 0 L300 98 L600 0" stroke="#F0D2C8" strokeOpacity=".28" strokeWidth="1.5" fill="none" />
          <path d="M0 2 L300 100 L600 2" stroke="#1E0808" strokeOpacity=".45" strokeWidth="1.5" fill="none" />
          <path d="M0 218 L268 112 M600 218 L332 112" stroke="#1E0808" strokeOpacity=".3" strokeWidth="1.5" fill="none" />
        </svg>
      </motion.div>
      {/* sello que cae con un pequeño rebote */}
      <motion.img src={A.sello} alt="" className="absolute" style={{ left: u(255), top: u(500), width: u(90), height: u(90), filter: 'drop-shadow(0 6px 8px rgba(20,20,8,.4))' }}
        initial={ini({ opacity: 0, y: -46, scale: 1.7 })} animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: d(1.95), type: 'spring', stiffness: 320, damping: 14 }} />
      {/* tira de fotos */}
      <motion.div className="absolute flex flex-col gap-[calc(var(--u)*10)] bg-[#FBFAF6] luz"
        style={{ left: u(462), top: u(110), width: u(128), height: u(520), padding: `${u(12)} ${u(12)} ${u(40)}` }}
        initial={ini({ opacity: 0, y: 40, rotate: 14 })} animate={{ opacity: 1, y: 0, rotate: 7 }}
        transition={{ delay: d(2.05), duration: 0.9, ease: SUAVE }}>
        {[1, 2, 3, 4].map((n) => <div key={n} className="foto-muestra flex-1"><span>Foto {n}</span></div>)}
      </motion.div>
      {/* amaranto que se desenrolla y luego se mece */}
      <motion.img src={A.amaranto} alt="" className="pointer-events-none absolute origin-top"
        style={{ left: u(-4), top: u(252), width: u(112), height: u(466), filter: 'drop-shadow(0 10px 12px rgba(30,30,10,.3))' }}
        initial={ini({ clipPath: 'inset(0 0 100% 0)', y: -18 })}
        animate={{ clipPath: 'inset(0 0 0% 0)', y: 0, rotate: [0, 1.8, 0] }}
        transition={{ clipPath: { delay: d(2.1), duration: 1.3, ease: [0.25, 0.6, 0.2, 1] }, y: { delay: d(2.1), duration: 1.3 }, rotate: { delay: 3.4, duration: 6, repeat: Infinity, ease: 'easeInOut' } }} />
    </section>
  );
}

/* ======================================================================
   2 · La mesa del collage
   ====================================================================== */
/* cada pieza cae sobre la mesa al entrar en pantalla y flota según su altura (z) */
function Pieza({ x, y, w, h, rot = 0, z = 0, capa = 1, retraso = 0, progreso, className = '', children, ...rest }) {
  const py = useTransform(progreso, [0, 1], [z * 2.2, -z * 2.2]);
  return (
    <motion.div className={`absolute ${className}`} style={{ left: u(x), top: u(y), width: u(w), height: h ? u(h) : undefined, zIndex: capa, y: py }} {...rest}>
      <motion.div
        className="relative size-full"
        initial={{ opacity: 0, y: -46, scale: 1.07, rotate: rot - 4 }}
        whileInView={{ opacity: 1, y: 0, scale: 1, rotate: rot }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ delay: retraso, type: 'spring', stiffness: 110, damping: 15, mass: 0.9, opacity: { duration: 0.5, delay: retraso } }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* pieza que se puede tocar: se levanta, se endereza y responde al dedo */
function Tarjeta({ onTap, label, children, className = '', rot = 0 }) {
  return (
    <motion.button type="button" onClick={onTap} aria-label={label}
      className={`group relative block size-full cursor-pointer text-left luz ${className}`}
      whileHover={{ y: -8, rotate: -rot * 0.6, filter: 'drop-shadow(2px 4px 2px rgba(40,30,15,.3)) drop-shadow(12px 26px 26px rgba(40,30,15,.26))' }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}>
      {children}
      {/* brillo que pasa una vez para invitar a tocar */}
      <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 mix-blend-soft-light"
        style={{ background: 'linear-gradient(110deg,transparent 38%,rgba(255,250,235,.6) 50%,transparent 62%) no-repeat', backgroundSize: '260% 100%' }}
        initial={{ backgroundPosition: '130% 0', opacity: 0 }}
        whileInView={{ backgroundPosition: '-30% 0', opacity: [0, 1, 1, 0] }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ delay: 1.1, duration: 1.6, ease: 'easeInOut' }} />
    </motion.button>
  );
}

function Polaroid({ texto = 'Foto polaroid', foto, cinta, alto }) {
  return (
    <div className={`relative size-full bg-[#FBFAF6] papel luz ${cinta ? 'cinta' : ''}`} style={{ padding: `${u(10)} ${u(10)} ${u(34)}` }}>
      <div className="foto-muestra w-full" style={{ height: u(alto) }}><span>{texto}</span></div>
    </div>
  );
}

function Disco({ progreso }) {
  const { musica } = useMM();
  const giro = useGiro(musica.sonando);
  return (
    <>
      <Pieza x={6} y={26} w={330} z={2} capa={8} progreso={progreso}>
        <motion.p layout className="script m-0 inline-block whitespace-nowrap rounded-full papel-vino fibras px-[calc(var(--u)*22)] pb-[calc(var(--u)*10)] pt-[calc(var(--u)*6)] text-[calc(var(--u)*31)] text-crema"
          style={{ rotate: -4, boxShadow: 'inset 0 0 0 1px rgba(201,163,94,.75),inset 0 0 0 4px #63292C,inset 0 0 0 5px rgba(201,163,94,.35),0 10px 18px rgba(40,16,16,.28)' }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span key={musica.sonando ? 'on' : 'off'} className="inline-block" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }}>
              {musica.sonando ? '♪ Sonando · toca para pausar' : '♪ Reproduce nuestra canción'}
            </motion.span>
          </AnimatePresence>
        </motion.p>
      </Pieza>
      <Pieza x={8} y={110} w={208} h={208} z={5} capa={musica.sonando ? 7 : 1} retraso={0.05} progreso={progreso} className="hover:!z-[7]">
        <motion.button type="button" onClick={musica.alternar} aria-pressed={musica.sonando} aria-label="Escuchar nuestra canción"
          className="relative block size-full cursor-pointer rounded-full luz" whileTap={{ scale: 0.95 }}>
          {!musica.sonando && [0, 1.1].map((dl) => (
            <motion.span key={dl} aria-hidden="true" className="absolute -inset-3 rounded-full border-2"
              style={{ borderColor: dl ? 'rgba(201,163,94,.6)' : 'rgba(90,42,43,.55)' }}
              animate={{ scale: [0.9, 1.18], opacity: [0.95, 0] }} transition={{ repeat: Infinity, duration: 2.2, delay: dl, ease: 'easeOut' }} />
          ))}
          <motion.div className="relative size-full" style={{ rotate: giro }}>
            <img src={A.disco} alt="" className="block size-full" />
            <span className="script absolute inset-0 flex items-center justify-center pb-[calc(var(--u)*24)] text-[calc(var(--u)*24)] text-vino">M &amp; M</span>
          </motion.div>
          {/* brazo del tocadiscos: baja la aguja cuando suena */}
          <motion.span aria-hidden="true" className="pointer-events-none absolute"
            style={{ right: u(-40), top: u(-22), width: u(92), height: u(172), originX: '72.5%', originY: '14.7%', filter: 'drop-shadow(2px 4px 3px rgba(20,15,10,.4))' }}
            animate={{ rotate: musica.sonando ? 11 : -18 }} transition={{ type: 'spring', stiffness: 60, damping: 12 }}>
            <svg viewBox="0 0 80 150" className="block size-full">
              <defs>
                <linearGradient id="mm-lat" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#F3E3B4" /><stop offset=".5" stopColor="#B88A3E" /><stop offset="1" stopColor="#7C5A22" /></linearGradient>
                <linearGradient id="mm-pla" x1="0" x2="1"><stop offset="0" stopColor="#F4F1EA" /><stop offset=".5" stopColor="#BDB7A8" /><stop offset="1" stopColor="#8C8676" /></linearGradient>
              </defs>
              <path d="M58 22 L33 118" stroke="url(#mm-pla)" strokeWidth="5" strokeLinecap="round" />
              <circle cx="58" cy="22" r="14" fill="url(#mm-lat)" /><circle cx="58" cy="22" r="6" fill="#5A4420" /><circle cx="56" cy="20" r="2.2" fill="#F3E3B4" />
              <g transform="rotate(14 31 126)"><rect x="22" y="114" width="18" height="26" rx="3" fill="url(#mm-lat)" /><rect x="25" y="134" width="12" height="5" fill="#3A2C12" /></g>
            </svg>
          </motion.span>
        </motion.button>
      </Pieza>
    </>
  );
}

/* el sobre de RSVP se abre antes de pasar a la sección */
function SobreRSVP({ onAbrir }) {
  const [scope, animate] = useAnimate();
  const [abriendo, setAbriendo] = useState(false);
  async function tocar() {
    if (abriendo) return;
    setAbriendo(true);
    if (reduceMovimiento()) { onAbrir(); return; }
    const e = (s) => scope.current.querySelector(s);
    animate(e('.r-sello'), { y: -22, scale: 1.25, rotate: -12, opacity: 0 }, { duration: 0.45 });
    animate(e('.r-txt'), { opacity: 0 }, { duration: 0.3 });
    animate(e('.r-solapa'), { zIndex: -1 }, { delay: 0.45, duration: 0 });
    await animate(e('.r-solapa'), { rotateX: 180 }, { delay: 0.15, type: 'spring', stiffness: 90, damping: 14 });
    await animate(e('.r-carta'), { y: '-62%', opacity: 1 }, { duration: 0.6, ease: SUAVE });
    await animate(scope.current, { scale: 1.1, opacity: 0 }, { delay: 0.25, duration: 0.4 });
    onAbrir();
  }
  return (
    <div ref={scope} className="relative size-full" style={{ perspective: 900 }}>
      <Tarjeta onTap={tocar} label="Confirmar asistencia" rot={-5}>
        <div className="r-carta absolute left-[9%] right-[9%] top-[8%] flex h-[78%] items-start justify-center rounded-[2px] papel pt-[8%] opacity-0"
          style={{ boxShadow: 'inset 0 0 0 6px #F6F4EE,inset 0 0 0 7px rgba(201,163,94,.8)' }}>
          <span className="script text-[calc(var(--u)*34)] text-vino">R.S.V.P.</span>
        </div>
        <div className="absolute inset-0 rounded-[4px] papel-vino fibras" />
        <div className="r-solapa absolute inset-0 origin-top papel-vino fibras brightness-[1.18]" style={{ clipPath: 'polygon(0 0,100% 0,50% 52%)' }} />
        <svg viewBox="0 0 350 236" className="absolute inset-0 size-full" aria-hidden="true">
          <path d="M0 236 L144 113 M350 236 L206 113" stroke="#2A1012" strokeOpacity=".5" strokeWidth="1.5" fill="none" />
          <rect x="7" y="7" width="336" height="222" fill="none" stroke="#C9A35E" strokeOpacity=".5" />
        </svg>
        <div className="r-txt absolute inset-x-0 text-center text-[#F1E8DA]" style={{ top: u(134) }}>
          <p className="script m-0 text-[calc(var(--u)*38)]">Confirma tu asistencia</p>
          <p className="tocar m-0 mt-[calc(var(--u)*6)] text-[calc(var(--u)*16)] text-oro-claro">Toca aquí</p>
        </div>
        <img className="r-sello absolute" src={A.sello} alt="" style={{ left: u(152), top: u(88), width: u(46), height: u(46), filter: 'drop-shadow(0 4px 5px rgba(20,20,8,.4))' }} />
      </Tarjeta>
    </div>
  );
}

function Mesa() {
  const { volar } = useMM();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const p = scrollYProgress;
  const vuela = (clave, destino) => (e) => {
    const el = e.currentTarget.closest('[data-pieza]') || e.currentTarget;
    // la pieza se levanta antes de convertirse en la sección
    e.currentTarget.animate?.([{ transform: 'translateY(0) scale(1)' }, { transform: 'translateY(-14px) scale(1.06)' }], { duration: 280, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'forwards' });
    setTimeout(() => volar(clave, el, destino), reduceMovimiento() ? 0 : 260);
  };
  return (
    <section ref={ref} aria-label="Secciones de la invitación" className="relative mx-auto mt-[clamp(26px,7vw,64px)] w-full max-w-[680px] [container-type:inline-size]" style={{ aspectRatio: '600 / 1800', '--u': 'calc(100cqw / 600)' }}>
      {/* ---- canción + detalles + fotos (collage) ---- */}
      <Disco progreso={p} />
      <Pieza x={34} y={254} w={430} h={323} rot={-5} z={0} capa={2} retraso={0.1} progreso={p}>
        <img src={A.bandeja} alt="" className="block size-full luz" />
      </Pieza>
      <Pieza x={110} y={276} w={170} rot={-11} z={9} capa={3} retraso={0.2} progreso={p}><Polaroid texto="Foto 1" alto={150} /></Pieza>
      <Pieza x={300} y={86} w={290} h={328} rot={7} z={16} capa={4} retraso={0.15} progreso={p} className="hover:!z-[9] active:!z-[9]" data-pieza>
        <Tarjeta onTap={vuela('det', 'detalles')} label="Ver los detalles" rot={7}>
          <div className="absolute papel-vino" style={{ left: '5.5%', right: '23%', top: '5%', bottom: '5%' }} />
          <img src={A.encaje} alt="" className="absolute inset-0 size-full" />
          <div className="absolute flex flex-col items-center justify-center text-center" style={{ left: '14%', right: '33%', top: '15%', bottom: '15%' }}>
            <p className="script m-0 text-[calc(var(--u)*44)] leading-[.9] text-[#4A2E22]">Los<br />detalles</p>
            <div className="foil my-[calc(var(--u)*12)] h-px w-[46%]" />
            <p className="tocar m-0 text-[calc(var(--u)*15)] text-vino">Toca aquí</p>
          </div>
        </Tarjeta>
      </Pieza>
      <Pieza x={235} y={321} w={170} rot={7} z={9} capa={5} retraso={0.3} progreso={p}><Polaroid texto="Foto 2" alto={150} /></Pieza>

      {/* ---- confirmación ---- */}
      <Pieza x={16} y={690} w={350} h={236} rot={-5} z={11} capa={2} progreso={p} data-pieza>
        <SobreRSVPConector />
      </Pieza>
      <Pieza x={374} y={652} w={220} rot={6} z={9} capa={3} retraso={0.15} progreso={p}><Polaroid cinta alto={200} /></Pieza>

      {/* ---- nuestra historia ---- */}
      <Pieza x={12} y={1146} w={272} h={203} rot={-4} z={9} capa={2} retraso={0.1} progreso={p}>
        <div className="relative size-full luz">
          <div className="foto-muestra absolute rounded-[50%]" style={{ left: '12.6%', right: '12.4%', top: '14%', bottom: '14.6%', boxShadow: 'inset 0 0 0 1px rgba(60,45,20,.15),inset 0 6px 14px rgba(60,45,20,.28)' }}><span>Foto</span></div>
          <img src={A.marco} alt="" className="absolute inset-0 size-full" />
        </div>
      </Pieza>
      <Pieza x={300} y={1040} w={284} h={390} rot={3} z={11} capa={3} progreso={p} data-pieza>
        <Tarjeta onTap={vuela('hist', 'historia')} label="Leer nuestra historia" rot={3}>
          <div className="papel borde-mano absolute inset-0 rounded-t-[50%_36%] rounded-b-[10px]" style={{ borderRadius: `${u(142)} ${u(142)} ${u(10)} ${u(10)}` }} />
          <div className="marco-foil absolute" style={{ inset: u(10), borderRadius: `${u(132)} ${u(132)} ${u(6)} ${u(6)}` }} />
          <div className="relative flex h-full flex-col items-center justify-center pt-[calc(var(--u)*30)] text-center">
            <p className="script m-0 text-[calc(var(--u)*50)] leading-[.95] text-vino">Nuestra<br />historia</p>
            <p className="tocar m-0 mt-[calc(var(--u)*14)] text-[calc(var(--u)*16)] text-olivo">Toca aquí</p>
            <img src={A.sello} alt="" className="mt-[calc(var(--u)*16)]" style={{ width: u(62), height: u(62), filter: 'drop-shadow(0 5px 6px rgba(20,20,8,.35))' }} />
          </div>
        </Tarjeta>
      </Pieza>
      <Pieza x={258} y={1004} w={142} h={256} rot={12} z={19} capa={4} retraso={0.35} progreso={p} className="pointer-events-none">
        <img src={A.ramoMorado} alt="" className="block size-full" style={{ filter: 'drop-shadow(0 10px 12px rgba(40,20,20,.28))' }} />
      </Pieza>

      {/* ---- sorpresa ---- */}
      <Pieza x={44} y={1520} w={236} h={236} rot={-4} z={11} capa={2} progreso={p} data-pieza>
        <Tarjeta onTap={vuela('rev', 'revelar')} label="Abrir la sorpresa" rot={-4}>
          <div className="absolute inset-0 rounded-[10px] papel-vino fibras" />
          <div className="marco-foil absolute rounded-[6px]" style={{ inset: u(10) }} />
          <div className="relative flex h-full flex-col items-center justify-center text-center text-[#F1E8DA]">
            <p className="sc m-0 text-[calc(var(--u)*15)] text-oro-claro">Una sorpresa</p>
            <p className="script m-0 mt-[calc(var(--u)*8)] text-[calc(var(--u)*38)]">Presiona<br />para revelar</p>
            <p className="tocar m-0 mt-[calc(var(--u)*10)] text-[calc(var(--u)*16)] text-oro-claro">Toca aquí</p>
          </div>
        </Tarjeta>
      </Pieza>
    </section>
  );
}
function SobreRSVPConector() {
  const { ir } = useMM();
  return <SobreRSVP onAbrir={() => ir('rsvp')} />;
}

/* ======================================================================
   3 · Con amor + cuenta regresiva
   ====================================================================== */
function useCuenta() {
  const [t, setT] = useState(() => Date.now());
  useEffect(() => { const i = setInterval(() => setT(Date.now()), 1000); return () => clearInterval(i); }, []);
  let d = Math.max(0, FECHA.getTime() - t);
  const D = Math.floor(d / 864e5); d -= D * 864e5;
  const H = Math.floor(d / 36e5); d -= H * 36e5;
  const M = Math.floor(d / 6e4); d -= M * 6e4;
  return { D: String(D), H: String(H).padStart(2, '0'), M: String(M).padStart(2, '0'), S: String(Math.floor(d / 1000)).padStart(2, '0') };
}
function Digitos({ v }) {
  return (
    <span className="inline-flex overflow-hidden">
      {v.split('').map((c, i) => (
        <span key={i} className="relative inline-block">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={c} className="inline-block" initial={{ y: '-100%', opacity: 0 }} animate={{ y: '0%', opacity: 1 }} exit={{ y: '100%', opacity: 0 }} transition={{ duration: 0.35, ease: SUAVE }}>{c}</motion.span>
          </AnimatePresence>
        </span>
      ))}
    </span>
  );
}
function Cierre() {
  const { ir } = useMM();
  const c = useCuenta();
  const caja = [['D', 'Días'], ['H', 'Horas'], ['M', 'Minutos'], ['S', 'Segundos']];
  return (
    <section className="flex flex-col items-center px-5 pb-28 pt-12 text-center">
      <motion.div className="flex w-full items-center justify-center gap-4" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
        <motion.span className="foil h-px max-w-[110px] flex-1 origin-right" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: SUAVE }} />
        <motion.img src={A.sello} alt="" className="size-[60px]" style={{ filter: 'drop-shadow(0 4px 6px rgba(20,20,8,.3))' }}
          initial={{ scale: 1.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4, type: 'spring', stiffness: 260, damping: 14 }} />
        <motion.span className="foil h-px max-w-[110px] flex-1 origin-left" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease: SUAVE }} />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.6, duration: 0.9, ease: SUAVE }}>
        <p className="sc mt-6 text-[15px] text-vino">Con amor</p>
        <p className="script mt-2 text-[clamp(46px,6vw,76px)]">{CONFIG.novia} &amp; {CONFIG.novio}</p>
        <p className="sc mt-2.5 text-[16px] text-olivo">{fechaTexto}</p>
      </motion.div>
      <motion.div className="mt-12 flex items-start gap-[clamp(8px,2vw,24px)] font-mono text-tinta" aria-label="Cuenta regresiva"
        initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.9, duration: 0.9, ease: SUAVE }}>
        {caja.map(([k, l], i) => (
          <div key={k} className="flex items-start gap-[clamp(8px,2vw,24px)]">
            {i > 0 && <span className="text-[clamp(28px,5vw,60px)] leading-none">:</span>}
            <div><span className="block text-[clamp(34px,6vw,72px)] leading-none"><Digitos v={c[k]} /></span><span className="sc mt-2 block text-[13px] text-vino">{l}</span></div>
          </div>
        ))}
      </motion.div>
      <p className="sc mt-11 text-[15px] text-olivo">¡Nos vemos en el gran día!</p>
      <button type="button" onClick={() => ir('sobre')} className="sc mt-6 min-h-11 cursor-pointer text-[14px] text-vino underline underline-offset-4">← Volver al sobre</button>
    </section>
  );
}

export default function Inicio() {
  const { ir, scrollInicio, vistoInicio } = useMM();
  const yaVisto = useRef(vistoInicio.current).current;
  useLayoutEffect(() => {
    window.scrollTo(0, yaVisto ? scrollInicio.current : 0);
    vistoInicio.current = true;
  }, [yaVisto, scrollInicio, vistoInicio]);
  return (
    <Pagina>
      <motion.nav className="relative z-20 flex items-center justify-between px-[clamp(16px,4vw,48px)] py-4"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.1 }}>
        <button type="button" onClick={() => ir('sobre')} className="sc min-h-11 cursor-pointer text-[14px] text-vino">← Volver al sobre</button>
        <button type="button" onClick={() => ir('rsvp')} className="sc min-h-11 cursor-pointer text-[14px] text-vino">R.S.V.P.</button>
      </motion.nav>
      <Hero yaVisto={yaVisto} />
      <Mesa />
      <Cierre />
    </Pagina>
  );
}
