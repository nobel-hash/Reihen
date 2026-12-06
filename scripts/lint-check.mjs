import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { transformSync } from 'esbuild';
import { AREAS, CRITERIA, MAX_TOTAL_POINTS, TASKS } from '../src/data/tasks.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

function collectJsFiles(dirPath) {
  if (!fs.existsSync(dirPath)) return [];
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectJsFiles(full));
    } else if (/\.(js|jsx|mjs)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

const filesToCheck = [
  path.join(ROOT_DIR, 'vite.config.js'),
  ...collectJsFiles(path.join(ROOT_DIR, 'src')),
  ...collectJsFiles(path.join(ROOT_DIR, 'scripts'))
];

let hasErrors = false;

for (const filePath of filesToCheck) {
  const source = fs.readFileSync(filePath, 'utf8');
  const loader = filePath.endsWith('.jsx') ? 'jsx' : 'js';
  try {
    transformSync(source, {
      loader,
      sourcefile: path.relative(ROOT_DIR, filePath),
      format: 'esm'
    });
  } catch (err) {
    hasErrors = true;
    console.error(`Syntaxfehler in ${path.relative(ROOT_DIR, filePath)}:`, err.message);
  }
}

// Domain integrity checks
const areaATasks = TASKS.filter((t) => t.area === 'A');
const areaBTasks = TASKS.filter((t) => t.area === 'B');
const criterionTasks = areaBTasks.filter((t) => t.type === 'criterion');
const giftTasks = areaBTasks.filter((t) => t.type === 'gift');
const sumPoints = TASKS.reduce((sum, t) => sum + t.maxPoints, 0);
const validCriteriaIds = new Set(CRITERIA.map((c) => c.id));
const allCriteriaValid = criterionTasks.every((t) => validCriteriaIds.has(t.correctCriterion));

if (TASKS.length !== 9) {
  hasErrors = true;
  console.error(`Erwartet genau 9 Türchen, gefunden: ${TASKS.length}`);
}
if (areaATasks.length !== 3) {
  hasErrors = true;
  console.error(`Erwartet genau 3 Aufgaben in Bereich A, gefunden: ${areaATasks.length}`);
}
if (areaBTasks.length !== 6) {
  hasErrors = true;
  console.error(`Erwartet genau 6 Türchen in Bereich B, gefunden: ${areaBTasks.length}`);
}
if (criterionTasks.length !== 5 || !allCriteriaValid) {
  hasErrors = true;
  console.error('Erwartet genau 5 gültige Kriterien-Aufgaben in Bereich B.');
}
if (giftTasks.length !== 1 || giftTasks[0].maxPoints !== 6) {
  hasErrors = true;
  console.error('Erwartet genau 1 Adventsgeschenk-Türchen mit 6 Punkten in Bereich B.');
}
if (sumPoints !== 50 || MAX_TOTAL_POINTS !== 50) {
  hasErrors = true;
  console.error(`Maximale Gesamtpunktzahl muss exakt 50 sein, berechnet: ${sumPoints}`);
}
if (AREAS.A.maxPoints !== 15 || AREAS.B.maxPoints !== 35) {
  hasErrors = true;
  console.error('Bereichspunkte müssen 15 (A) und 35 (B) betragen.');
}

if (hasErrors) {
  process.exit(1);
}

console.log(
  `Lint & Fachprüfung erfolgreich: ${filesToCheck.length} JS/JSX/MJS-Dateien geprüft, 9 Türchen (3+5+1 Geschenk), exakt 50 Punkte.`
);
