/* En el lienzo de diseño se usa el React 18 que ya trae la página (window.React). */
const R = window.React;
const conKey = (p, k) => (k === undefined ? p : { ...p, key: k });
export const jsx = (t, p, k) => R.createElement(t, conKey(p, k));
export const jsxs = jsx;
export const jsxDEV = jsx;
export const Fragment = R.Fragment;
