const fs = require('fs');
let code = fs.readFileSync('src/app/components/landing-page.tsx', 'utf-8');

code = code.replace(
  '}\\n\\nfunction WebswapMenu',
  '}\\n\\nfunction WebswapMenu'
);

code = code.replace(
  '}\\n\\nfunction WebswapMenu({',
  '}\n\nfunction WebswapMenu({'
);

code = code.replace(
  '\\n\\nfunction WebswapMenu',
  '\n\nfunction WebswapMenu'
);

code = code.replace(
  /\\n\nfunction WebswapMenu/g,
  '\nfunction WebswapMenu'
);

fs.writeFileSync('src/app/components/landing-page.tsx', code);
