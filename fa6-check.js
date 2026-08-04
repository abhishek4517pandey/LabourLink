const fs = require('fs');
const path = require('path');
const root = process.cwd();
const available = new Set(Object.keys(require(path.join(root,'node_modules','react-icons','fa6'))));
const files = [];
function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(js|jsx|ts|tsx)$/.test(e.name)) files.push(p);
  }
}
walk(path.join(root,'frontend','src'));
const importRegex = /import\s+\{([^}]+)\}\s+from\s+['\"]react-icons\/fa6['\"]/g;
const result = [];
for (const file of files) {
  const src = fs.readFileSync(file, 'utf8');
  let m;
  while ((m = importRegex.exec(src))) {
    const names = m[1].split(',').map(s => s.trim()).filter(Boolean);
    const invalid = names.filter(n => !available.has(n));
    if (invalid.length) result.push({ file: path.relative(root, file), invalid, names });
  }
}
fs.writeFileSync(path.join(root,'fa6-invalid.json'), JSON.stringify(result, null, 2));
console.log('done');
