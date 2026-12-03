import { useState } from 'react';
import { motion, AnimatePresence, useAnimate } from 'framer-motion';
import { useMM } from '../estado.jsx';
import { A } from '../assets.js';
import { CONFIG } from '../config.js';
import { SUAVE } from '../util.js';
import { Pagina, Nav } from './comunes.jsx';

const E = { anillo: '\u{1F48D}', brillo: '✨', ramo: '\u{1F490}', corazon: '\u{1F90D}', persona: '\u{1F464}', alerta: '⚠️', musica: '\u{1F3B6}', carta: '\u{1F48C}', ok: '✅', fiesta: '\u{1F389}' };

function mensaje(d) {
  const si = d.asiste === 'si';
  const l = [
    `${E.anillo}${E.brillo} *CONFIRMACIÓN DE ASISTENCIA* ${E.brillo}${E.anillo}`,
    `${E.ramo} Boda de *${CONFIG.novia} & ${CONFIG.novio}*`,
    '',
    `${E.persona} *Nombre:* ${d.nombre.trim()}`,
    si ? `${E.ok} *¡Asistiré!* No me lo perdería.` : `${E.carta} *No podré asistir*, les mando mucho cariño.`,
  ];
  if (si) {
    if (d.alergias.trim()) l.push(`${E.alerta} *Alergias:* ${d.alergias.trim()}`);
    if (d.cancion.trim()) l.push(`${E.musica} *Canción para bailar:* ${d.cancion.trim()}`);
  }
  if (d.mensaje.trim()) l.push('', `${E.carta} *Mensaje para los novios:*`, `_“${d.mensaje.trim()}”_`);
  l.push('', si ? `¡Nos vemos en el gran día! ${E.fiesta}` : `Con cariño ${E.corazon}`);
  return l.join('\n');
}

const campo = 'w-full bg-transparent text-[20px] text-tinta outline-none';
function Pregunta({ children, etiqueta, delay = 0 }) {
  return (
    <motion.label className="flex flex-col gap-3 text-left" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.6, ease: SUAVE }}>
      <span className="text-[21px] italic text-tinta">{etiqueta}</span>
      {children}
    </motion.label>
  );
}

