import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { PacientesProvider } from "./context/PacientesContext";
import Navbar from "./components/Navbar";
import Pacientes from "./pages/Pacientes";
import Agenda from "./pages/Agenda";
import "./styles/app.css";

function App() {
  return (
    <BrowserRouter>
      <PacientesProvider>
        <div className="app-container">
          <Navbar />
          <main className="app-content">
            <Routes>
            <Route path="/" element={<Navigate to="/pacientes" replace />} />
            <Route path="/pacientes" element={<Pacientes />} />
            <Route path="/agenda" element={<Agenda />} />
            </Routes>
          </main>
        </div>
      </PacientesProvider>
    </BrowserRouter>
  );
}

export default App;
