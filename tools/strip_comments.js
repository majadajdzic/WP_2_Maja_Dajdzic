const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const IGNORE = ['node_modules', '.git', 'dist', 'out', 'build'];
const EXTENSIONS = ['.ts', '.js', '.css', '.html', '.scss', '.md', '.json', '.svg', '.tsx', '.jsx'];

function shouldIgnore(p) {
  return IGNORE.some(i => p.includes(path.sep + i + path.sep) || p.endsWith(path.sep + i));
}

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (shouldIgnore(full)) continue;
    if (e.isDirectory()) walk(full);
    else if (EXTENSIONS.includes(path.extname(e.name).toLowerCase())) processFile(full);
  }
}

function processFile(file) {
  try {
    let s = fs.readFileSync(file, 'utf8');
    const orig = s;
    
    s = s.replace(
    
    s = s.replace(/\/\*([\s\S]*?)\*\
    
    s = s.replace(/(^|[^:\\])\/\/.*$/gm, (m, p1) => p1);

    if (s !== orig) {
      fs.writeFileSync(file, s, 'utf8');
      console.log('Stripped comments:', file);
    }
  } catch (err) {
    console.error('Error processing', file, err.message);
  }
}

walk(ROOT);
console.log('Done.');

