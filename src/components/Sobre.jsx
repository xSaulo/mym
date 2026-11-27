import { useEffect, useMemo, useState } from 'react';
import { motion, useAnimate } from 'framer-motion';
import { useMM } from '../estado.jsx';
import { A } from '../assets.js';
import { CONFIG } from '../config.js';
import { fechaTexto, reduceMovimiento } from '../util.js';

const L1 = 'Una carta de amor de';
const L2 = `${CONFIG.novia} & ${CONFIG.novio}`;
const PAUSA = 4;

function useVentana() {
  const [v, setV] = useState({ w: window.innerWidth, h: window.innerHeight });
  useEffect(() => {
    const r = () => setV({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, []);
  return v;
}

/* letras que se escriben solas */
function useEscritura() {
  const [n, setN] = useState(0);
  const total = L1.length + PAUSA + L2.length;
  useEffect(() => {
    let t;
    const ini = setTimeout(() => { t = setInterval(() => setN((x) => (x >= total ? (clearInterval(t), x) : x + 1)), 92); }, 700);
    return () => { clearTimeout(ini); clearInterval(t); };
  }, [total]);
  const n1 = Math.min(n, L1.length);
  const n2 = Math.max(0, Math.min(n - L1.length - PAUSA, L2.length));
  return { a: L1.slice(0, n1), ra: L1.slice(n1), b: L2.slice(0, n2), rb: L2.slice(n2), listo: n2 >= L2.length };
}

/* sombra de papel de lino sobre el sobre cerrado */
const VIÑETA = 'radial-gradient(120% 80% at 50% 30%,rgba(255,248,215,.12),transparent 58%),radial-gradient(135% 105% at 50% 48%,transparent 52%,rgba(16,16,5,.5))';

export default function Sobre() {
  const { ir, musica, para } = useMM();
  const { w: vw, h: vh } = useVentana();
  const esc = useEscritura();
  const [abriendo, setAbriendo] = useState(false);
  const [scope, animate] = useAnimate();

  /* geometría del sobre cerrado (se adapta a celular o computadora) */
  const g = useMemo(() => {
    const vertical = vw / vh < 0.85;
    const W = vertical ? 620 : 1440, H = vertical ? 1000 : 900;
    const cx = W / 2, yE = vertical ? 300 : 190, yP = vertical ? 560 : 500, yF = vertical ? 640 : 560;
    const largo = Math.hypot(cx, yP - yE) + 40;
    return {
      vertical, W, H, cx, yE, yP, largo,
      esc: Math.max(vw / W, vh / H),
      angI: (Math.atan2(yP - yE, cx) * 180) / Math.PI,
      angD: (Math.atan2(yE - yP, W - cx) * 180) / Math.PI,
      solapa: `polygon(0 0,100% 0,100% ${(yE / H) * 100}%,50% ${(yP / H) * 100}%,0 ${(yE / H) * 100}%)`,
      pliegues: `M0 ${H} L${cx - 40} ${yF} M${W} ${H} L${cx + 40} ${yF} M0 ${yE + 40} L${cx - 60} ${yF + 10} M${W} ${yE + 40} L${cx + 60} ${yF + 10}`,
    };
  }, [vw, vh]);

  async function abrir() {
    if (abriendo) return;
    setAbriendo(true);
    musica.poner(true);                                   // el toque en el sello enciende la canción
    if (reduceMovimiento()) { ir('inicio'); return; }
    const e = (s) => scope.current.querySelector(s);
    // 1 · la vista se aleja y aparece el sobre completo sobre la mesa
    animate(e('.cerrado'), { scale: 0.45, opacity: 0 }, { duration: 1.05, ease: [0.6, 0, 0.3, 1] });
    animate(e('.apertura'), { opacity: 1 }, { duration: 0.6 });
    await animate(e('.sobre-p'), { scale: [2.2, 1], opacity: [0, 1] }, { duration: 1.1, ease: [0.2, 0.7, 0.2, 1] });
    // 2 · el sello se despega
    await animate(e('.p-sello'), { y: ['0%', '-40%', '160%'], x: ['0%', '0%', '45%'], rotate: [0, -6, 40], scale: [1, 1.12, 0.85], opacity: [1, 1, 0] },
      { duration: 0.8, times: [0, 0.3, 1], ease: 'easeInOut' });
    // 3 · la solapa se abre en 3D y muestra el forro
    animate(e('.p-solapa'), { zIndex: 1 }, { delay: 0.45, duration: 0 });
    await animate(e('.p-solapa'), { rotateX: 180 }, { type: 'spring', stiffness: 70, damping: 13 });
    // 4 · sale la invitación
    await animate(e('.p-carta'), { y: '-64%', rotate: -1.6 }, { duration: 0.9, ease: [0.3, 0.7, 0.2, 1] });
    // 5 · el sobre baja y la invitación queda al centro
    animate(e('.p-carta'), { zIndex: 6 }, { duration: 0 });
    animate('.p-baja', { y: '85vh', opacity: 0 }, { duration: 0.8, ease: [0.5, 0, 0.3, 1] });
    await animate(e('.p-carta'), { y: '0%', rotate: 0, scale: g.vertical ? 1.24 : 1.14 }, { type: 'spring', stiffness: 80, damping: 15 });
    animate(e('.brillo'), { backgroundPosition: ['140% 0', '-40% 0'], opacity: [1, 1, 0] }, { duration: 1.3, ease: 'easeInOut' });
    await new Promise((r) => setTimeout(r, 1050));
    // 6 · entra a la invitación
    await animate(e('.p-carta'), { scale: 2.4, opacity: 0 }, { duration: 0.75, ease: [0.5, 0, 0.6, 1] });
    ir('inicio');
  }

  const textoTop = g.vertical ? '20%' : '22%';
  const ctaTop = para ? (g.vertical ? '82%' : '85%') : (g.vertical ? '74%' : '78%');

  return (
    <motion.section ref={scope} className="fixed inset-0 z-40 overflow-hidden" exit={{ opacity: 0, transition: { duration: 0.4 } }} aria-label="Sobre de la invitación">
      {/* ---------- Sobre cerrado (pantalla completa) ---------- */}
      <div className="cerrado absolute inset-0 papel-olivo">
        <div className="absolute left-1/2 top-1/2" style={{ width: g.W, height: g.H, transform: `translate(-50%,-50%) scale(${g.esc})` }}>
          <svg width={g.W} height={g.H} className="absolute left-0 top-0" aria-hidden="true">
            <path d={g.pliegues} stroke="#2A2818" strokeOpacity=".6" strokeWidth="2" fill="none" />
          </svg>
          <div className="absolute inset-0" style={{ filter: 'drop-shadow(0 10px 14px rgba(20,20,8,.45))' }}>
            <div className="absolute inset-0 papel-olivo brightness-[1.08]" style={{ clipPath: g.solapa }} />
          </div>
          {[{ l: -20, t: g.yE - ((g.yP - g.yE) * 20) / g.cx, a: g.angI }, { l: g.cx, t: g.yP, a: g.angD }].map((s, i) => (
            <div key={i} className="absolute h-[96px] origin-top-left"
              style={{ left: s.l, top: s.t, width: g.largo, transform: `rotate(${s.a}deg)`, background: 'var(--img-tira) repeat-x', backgroundSize: '180px 96px', filter: 'drop-shadow(0 6px 5px rgba(16,16,6,.5)) drop-shadow(0 1px 0 rgba(255,255,235,.22))' }} />
          ))}
          <motion.button
            type="button" onClick={abrir} aria-label="Abrir la invitación"
            className="absolute cursor-pointer rounded-full"
            style={{ left: g.cx - 75, top: g.yP - 95, width: 150, height: 150 }}
            animate={{ scale: [1, 1.035, 1] }}
            transition={{ repeat: Infinity, duration: 3.2, ease: 'easeInOut' }}
            whileHover={{ y: -6, scale: 1.05 }}
            whileTap={{ scale: 0.94 }}
          >
            <img src={A.sello} alt="" className="size-full" style={{ filter: 'drop-shadow(0 12px 14px rgba(20,20,8,.5))' }} />
          </motion.button>
        </div>
        <div className="pointer-events-none absolute inset-0" style={{ background: VIÑETA }} />

        <div className="absolute inset-x-0 flex flex-col items-center px-5 text-center text-[#F1EEE2]" style={{ top: textoTop }}>
          <p className="sc m-0 text-[clamp(15px,1.6vw,20px)] tracking-[3px]" aria-label={L1}>{esc.a}<span className="invisible">{esc.ra}</span></p>
          <p className="script m-0 mt-1.5 text-[clamp(40px,4.4vw,60px)]" aria-label={L2}>{esc.b}<span className="invisible">{esc.rb}</span></p>
        </div>

        {para && (
          <motion.div className="absolute inset-x-0 flex flex-col items-center text-center" style={{ top: g.vertical ? '65.5%' : '66%' }}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1 }}>
            <p className="sc m-0 text-[clamp(12px,1.2vw,15px)] tracking-[4px] text-oro-claro">Para</p>
            <p className="script m-0 mt-0.5 text-[clamp(34px,3.8vw,52px)] text-crema" style={{ textShadow: '0 1px 2px rgba(0,0,0,.35)' }}>{para}</p>
            <div className="mt-1.5 h-px w-[min(60vw,300px)]" style={{ background: 'linear-gradient(90deg,transparent,rgba(220,192,126,.8),transparent)' }} />
          </motion.div>
        )}

        <motion.div className="absolute inset-x-0 flex justify-center" style={{ top: ctaTop }}
          initial={{ opacity: 0 }} animate={{ opacity: esc.listo ? 1 : 0 }} transition={{ duration: 1.2 }}>
          <motion.button type="button" onClick={abrir} className="sc min-h-11 cursor-pointer px-4 text-[clamp(15px,1.4vw,18px)] tracking-[3px] text-[#F1EEE2]"
            animate={esc.listo ? { opacity: [0.75, 1, 0.75] } : {}} transition={{ repeat: Infinity, duration: 2.6, delay: 2 }}>
            Abrir la invitación
          </motion.button>
        </motion.div>
      </div>

      {/* ---------- Apertura: el sobre sobre la mesa, se abre y sale la invitación ---------- */}
      <div className="apertura pointer-events-none absolute inset-0 flex items-center justify-center papel opacity-0">
        <div className="sobre-p relative aspect-[1.45] w-[min(84vw,540px)] opacity-0 [container-type:inline-size]" style={{ perspective: 1600 }}>
          <div className="p-baja absolute inset-0 forro" style={{ background: undefined }}>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(0,0,0,.5),rgba(0,0,0,.18) 48%,transparent 80%)' }} />
          </div>
          {/* invitación */}
          <div className="p-carta absolute left-[5%] right-[5%] top-[5%] z-[2] h-[90%] [container-type:inline-size]" style={{ filter: 'drop-shadow(0 9px 14px rgba(40,30,15,.3))' }}>
            <div className="papel borde-mano absolute inset-0" style={{ clipPath: 'polygon(4cqw 0,calc(100% - 4cqw) 0,100% 4cqw,100% calc(100% - 4cqw),calc(100% - 4cqw) 100%,4cqw 100%,0 calc(100% - 4cqw),0 4cqw)' }} />
            <div className="marco-foil absolute inset-[2.6cqw]" />
            <div className="marco-foil absolute inset-[3.8cqw] opacity-50" />
            <div className="brillo absolute inset-0 opacity-0" style={{ background: 'linear-gradient(105deg,transparent 40%,rgba(255,252,240,.8) 50%,transparent 60%) no-repeat', backgroundSize: '280% 100%' }} />
            <div className="relative flex h-full flex-col items-center justify-center px-[8cqw] text-center">
              {para && <p className="script m-0 mb-[1cqw] text-[6.6cqw] text-vino">{para}</p>}
              <p className="sc m-0 text-[3.4cqw] text-vino">Estás invitado a la boda de</p>
              <p className="script m-0 mt-[1.5cqw] text-[11.5cqw] leading-[1.05] text-tinta">{CONFIG.novia} &amp; {CONFIG.novio}</p>
              <p className="sc m-0 mt-[2.2cqw] text-[3.6cqw] text-olivo">{fechaTexto}</p>
              <p className="sc m-0 mt-[.6cqw] text-[3cqw] text-olivo">{CONFIG.lugarCorto}</p>
            </div>
          </div>
          {/* bolsillo frontal */}
          <div className="p-baja absolute inset-0 z-[3]">
            <div className="absolute inset-0 papel-olivo brightness-[1.06]" style={{ clipPath: 'polygon(0 0,50% 52%,100% 0,100% 100%,0 100%)' }} />
            <svg viewBox="0 0 145 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
              <path d="M0 0 L72.5 52 L145 0" stroke="#2A2818" strokeOpacity=".5" strokeWidth=".5" fill="none" vectorEffect="non-scaling-stroke" />
              <path d="M0 100 L60 48 M145 100 L85 48" stroke="#2A2818" strokeOpacity=".35" strokeWidth=".5" fill="none" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
          {/* solapa con dos caras: olivo por fuera, forro por dentro */}
          <div className="p-solapa p-baja absolute inset-x-0 top-0 z-[4] h-[58%] origin-top [transform-style:preserve-3d]">
            <div className="absolute inset-0 papel-olivo brightness-[1.12] [backface-visibility:hidden]" style={{ clipPath: 'polygon(0 0,100% 0,50% 100%)' }} />
            {[{ left: 0, top: 0, a: 38.66 }, { left: '50%', top: '100%', a: -38.66 }].map((t, i) => (
              <span key={i} className="absolute h-[6cqw] w-[64.03%] origin-top-left [backface-visibility:hidden]"
                style={{ left: t.left, top: t.top, transform: `rotate(${t.a}deg)`, background: 'var(--img-tira) repeat-x', backgroundSize: 'auto 100%', filter: 'drop-shadow(0 2px 2px rgba(20,20,8,.3))' }} />
            ))}
            <div className="absolute inset-0 forro [backface-visibility:hidden]" style={{ clipPath: 'polygon(0 100%,100% 100%,50% 0)', transform: 'rotateX(180deg)' }} />
          </div>
          <div className="p-sello p-baja absolute left-1/2 top-[58%] z-[5] w-[17%] -translate-x-1/2 -translate-y-[58%]">
            <img src={A.sello} alt="" className="block w-full" style={{ filter: 'drop-shadow(0 6px 8px rgba(20,20,8,.45))' }} />
          </div>
        </div>
      </div>
    </motion.section>
  );
}
