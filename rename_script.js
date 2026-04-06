const fs = require('fs');
const path = require('path');

const walk = (dir) => {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory() && !file.includes('node_modules') && !file.includes('.next') && !file.includes('.git') && !file.includes('download') && !file.includes('upload') && !file.includes('db')) {
      results = results.concat(walk(file));
    } else if (stat && stat.isFile()) {
      results.push(file);
    }
  });
  return results;
};

const files = walk(path.join(__dirname, 'src')).concat(walk(path.join(__dirname, 'public')));
files.push(path.join(__dirname, 'package.json'));
files.push(path.join(__dirname, 'README.md'));

let totalReplacements = 0;
files.forEach(file => {
  if (!fs.existsSync(file)) return;
  if (file.endsWith('.js') || file.endsWith('.ts') || file.endsWith('.tsx') || file.endsWith('.json') || file.endsWith('.xml') || file.endsWith('.txt') || file.endsWith('.md')) {
    let content = fs.readFileSync(file, 'utf8');
    if (content.match(/flashify/i)) {
      let newContent = content.replace(/Flashify\b/g, 'Editara')
        .replace(/flashify\b/g, 'editara')
        .replace(/FLASHIFY\b/g, 'EDITARA')
        .replace(/Flashify's/g, "Editara's")
        .replace(/Flashify/g, 'Editara') // fallbacks
        .replace(/flashify/g, 'editara')
        .replace(/FLASHIFY/g, 'EDITARA');
      if (content !== newContent) {
        fs.writeFileSync(file, newContent, 'utf8');
        totalReplacements++;
        console.log(`Replaced in ${file}`);
      }
    }
  }
});

console.log(`Done. Modified ${totalReplacements} files.`);
