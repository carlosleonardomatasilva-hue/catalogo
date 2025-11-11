import React, { useState } from "react";
import { getAutos, addAuto, updateAuto, deleteAuto } from "../services/autoService";

const AutosTable = ({ autos, refreshAutos }) => {
  const [nuevoAuto, setNuevoAuto] = useState({
    marca: "",
    modelo: "",
    anio: "",
    precio: "",
    color: ""
  });

  const handleAdd = () => {
    if (!nuevoAuto.marca || !nuevoAuto.modelo || !nuevoAuto.anio) {
      alert("Por favor completa Marca, Modelo y Año");
      return;
    }

    addAuto({
      ...nuevoAuto,
      anio: Number(nuevoAuto.anio),
      precio: Number(nuevoAuto.precio)
    })
      .then(() => {
        alert("Auto agregado");
        setNuevoAuto({ marca: "", modelo: "", anio: "", precio: "", color: "" });
        refreshAutos();
      })
      .catch(() => alert("Error al agregar el auto"));
  };

  const handleEdit = (auto) => {
    const nuevaMarca = prompt("Nueva marca:", auto.marca);
    const nuevoModelo = prompt("Nuevo modelo:", auto.modelo);
    const nuevoAnio = prompt("Nuevo año:", auto.anio);
    const nuevoPrecio = prompt("Nuevo precio:", auto.precio);
    const nuevoColor = prompt("Nuevo color:", auto.color);

    if (nuevaMarca && nuevoModelo && nuevoAnio && nuevoPrecio && nuevoColor) {
      updateAuto(auto.id, {
        marca: nuevaMarca,
        modelo: nuevoModelo,
        anio: Number(nuevoAnio),
        precio: Number(nuevoPrecio),
        color: nuevoColor
      })
        .then(() => {
          alert("Auto actualizado");
          refreshAutos();
        })
        .catch(() => alert("Error al actualizar"));
    }
  };


  const handleDelete = (id) => {
    if (window.confirm("¿Seguro que deseas eliminar este auto?")) {
      deleteAuto(id)
        .then(() => {
          alert("Auto eliminado");
          refreshAutos();
        })
        .catch(() => alert("Error al eliminar"));
    }
  };

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Marca</th>
          <th>Modelo</th>
          <th>Año</th>
          <th>Precio</th>
          <th>Color</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {autos.map((auto) => (
          <tr key={auto.id}>
            <td>{auto.marca}</td>
            <td>{auto.modelo}</td>
            <td>{auto.anio}</td>
            <td>${auto.precio}</td>
            <td>{auto.color}</td>
            <td>
              <button className="edit" onClick={() => handleEdit(auto)}>Editar</button>
              <button className="delete"onClick={() => handleDelete(auto.id)}>Eliminar</button></td>
          </tr>
        ))}
        <tr>
          <td>
            <input
              value={nuevoAuto.marca}
              onChange={(e) => setNuevoAuto({ ...nuevoAuto, marca: e.target.value })}
              placeholder="Marca"
            />
          </td>
          <td>
            <input
              value={nuevoAuto.modelo}
              onChange={(e) => setNuevoAuto({ ...nuevoAuto, modelo: e.target.value })}
              placeholder="Modelo"
            />
          </td>
          <td>
            <input
              value={nuevoAuto.anio}
              onChange={(e) => setNuevoAuto({ ...nuevoAuto, anio: e.target.value })}
              placeholder="Año"
            />
          </td>
          <td>
            <input
              value={nuevoAuto.precio}
              onChange={(e) => setNuevoAuto({ ...nuevoAuto, precio: e.target.value })}
              placeholder="Precio"
            />
          </td>
          <td>
            <input
              value={nuevoAuto.color}
              onChange={(e) => setNuevoAuto({ ...nuevoAuto, color: e.target.value })}
              placeholder="Color"
            />
          </td>
          <td>
            <button  className="add" onClick={handleAdd}>Añadir</button>
          </td>
        </tr>
      </tbody>
    </table>
  );
};

export default AutosTable;
