// Construction : bundle esbuild (IIFE) + page HTML
import * as esbuild from 'esbuild';
import fs from 'fs';

const dev = process.argv.includes('--dev');
await esbuild.build({
  entryPoints: ['src/main.js'],
  bundle: true,
  format: 'iife',
  minify: !dev,
  sourcemap: false,
  target: ['es2020', 'safari15'],
  outfile: 'dist/game.js',
  legalComments: 'eof',
  logLevel: 'info',
});
fs.copyFileSync('src/index.html', 'dist/index.html');
// modèles 3D des habitants (GLB optimisés, animations, textures de variantes)
fs.rmSync('dist/models', { recursive: true, force: true });
fs.cpSync('models', 'dist/models', { recursive: true, filter: (f) => !f.endsWith('.md') });
const kb = (f) => (fs.statSync(f).size / 1024).toFixed(0) + ' Ko';
console.log('dist/game.js', kb('dist/game.js'), '| dist/index.html', kb('dist/index.html'));
