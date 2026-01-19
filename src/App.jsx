// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import  AddUser from "./Components/AddUser.jsx"
// // import Login from "./Components/Login.jsx"
// import Home from "./Components/Home.jsx"
// import Login from "./Components/Login.jsx";
// import Adddata from "./Components/Adddata.jsx";
// import './App.css'
// // import Logout from "./Components/Logout.jsx";

// // import './App.css';
// function App() {
  

//   return (
//     <>

//     {/* <BrowserRouter> */}
//       {/* <Routes> */}
//          {/* <Route path="/" element={<AddUser />} /> */}
//       {/* <Route path="/Login" element={<Login />} /> */}
//       {/* <Route path="/Home" element={<Home />} /> */}
//       {/* </Routes> */}
//     {/* </BrowserRouter> */}
//   <div className="pages">
//     <AddUser/><br />
//     <Login/><br />
//     <Adddata/>
//     {/* <Logout/> */}
//     </div>





//     </>
//   )
// }

// export default App
 
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Register from "./Components/AddUser";
// import Login from "./Components/Login";
// import Home from "./Components/Home";
// import AddProduct from "./Components/Adddata";
// import EditProduct from "./Components/Editproduct";
// import UpdateUser from "./Components/Updateuser";
// import Logout from "./Components/Logout";

// export default function App() {
//   return (
//     // <BrowserRouter>
//     //   <Routes>
//     //     <Route path="/" element={<Login />} />
//     //     <Route path="/register" element={<Register />} />
//     //     <Route path="/dashboard" element={<Home />} />
//     //     <Route path="/add" element={<AddProduct />} />
//     //     <Route path="/edit/:id" element={<EditProduct />} />
//     //     <Route path="/update-user" element={<UpdateUser />} />
//     //     <Route path="/logout" element={<Logout />} />
//     //   </Routes>
//     // </BrowserRouter>
//     <>
//     <Login />
//     <Register />
//     <Home />
//     <AddProduct />
//     <EditProduct />
//     <UpdateUser />
//     <Logout />
//     </>
//   );
// }
import { useState } from "react";
import Navbar from "./Components/Navbar";
import Register from "./Components/AddUser";
import Login from "./Components/Login";
import AddProduct from "./Components/Adddata";
import ProductList from "./Components/Productlist";
import EditProduct from "./Components/Editproduct";
import UpdateUser from "./Components/Updateuser";

export default function App() {
  const [page, setPage] = useState("login");
  const [editId, setEditId] = useState(null);

  const logout = () => {
    localStorage.removeItem("token");
    setPage("login");
  };

  return (
    <>
      {page !== "login" && page !== "register" && (
        <Navbar setPage={setPage} logout={logout} />
      )}

      {page === "register" && <Register setPage={setPage} />}
      {page === "login" && <Login setPage={setPage} />}
      {page === "home" && (
        <ProductList setPage={setPage} setEditId={setEditId} />
      )}
      {page === "add" && <AddProduct setPage={setPage} />}
      {page === "edit" && (
        <EditProduct editId={editId} setPage={setPage} />
      )}
      {page === "updateUser" && <UpdateUser />}
    </>
  );
}

