const fs = require('fs');
let code = fs.readFileSync('src/app/nav-theme-context.tsx', 'utf-8');

code = code.replace(
  ` ctaShadow: string;\n },\n ];`,
  ` ctaShadow: string;\n}\n\nexport const NAV_THEMES: NavThemeTokens[] = [`
);

// We need to make sure NAV_THEMES is properly defined, maybe it wasn't.
code = code.replace(
  ` ctaShadow: string;\n}`,
  ` ctaShadow: string;\n}`
);

// If there's `}, ];` there, what is it mapping to? Let's check from `nav-theme-context.tsx`
fs.writeFileSync('src/app/nav-theme-context.tsx', code);
