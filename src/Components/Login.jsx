
// import react from 'react'
// import React, { useState } from 'react'
// // import { useNavigate } from 'react-router-dom'
// import axios from 'axios'

// function Login() {

//     // const navigate=useNavigate()

//     const [formdata,setFormdata] = useState({

//         email :'',
//         pass :''
//     } )
    

//     const handlechange = (e)=>{
//         setFormdata({
//             ...formdata,[e.target.name]:e.target.value
//         })
//     }

//     const handlelogin = async(e) =>{
//         e.preventDefault()
//       try{

//         const res= await axios.post(`${import.meta.env.VITE_API_URL}api/login`,formdata)
//         console.log(res);
//         if(res.status==200){
//           localStorage.setItem("token",res.data.token)
//             alert('logined successfully')

//             // navigate('/home')
//         }
//         else{
//           alert("login error")
//         }

//       }catch(error){
//         alert("login error")
//       }

//     }
//   return (
//     <div>

    

//     <form onSubmit={handlelogin}>
//         <h2>Login</h2>
//         <input type="email" name='email' value={formdata.email} placeholder='enter email' onChange={handlechange}/>
//         <input type="password" name='pass' value={formdata.pass}  placeholder='enter password' onChange={handlechange}/>
//     <button type='submit'>Login</button>
//     </form>
//     </div>
//   )
// }

// export default Login


import { useState } from "react";
import axios from "axios";

export default function Login({ setPage }) {
  const [data, setData] = useState({ email: "", pass: "" });

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await axios.post(
      `${import.meta.env.VITE_API_URL}api/login`,
      data
    );
    localStorage.setItem("token", res.data.token);
    setPage("home");
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      <input placeholder="Email" onChange={(e)=>setData({...data,email:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={(e)=>setData({...data,pass:e.target.value})}/>
      <button>Login</button>
      <p onClick={() => setPage("register")}>Create account</p>
    </form>
  );
}
