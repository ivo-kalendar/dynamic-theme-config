import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import GlobalState from "./system/utils/context/GlobalState";
import App from "./App";
import "./index.css";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Root element not found");

createRoot(rootElement).render(
    <StrictMode>
        <GlobalState>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </GlobalState>
    </StrictMode>
);