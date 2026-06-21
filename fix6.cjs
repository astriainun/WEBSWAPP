const fs = require('fs');
let s = fs.readFileSync('src/app/App.tsx', 'utf8');

s = s.replace(
  '  if (showLanding) {\n    return <LandingPage onEnter={handleEnter} />;\n  }',
  '  if (showLanding) {\n    return (\n      <>\n        <LandingPage onEnter={handleEnter} />\n        <StudyPet />\n        {musicEnabled && (\n          <audio autoPlay loop src="https://cdn.pixabay.com/download/audio/2022/10/25/audio_2d5d71dcac.mp3" />\n        )}\n      </>\n    );\n  }'
);

fs.writeFileSync('src/app/App.tsx', s);
