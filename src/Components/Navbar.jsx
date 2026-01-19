// import { Link } from "react-router-dom";

// export default function Navbar() {
//   return (
//     <nav>
//       <Link to="/dashboard">Home</Link>
//       <Link to="/add">Add Product</Link>
//       <Link to="/update-user">Update Profile</Link>
//       <Link to="/logout">Logout</Link>
//     </nav>
//   );
// }
export default function Navbar({ setPage, logout }) {
  return (
    <nav>
      <button onClick={() => setPage("home")}>Home</button>
      <button onClick={() => setPage("add")}>Add Product</button>
      <button onClick={() => setPage("updateUser")}>Update User</button>
      <button onClick={logout}>Logout</button>
    </nav>
  );
}


