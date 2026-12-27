import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { App, type PageName } from "./App.tsx";

export const render = (page: PageName) => renderToString(<StrictMode><App page={page} /></StrictMode>);
