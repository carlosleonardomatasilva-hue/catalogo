import axios from "axios";

const url = "http://localhost:3001/autos";

export const getAutos = () => axios.get(url);

export const addAuto = (auto) => axios.post(url, auto);

export const updateAuto = (id, data) => axios.patch(`${url}/${id}`, data);

export const deleteAuto = (id) => axios.delete(`${url}/${id}`);

export default {getAutos, addAuto, updateAuto, deleteAuto}