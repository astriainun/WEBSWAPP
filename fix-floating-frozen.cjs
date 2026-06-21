const fs = require('fs');
let code = fs.readFileSync('src/app/components/landing-page.tsx', 'utf-8');

const sSvg = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="w-5 h-5 opacity-90 drop-shadow-md">
 <path d="M12 2 L12 22 M2 12 L22 12 M4.9 4.9 L19.1 19.1 M4.9 19.1 L19.1 4.9 M12 6 L9 9 M12 6 L15 9 M12 18 L9 15 M12 18 L15 15 M6 12 L9 9 M6 12 L9 15 M18 12 L15 9 M18 12 L15 15" stroke="#bae6fd" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
</svg>
`;

code = code.replace(
  `function FloatingLeaves({ wind }: { wind: Wind }) {`,
  `function FloatingLeaves({ wind }: { wind: Wind }) {\n  const { themeId } = useNavTheme();\n  const isFrozenIce = themeId === "frozenice";`
);

code = code.replace(
  `{el.type === "leaf" && <img src={daunBeterbanganImg} alt="" className="w-5 h-5 object-contain opacity-90" style={{ filter: "drop-shadow(0px 8px 12px rgba(0,0,0,0.25))" }} />}`,
  `{el.type === "leaf" && (isFrozenIce ? (\n` + sSvg + `\n) : <img src={daunBeterbanganImg} alt="" className="w-5 h-5 object-contain opacity-90" style={{ filter: "drop-shadow(0px 8px 12px rgba(0,0,0,0.25))" }} />)}`
);

fs.writeFileSync('src/app/components/landing-page.tsx', code);
