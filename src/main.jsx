import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { usarAssets } from './assets.js';

/* Monta la invitación en #mm-app. En el lienzo de diseño el elemento aparece
   un poco después, así que se espera a que exista. */
function montar(el) {
  if (el.dataset.montado) return;
  el.dataset.montado = '1';
  let extra = null;
  try { extra = el.dataset.assets ? JSON.parse(el.dataset.assets) : null; } catch { extra = null; }
  usarAssets(extra);
  const lienzo = el.dataset.modo === 'lienzo';
  const para = el.dataset.para || new URLSearchParams(location.search).get('para') || '';
  createRoot(el).render(<App lienzo={lienzo} para={para} />);
}
function buscar() {
  const el = document.getElementById('mm-app');
  if (el) { montar(el); return true; }
  return false;
}
if (!buscar()) {
  const mo = new MutationObserver(() => { if (buscar()) mo.disconnect(); });
  mo.observe(document.documentElement, { childList: true, subtree: true });
}
