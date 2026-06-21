const fs = require('fs');
let code = fs.readFileSync('src/app/components/landing-page.tsx', 'utf-8');

// 1. Move both modals OUTSIDE AnimatePresence
code = code.replace(
  '<AnimatePresence>\n    {open && (',
  '<FlashlightThemePicker isOpen={showThemePicker} onClose={() => { setShowThemePicker(false); setOpen(true); }} />\n   <FokusMusicModal isOpen={showMusic} onClose={() => { setShowMusic(false); setOpen(true); }} />\n   <AnimatePresence>\n    {open && ('
);

// 2. Remove the old one inside the block
code = code.replace(
  '      <FlashlightThemePicker isOpen={showThemePicker} onClose={() => setShowThemePicker(false)} />\\n',
  ''
);
code = code.replace(
  '      <FlashlightThemePicker isOpen={showThemePicker} onClose={() => setShowThemePicker(false)} />\n',
  ''
);

// 3. Make sure the 'Musik' button exists in the dropdown (I had failed script earlier)
const musicButton = `       <button
        onClick={() => { setOpen(false); setShowMusic(true); }}
        className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:bg-white/10"
        style={{ background: "rgba(255,255,255,0.02)", borderColor: "transparent", color: theme.dropdownItemColor, fontSize: 13, fontWeight: 600 }}
       >
        <div className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm" style={{ background: "linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)", color: "white" }}>
         <Music size={15} />
        </div>
        <div className="flex-1 truncate">Musik Fokus</div>
       </button>\n`;

if (!code.includes('Musik Fokus')) {
  code = code.replace(
    '{/* SECTION NAVIGASI UTAMA */}\\n      <div className="mb-4 flex flex-col gap-1.5">\\n',
    '{/* SECTION NAVIGASI UTAMA */}\\n      <div className="mb-4 flex flex-col gap-1.5">\\n' + musicButton
  );
  code = code.replace(
    '{/* SECTION NAVIGASI UTAMA */}\n      <div className="mb-4 flex flex-col gap-1.5">\n',
    '{/* SECTION NAVIGASI UTAMA */}\n      <div className="mb-4 flex flex-col gap-1.5">\n' + musicButton
  );
}

// 4. Also add hover UX to all those dropdown buttons
code = code.replaceAll('className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left"', 'className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"');

fs.writeFileSync('src/app/components/landing-page.tsx', code);