export default function RSVP() {
  const { ir } = useMM();
  const [d, setD] = useState({ nombre: '', asiste: '', alergias: '', cancion: '', mensaje: '' });
  const [error, setError] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [scope, animate] = useAnimate();
  const set = (k) => (e) => { setD({ ...d, [k]: e.target.value }); setError(''); };

  function enviar(e) {
    e.preventDefault();
    const err = !d.nombre.trim() ? 'Por favor escribe tu nombre completo.' : !d.asiste ? 'Por favor cuéntanos si nos acompañarás.' : '';
    if (err) {
      setError(err);
      animate(scope.current, { x: [0, -10, 9, -6, 4, 0] }, { duration: 0.45 });
      return;
    }
    const tel = String(CONFIG.whatsapp || '').replace(/\D/g, '');
    const url = `https://api.whatsapp.com/send?${tel ? `phone=${tel}&` : ''}text=${encodeURIComponent(mensaje(d))}`;
    const w = window.open(url, '_blank', 'noopener');
    if (!w) window.location.href = url;
    setEnviado(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const opciones = [['si', '¡Claro! No me lo perdería'], ['no', 'Te mando mucho cariño desde lejos']];

  return (
    <Pagina>
      <Nav derecha={['detalles', 'Los detalles']} />
      <section className="px-3.5 pb-28 pt-7">
        <motion.div className="mb-16 text-center" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: SUAVE }}>
          <h1 className="script text-[clamp(56px,7vw,88px)]">Confirma tu asistencia</h1>
          <p className="sc mt-3 text-[15px] text-vino">Por favor confirma <span className="whitespace-nowrap">antes del {CONFIG.fechaLimite}</span></p>
        </motion.div>

        {/* la tarjeta sale del sobre y se sella */}
        <motion.div ref={scope} className="relative mx-auto w-full max-w-[760px] papel px-[clamp(20px,6vw,64px)] py-[clamp(40px,6vw,64px)]"
          style={{ boxShadow: '1px 2px 2px rgba(40,30,15,.18), 10px 22px 44px rgba(40,30,15,.16)' }}
          initial={{ opacity: 0, y: 90, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay: 0.15, type: 'spring', stiffness: 70, damping: 14 }}>
          <span className="marco-foil absolute inset-3" />
          <span className="marco-foil absolute inset-[18px] opacity-40" />
          <motion.img src={A.sello} alt="" className="absolute left-1/2 top-0 z-10 size-[76px]" style={{ x: '-50%', y: '-52%', filter: 'drop-shadow(0 6px 8px rgba(20,20,8,.35))' }}
            initial={{ scale: 1.9, opacity: 0, rotate: -20 }} animate={{ scale: 1, opacity: 1, rotate: -6 }} transition={{ delay: 0.85, type: 'spring', stiffness: 300, damping: 13 }} />

          <AnimatePresence mode="wait">
            {!enviado ? (
              <motion.form key="f" onSubmit={enviar} noValidate className="relative flex flex-col gap-8" exit={{ opacity: 0, y: -12, transition: { duration: 0.3 } }}>
                <Pregunta etiqueta="Tu nombre completo *" delay={0.5}>
                  <input className={`${campo} min-h-12 border-b border-olivo px-1`} autoComplete="name" value={d.nombre} onChange={set('nombre')} />
                </Pregunta>

                <motion.div className="flex flex-col gap-3 text-left" role="radiogroup" aria-label="¿Nos acompañarás en nuestra boda?"
                  initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.6, ease: SUAVE }}>
                  <p className="m-0 text-[21px] italic">¿Nos acompañarás en nuestra boda? *</p>
                  {opciones.map(([v, t]) => {
                    const on = d.asiste === v;
                    return (
                      <button key={v} type="button" role="radio" aria-checked={on} onClick={() => { setD({ ...d, asiste: v }); setError(''); }}
                        className={`relative flex min-h-[52px] w-full cursor-pointer items-center gap-3.5 overflow-hidden border px-4 py-2.5 text-left text-[20px] transition-colors duration-300 ${on ? 'border-vino text-crema' : 'border-olivo/40 bg-white/45 text-tinta hover:border-vino'}`}>
                        {on && <motion.span layoutId="mm-opcion" className="absolute inset-0 papel-vino fibras" transition={{ type: 'spring', stiffness: 300, damping: 28 }} />}
                        <span className={`relative flex size-5 flex-none items-center justify-center rounded-full border-[1.5px] ${on ? 'border-oro-claro' : 'border-olivo'}`}>
                          <AnimatePresence>{on && <motion.span className="size-2.5 rounded-full bg-oro-claro" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} />}</AnimatePresence>
                        </span>
                        <span className="relative">{t}</span>
                      </button>
                    );
                  })}
                </motion.div>

                <AnimatePresence initial={false}>
                  {d.asiste === 'si' && (
                    <motion.div key="extra" className="flex flex-col gap-8 overflow-hidden" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: SUAVE }}>
                      <Pregunta etiqueta="Tu comodidad es importante para nosotros. Si tienes alguna alergia o restricción alimentaria, cuéntanos.">
                        <textarea className={`${campo} min-h-[110px] resize-y border border-olivo/45 bg-white/40 px-3 py-2.5`} value={d.alergias} onChange={set('alergias')} />
                      </Pregunta>
                      <Pregunta etiqueta="¿Qué canción te haría salir a la pista de baile? Nos encantaría escucharla.">
                        <input className={`${campo} min-h-12 border-b border-olivo px-1`} value={d.cancion} onChange={set('cancion')} />
                      </Pregunta>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Pregunta etiqueta="Mensaje para los novios" delay={0.7}>
                  <textarea className={`${campo} min-h-[110px] resize-y border border-olivo/45 bg-white/40 px-3 py-2.5`} value={d.mensaje} onChange={set('mensaje')} />
                </Pregunta>

                <AnimatePresence>{error && <motion.p role="alert" className="m-0 text-[17px] italic text-[#8A2A2A]" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>{error}</motion.p>}</AnimatePresence>

                <motion.button type="submit" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}
                  className="sc flex min-h-[58px] w-full cursor-pointer items-center justify-center rounded-[18px] border border-oro bg-olivo text-[19px] tracking-[.16em] text-[#F0DFAF] shadow-[0_10px_22px_rgba(40,40,15,.28)]">
                  Enviar
                </motion.button>
              </motion.form>
            ) : (
              <motion.div key="g" className="relative flex flex-col items-center gap-3.5 py-8 text-center" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: SUAVE }}>
                <motion.img src={A.sello} alt="" className="size-[60px]" initial={{ scale: 2, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.25, type: 'spring', stiffness: 280, damping: 12 }} />
                <p className="script text-[64px]">¡Gracias!</p>
                <p className="m-0 text-[21px] italic text-tinta-suave">Se abrió WhatsApp con tu confirmación.<br />Solo presiona enviar ahí.</p>
                <button type="button" onClick={() => setEnviado(false)} className="sc min-h-11 cursor-pointer text-[14px] text-vino underline underline-offset-4">Editar mis respuestas</button>
                <button type="button" onClick={() => ir('inicio')} className="sc min-h-11 cursor-pointer text-[14px] text-olivo">← Volver a la invitación</button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>
    </Pagina>
  );
}
