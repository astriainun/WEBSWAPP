const fs = require('fs');
let s = fs.readFileSync('src/app/store.tsx', 'utf8');
let lines = s.split(/\r?\n/);

let out = [];
for (let i = 0; i < lines.length; i++) {
  out.push(lines[i]);
  if (lines[i].includes('setTab,')) {
    // Only where 'user,' follows
    if (lines[i+1].includes('user,')) {
      out.push('     musicEnabled,');
      out.push('     setMusicEnabled,');
      out.push('     petEnabled,');
      out.push('     setPetEnabled,');
    }
  }
}
fs.writeFileSync('src/app/store.tsx', out.join('\n'));
