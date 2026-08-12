import React, { useCallback } from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import Particles, {
  ParticlesProvider,
} from "@tsparticles/react";

import { loadSlim } from "@tsparticles/slim";

import "./index.css";

function Root() {
  const particlesInit = useCallback(async (engine) => {
    await loadSlim(engine);
  }, []);

  return (
    <ParticlesProvider
      init={particlesInit}
    >
      <App />
    </ParticlesProvider>
  );
}

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);