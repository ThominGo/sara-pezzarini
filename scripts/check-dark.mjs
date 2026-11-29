// Vérifie que chaque illustration a sa version sombre (nom-dark.svg). Avertit sans bloquer le build.
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const dir = fileURLToPath(new URL('../web/public/illustrations/', import.meta.url));
const files = new Set(readdirSync(dir));
const missing = [...files].filter((f) => f.endsWith('.svg') && !f.endsWith('-dark.svg') && !files.has(f.replace(/\.svg$/, '-dark.svg')));
if (missing.length) console.warn(`⚠ Version sombre manquante pour : ${missing.join(', ')} (créer ${missing.map((f) => f.replace(/\.svg$/, '-dark.svg')).join(', ')})`);
else console.log('Illustrations : toutes ont leur version sombre.');
