import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App, type PageName } from "./App.tsx";
import "./index.css";

const root = document.getElementById("root")!;
// Built pages say which one they are; the development server has only one
const pages: Record<string, PageName> = { "/": "home", "/download": "download" };
const page = root.dataset.page === undefined ? pages[location.pathname] ?? null : (root.dataset.page || null) as PageName;
const app = <StrictMode><App page={page} /></StrictMode>;
// The built page is prerendered; the development page is not
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
