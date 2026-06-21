const fs = require('fs');

function removeEmojis(text) {
  // Regex to match emojis
  return text.replace(/[\u{1F600}-\u{1F64F}]/gu, '')
             .replace(/[\u{1F300}-\u{1F5FF}]/gu, '')
             .replace(/[\u{1F680}-\u{1F6FF}]/gu, '')
             .replace(/[\u{1F700}-\u{1F77F}]/gu, '')
             .replace(/[\u{1F780}-\u{1F7FF}]/gu, '')
             .replace(/[\u{1F800}-\u{1F8FF}]/gu, '')
             .replace(/[\u{1F900}-\u{1F9FF}]/gu, '')
             .replace(/[\u{1FA00}-\u{1FA6F}]/gu, '')
             .replace(/[\u{1FA70}-\u{1FAFF}]/gu, '')
             .replace(/[\u{2600}-\u{26FF}]/gu, '')
             .replace(/[\u{2700}-\u{27BF}]/gu, '')
             .replace(/[\u{2300}-\u{23FF}]/gu, '')
             .replace(/[\u{2B50}]/gu, '') // star
             .replace(/\uFE0F/gu, '') // variation selector 16
             .replace(/  /g, ' '); // cleanup double spaces just in case
}

function processFile(path) {
  let content = fs.readFileSync(path, 'utf8');
  const org = content;
  content = removeEmojis(content);
  if (content !== org) {
    fs.writeFileSync(path, content, 'utf8');
    console.log('Modified', path);
  }
}

['src/app/lang-context.tsx', 'src/app/components/onboarding-gate.tsx', 'src/app/components/webswap-desktop.tsx', 'src/app/store.tsx', 'src/app/components/landing-page.tsx', 'src/app/nav-theme-context.tsx'].forEach(p => {
  if (fs.existsSync(p)) {
    processFile(p);
  }
});
