import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// Fix mobile 100vh issues by exposing a dynamic --vh CSS variable.
// Use in CSS as: min-height: calc(var(--vh, 1vh) * 100);
function setVh() {
	if (typeof window === "undefined") return;
	const vh = window.innerHeight * 0.01;
	document.documentElement.style.setProperty("--vh", `${vh}px`);
}

setVh();
window.addEventListener("resize", setVh);

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);