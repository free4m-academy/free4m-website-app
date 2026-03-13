import React, { useEffect } from "react";
// @ts-ignore
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CertificatePage from "./pages/CertificatePage";
import { Background } from "./components/Background";

export default function App() {
  useEffect(() => {
    document.body.classList.add("dark-mode");
  }, []);

  return (
    <>
      <Background />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/certificates/:id" element={<CertificatePage />} />
      </Routes>
    </>
  );
}
