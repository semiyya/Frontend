// import { useState } from "react";
import axios from "axios";

export default function UpdateUser() {
  const [data, setData] = useState({ name: "", email: "" });
  const token = localStorage.getItem("token");

  const submit = async (e) => {
    e.preventDefault();
    await axios.put(
      `${import.meta.env.VITE_API_URL}api/updateData`,
      data,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    alert("User updated");
  };

  return (
    <form onSubmit={submit}>
      <h2>Update User</h2>
      <input placeholder="Name" onChange={(e)=>setData({...data,name:e.target.value})}/>
      <input placeholder="Email" onChange={(e)=>setData({...data,email:e.target.value})}/>
      <button>Update</button>
    </form>
  );
}
