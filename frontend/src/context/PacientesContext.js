import { createContext, useContext, useState, useEffect } from "react";
import { pacientesIniciales } from "../services/fakeApi";

const PacientesContext = createContext(null);

export function PacientesProvider({ children }) {
  const [pacientes, setPacientes] = useState([]);

  useEffect(() => {
    setPacientes([...pacientesIniciales]);
  }, []);

  const value = { pacientes, setPacientes };
  return (
    <PacientesContext.Provider value={value}>
      {children}
    </PacientesContext.Provider>
  );
}

export function usePacientes() {
  const ctx = useContext(PacientesContext);
  if (!ctx) throw new Error("usePacientes debe usarse dentro de PacientesProvider");
  return ctx;
}
