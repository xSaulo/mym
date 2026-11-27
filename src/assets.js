/* Imágenes. En el lienzo de diseño se reemplazan por las subidas allí (data-assets). */
import amaranto from './assets/amaranto.webp';
import bandeja from './assets/bandeja.webp';
import disco from './assets/disco.webp';
import encaje from './assets/lace-card.webp';
import marco from './assets/marco-oval.webp';
import ramoBlanco from './assets/ramo-blanco.webp';
import ramoMorado from './assets/ramo-morado.webp';
import sello from './assets/sello.webp';
import marfil from './assets/ivory-paper.jpg';
import olivo from './assets/olive-paper.jpg';
import tira from './assets/lace-strip.svg';

const base = { amaranto, bandeja, disco, encaje, marco, ramoBlanco, ramoMorado, sello, marfil, olivo, tira };
export const A = { ...base };

export function usarAssets(extra) {
  if (extra) Object.assign(A, extra);
  const r = document.documentElement.style;
  r.setProperty('--img-marfil', `url("${A.marfil}")`);
  r.setProperty('--img-olivo', `url("${A.olivo}")`);
  r.setProperty('--img-tira', `url("${A.tira}")`);
}
