// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import Navbar from "./Navbar";
// import Card from "./Productcard";

// export default function Home() {
//   const [products, setProducts] = useState([]);
//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     if (!token) return;
//     const userId = JSON.parse(atob(token.split(".")[1])).UserID;

//     axios.get(`${import.meta.env.VITE_API_URL}api/getdata`, {
//       headers: { Authorization: `Bearer ${token}` },
//     })
//       .then(res => setProducts(res.data.filter(p => p.user_id === userId)))
//       .catch(err => console.log(err));
//   }, []);

//   // 🔹 Delete product
//   const deleteProduct = async (id) => {
//     try {
//       const confirmDelete = window.confirm("Are you sure you want to delete this product?");
//       if (!confirmDelete) return;

//       await axios.delete(`${import.meta.env.VITE_API_URL}api/deleteOne/${id}`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//       setProducts(products.filter(p => p._id !== id));
//       alert("Product deleted successfully!");
//     } catch (err) {
//       console.log(err);
//       alert("Error deleting product");
//     }
//   };

//   return (
//     <>
//       <Navbar />
//       <div style={{ padding: "20px" }}>
//         <h1>Welcome to Your Dashboard</h1>
//         <div className="home-buttons">
//           <button onClick={() => window.location.href = "/add"}>Add Product</button>
//           <button onClick={() => window.location.href = "/update-user"}>Update Profile</button>
//         </div>
//         <h2 style={{ marginTop: "20px" }}>My Products ({products.length})</h2>
//         {products.map(p => (
//           <Card
//             key={p._id}
//             product={p}
//             onEdit={() => window.location.href = `/edit/${p._id}`}
//             onDelete={() => deleteProduct(p._id)}
//           />
//         ))}
//       </div>
//     </>
//   );
// }



