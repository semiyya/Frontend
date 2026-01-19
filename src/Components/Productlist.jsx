import { useEffect, useState } from "react";
import axios from "axios";

export default function ProductList({ setPage, setEditId }) {
  const [list, setList] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_API_URL}api/getdata`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setList(res.data));
  }, []);

  const del = async (id) => {
    await axios.delete(
      `${import.meta.env.VITE_API_URL}api/deleteOne/${id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setList(list.filter(i => i._id !== id));
  };

  return (
    <div className="product-container">
      <h2>My Products</h2>
      {list.map(i => (
        <div key={i._id} className="card">
          <h4>{i.name}</h4>
          <p>{i.phone}</p>
          <button onClick={() => {setEditId(i._id);setPage("edit");}}>Edit</button>
          <button onClick={() => del(i._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
