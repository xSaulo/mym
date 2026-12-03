import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

// "npm run build"          → carpeta dist/ lista para GitHub Pages
// "npm run build:lienzo"   → mm3.js + mm3.css para el lienzo de diseño (usa el React de la página)
export default defineConfig(({ mode }) => {
  const lienzo = mode === 'lienzo';
  return {
    base: './',
    plugins: [react(), tailwindcss()],
    define: lienzo ? { 'process.env.NODE_ENV': '"production"' } : {},
    resolve: lienzo
      ? { alias: [{ find: /^react\/jsx(-dev)?-runtime$/, replacement: fileURLToPath(new URL('./src/lienzo-jsx.js', import.meta.url)) }] }
      : {},
    build: lienzo
      ? {
          outDir: 'dist-lienzo',
          copyPublicDir: false,
          cssCodeSplit: false,
          assetsInlineLimit: 0,
          rollupOptions: {
            input: 'src/lienzo.jsx',
            external: ['react', 'react-dom'],
            output: {
              format: 'iife',
              globals: { react: 'React', 'react-dom': 'ReactDOM' },
              entryFileNames: 'mm3.js',
              assetFileNames: (a) => ((a.names?.[0] || a.name || '').endsWith('.css') ? 'mm3.css' : 'img/[name][extname]'),
              inlineDynamicImports: true,
            },
          },
        }
      : { outDir: 'dist', assetsInlineLimit: 0 },
  };
});
