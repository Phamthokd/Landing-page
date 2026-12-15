import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const viPath = resolve(process.cwd(), 'messages/vi.json');
const enPath = resolve(process.cwd(), 'messages/en.json');

const viMessages = JSON.parse(readFileSync(viPath, 'utf8'));
const enMessages = JSON.parse(readFileSync(enPath, 'utf8'));

function collectPaths(value, prefix = '') {
  if (Array.isArray(value)) {
    const paths = [`${prefix}[length=${value.length}]`];
    value.forEach((item, index) => {
      if (item !== null && typeof item === 'object') {
        paths.push(...collectPaths(item, `${prefix}[${index}]`));
      }
    });
    return paths;
  }

  if (value !== null && typeof value === 'object') {
    return Object.keys(value).flatMap((key) => {
      const nextPrefix = prefix ? `${prefix}.${key}` : key;
      return collectPaths(value[key], nextPrefix);
    });
  }

  return [prefix];
}

const viPaths = new Set(collectPaths(viMessages));
const enPaths = new Set(collectPaths(enMessages));

const missingInEn = [...viPaths].filter((path) => !enPaths.has(path));
const missingInVi = [...enPaths].filter((path) => !viPaths.has(path));

if (missingInEn.length > 0 || missingInVi.length > 0) {
  if (missingInEn.length > 0) {
    console.error('Keys present in vi.json but missing in en.json:');
    missingInEn.forEach((p) => console.error(`  - ${p}`));
  }
  if (missingInVi.length > 0) {
    console.error('Keys present in en.json but missing in vi.json:');
    missingInVi.forEach((p) => console.error(`  - ${p}`));
  }
  process.exit(1);
}

console.log(`i18n parity check passed (${viPaths.size} paths matched).`);
