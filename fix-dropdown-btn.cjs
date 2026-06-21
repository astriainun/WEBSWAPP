const fs = require('fs');
let code = fs.readFileSync('src/app/components/landing-page.tsx', 'utf-8');

const t = `       {/* SECTION NAVIGASI UTAMA */}\n       <div className="mb-4 flex flex-col gap-1.5">\n        <button\n         onClick={() => { setOpen(false); setShowThemePicker(true); }}`;

const btn = `       {/* SECTION NAVIGASI UTAMA */}\n       <div className="mb-4 flex flex-col gap-1.5">\n        <button\n         onClick={() => { setOpen(false); setShowMusic(true); }}\n         className="flex items-center gap-3 px-3 py-2.5 rounded-xl block transition-all border text-left hover:scale-[1.02] hover:bg-white/5 active:scale-95"\n         style={{ background: "rgba(255,255,255,0.02)", borderColor: "transparent", color: theme.dropdownItemColor, fontSize: 13, fontWeight: 600 }}\n        >\n         <div className="w-8 h-8 flex-shrink-0 rounded-lg flex items-center justify-center shadow-sm" style={{ background: "linear-gradient(135deg, #a855f7 0%, #7e22ce 100%)", color: "white" }}>\n          <Music size={15} />\n         </div>\n         <div className="flex-1 truncate">Musik Fokus</div>\n        </button>\n        <button\n         onClick={() => { setOpen(false); setShowThemePicker(true); }}`;

code = code.replace(t, btn);
fs.writeFileSync('src/app/components/landing-page.tsx', code);
