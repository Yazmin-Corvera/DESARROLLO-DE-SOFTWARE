//import ErrorBoundary from "./components/ErrorBoundary";
//sacar lo de arriba, es solo para prueba

import "./App.css";
import React from "react";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Menu } from "./components/Menu";
import { Footer } from "./components/Footer";
import { Inicio } from "./components/Inicio";
import { Categorias } from "./components/Categorias";
import { Articulos } from "./components/articulos/Articulos";
import { ModalDialog } from "./components/ModalDialog";
import { Usuarios } from "./components/Usuarios";
import { RequireAuth } from "./components/RequiereAuth";
import { Login } from "./components/login/Login";

//importando el componente "contacto"
import Contacto from "./components/Contacto";

function App() {
  return (
      <BrowserRouter>
        <ModalDialog />
        <Menu />
        <div className="divBody">
          <Routes>
            <Route path="/inicio" element={<Inicio />} />
            <Route path="/categorias" element={<Categorias />} />
            <Route path="/articulos" element={<Articulos />} />
            <Route path="/contactos" element={<Contacto />} />
            <Route
              path="/usuarios"
              element={
                <RequireAuth>
                  <Usuarios />
                </RequireAuth>
              }
            />
            <Route path="/login/:componentFrom" element={<Login />} />
            <Route path="*" element={<Navigate to="/inicio" replace />} />
          </Routes>
        </div>
        <Footer />
      </BrowserRouter>

  ); 
}
export default App;
