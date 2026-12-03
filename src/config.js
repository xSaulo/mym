/* Valores por defecto. En el sitio publicado se editan en config.js (window.MM_CONFIG). */
const BASE = {
  novia: 'Mariana',
  novio: 'Manuel',
  fecha: '2027-04-24T16:00:00-06:00',
  whatsapp: '',
  fechaLimite: '[fecha límite]',
  lugarCorto: '[Lugar] · [Ciudad]',
  ceremonia: { nombre: '[Lugar de la ceremonia]', hora: '[Hora]', direccion: '' },
  recepcion: { nombre: '[Lugar de la recepción]', hora: '[Hora]', direccion: '' },
  cancionArchivo: 'cancion.mp3',
  cancion: '066HZlam91Y',
};
export const CONFIG = { ...BASE, ...((typeof window !== 'undefined' && window.MM_CONFIG) || {}) };
