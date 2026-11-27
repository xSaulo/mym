/* Entrada para el lienzo de diseño: expone la invitación como componente global
   (window.MM3.Invitacion) para montarla con <x-import component-from-global-scope="MM3.Invitacion">. */
import './index.css';
import App from './App.jsx';
import { usarAssets } from './assets.js';

let listo = false;
function Invitacion({ para = '', assets = null }) {
  if (!listo) { usarAssets(assets); listo = true; }
  return <App lienzo para={para} />;
}
window.MM3 = { Invitacion };
