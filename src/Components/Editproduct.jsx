// 
import { useState } from "react";
import axios from "axios";

export default function EditProduct({ editId, setPage }) {
  const [data, setData] = useState({ name: "", phone: "",image:"" });
  const token = localStorage.getItem("token");

  const update = async (e) => {
    e.preventDefault();
    await axios.put(
      `${import.meta.env.VITE_API_URL}api/updateProductData/${editId}`,
      data,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    alert("Updated");
    setPage("home");
  };

  return (
    <form onSubmit={update}>
      <h2>Edit Product</h2>
      <input placeholder="Name" onChange={(e)=>setData({...data,name:e.target.value})}/>
      <input placeholder="Phone" onChange={(e)=>setData({...data,phone:e.target.value})}/>
      <input placeholder="image" onChange={(e)=>setData({...data,image:e.target.value})}/>
      <button>Update</button>
    </form>
  );
}
