const fs = require('fs');
let s = fs.readFileSync('src/app/store.tsx', 'utf8');

// The code currently has:
//     tab,
//     setTab,
//     user,
//     addXP,

s = s.replace(
  'tab,\n     setTab,\n     user,\n     addXP,',
  'tab,\n     setTab,\n     musicEnabled,\n     setMusicEnabled,\n     petEnabled,\n     setPetEnabled,\n     user,\n     addXP,'
);
s = s.replace(
  'tab,\r\n     setTab,\r\n     user,\r\n     addXP,',
  'tab,\r\n     setTab,\r\n     musicEnabled,\r\n     setMusicEnabled,\r\n     petEnabled,\r\n     setPetEnabled,\r\n     user,\r\n     addXP,'
);

fs.writeFileSync('src/app/store.tsx', s);
