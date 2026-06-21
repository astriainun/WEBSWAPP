const fs = require('fs');
let s = fs.readFileSync('src/app/App.tsx', 'utf8');

s = s.replace(
  'import { StoreProvider } from "./store";',
  'import { StoreProvider, useStore } from "./store";\nimport { StudyPet } from "./components/ui/study-pet";'
);

s = s.replace(
  'const { lang } = useLang();',
  'const { lang } = useLang();\n  const { musicEnabled } = useStore();'
);

s = s.replace(
  '      <ToastViewport />',
  '      <ToastViewport />\n      <StudyPet />\n      {musicEnabled && (\n        <audio \n          autoPlay \n          loop \n          src="https://cdn.pixabay.com/download/audio/2022/10/25/audio_2d5d71dcac.mp3" \n        />\n      )}'
);

fs.writeFileSync('src/app/App.tsx', s);
