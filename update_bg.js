const fs = require('fs');

const filePath = 'd:\\editara\\src\\app\\page.tsx';
let data = fs.readFileSync(filePath, 'utf8');

const lines = data.split('\n');

// StartLine 669 corresponds to index 668, EndLine 822 corresponds to index 821
const start = lines.findIndex((l, i) => i >= 665 && l.includes('{/* 3D Background */}'));
const end = lines.findIndex((l, i) => i > start && l.includes('{/* Background Effects */}'));

if (start !== -1 && end !== -1) {
    const replacement = `        {/* Cinematic Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
            style={{ backgroundImage: "url('/hero-bg.png')" }}
          />
          <div className="absolute inset-0 bg-black/50" />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/20 to-black" />
          <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-900/40 via-transparent to-cyan-900/40 mix-blend-color" />
        </div>

`;
    // We remove elements between start and end (exclusive of end, wait we replace end too? No, let's keep end if we want)
    // Actually we can replace up to end + 1.
    lines.splice(start, end - start, replacement);
    fs.writeFileSync(filePath, lines.join('\n'), 'utf8');
    console.log('Background updated successfully.');
} else {
    console.log('Could not find start/end lines:', start, end);
}
