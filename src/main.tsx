import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;
const app = <StrictMode><App /></StrictMode>;
// The built page is prerendered; the development page is not
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
