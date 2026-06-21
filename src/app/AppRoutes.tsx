import { Routes, Route } from "react-router";
import App from "./App";
import EcoSortLanding from "./ecosort/routes/index";
import EcoSortPlay from "./ecosort/routes/play";
import EcoSortPanduan from "./ecosort/routes/panduan";
import EcoSortSkor from "./ecosort/routes/skor";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Existing WEBSWAP App route is now under /webswap or just keep it at / if they want the game at /ecosort */}
      <Route path="/" element={<App />} />
      <Route path="/ecosort" element={<EcoSortLanding />} />
      <Route path="/ecosort/play" element={<EcoSortPlay />} />
      <Route path="/ecosort/panduan" element={<EcoSortPanduan />} />
      <Route path="/ecosort/skor" element={<EcoSortSkor />} />
    </Routes>
  );
}
