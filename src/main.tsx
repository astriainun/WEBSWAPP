
  import { createRoot } from "react-dom/client";
  import { BrowserRouter } from "react-router";
  import AppRoutes from "./app/AppRoutes.tsx";
  import "./styles/index.css";
  import { testConnection } from "./lib/firebase/firebase";

  testConnection();
  createRoot(document.getElementById("root")!).render(
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
  