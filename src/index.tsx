import React from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "./gta-vi-theme.css";
import App from "./App";

const el = document.getElementById("root");
if (!el) throw new Error("Root element #root not found");

createRoot(el).render(<App />);
