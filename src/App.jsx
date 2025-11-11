import React, { useState, useEffect } from "react";
import { getAutos, addAuto, updateAuto, deleteAuto } from "./services/autoService";
import AutosTable from "./components/AutosTable";
import "./index.css";

const App = () => {
  const [autos, setAutos] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  const refreshAutos = () => {
    getAutos().then((res) => setAutos(res.data));
  };

  useEffect(() => {
    refreshAutos();
  }, []);

   const autosFiltrados = autos.filter(
    (auto) =>
      auto.marca.toLowerCase().includes(busqueda.toLowerCase()) ||
      auto.modelo.toLowerCase().includes(busqueda.toLowerCase()) ||
      auto.color.toLowerCase().includes(busqueda.toLowerCase())
    );

  return (
    <div className="catalogo">
      <h1>Catálogo de Autos</h1>
      <input  className= "filter"type="text" placeholder="Buscar por marca, modelo o color..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)}/>
      <AutosTable autos={autosFiltrados} refreshAutos={refreshAutos}/>
    </div>
  );
};

export default App;
