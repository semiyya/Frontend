// import  React from 'react'
// import {useState} from 'react'
// import axios from 'axios'
// // import {useNavigate} from 'react-router-dom'

// export default function AddUser()


// {
//     // const navigate= useNavigate()
//     const [formdata,setformdata]=useState({
//         name:'',
//         email:'',
//         pass:'',
//         cpass:''
//     })
//     const handlechange=(e)=>{
//         setformdata({
//             ...formdata,[e.target.name]:e.target.value
//         })
//     }
//     const handlesubmit=async (e)=>{

//         e.preventDefault()//for clear datas 

//         try {
//             const res= await axios.post(`${import.meta.env.VITE_API_URL}api/adduser`,formdata)
//             console.log(res);

//             if(res.status==201)
//             {
//                 alert("data added successfully")
//                 // navigate("/Login")
//             }
//             else{
//                 alert("data added failed")
//             }
            
            
//         } catch (error) {
//             console.log(error);
            
            
//         }
//     }

//     return (
//         <div>
//             <form onSubmit={handlesubmit}>
//                 <h2>User Registration</h2>
//                 <input type="text"  name='name' value={formdata.name} placeholder='enter your name' onChange={handlechange}/>
//                 <input type="email"  name='email' value={formdata.email} placeholder='enter your email' onChange={handlechange}/>
//                 <input type="password"  name='pass' value={formdata.pass} placeholder='enter your password' onChange={handlechange}/>
//                 <input type="password"  name='cpass' value={formdata.cpass} placeholder='enter your confirm password' onChange={handlechange}/>
//                 <button type="submit">submit</button>
//             </form>
//         </div>
//     )
// }

// import React, { useState } from "react";
// import axios from "axios";

// export default function Register() {
//   const [form, setForm] = useState({ name: "", email: "", pass: "", cpass: "" });

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post(`${import.meta.env.VITE_API_URL}api/adduser`, form);
//       if (res.status === 201) alert("Registered successfully!");
//       else alert("Registration failed");
//     } catch (err) {
//       console.log(err);
//       alert("Error registering user");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2>User Registration</h2>
//       <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
//       <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
//       <input type="password" name="pass" placeholder="Password" value={form.pass} onChange={handleChange} />
//       <input type="password" name="cpass" placeholder="Confirm Password" value={form.cpass} onChange={handleChange} />
//       <button type="submit">Register</button>
//     </form>
//   );
// }

import { useState } from "react";
import axios from "axios";

export default function Register({ setPage }) {
  const [data, setData] = useState({
    name: "",
    email: "",
    pass: "",
    cpass: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(
      `${import.meta.env.VITE_API_URL}api/adduser`,
      data
    );
    alert("Registered successfully");
    setPage("login");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input placeholder="Name" onChange={(e)=>setData({...data,name:e.target.value})}/>
      <input placeholder="Email" onChange={(e)=>setData({...data,email:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={(e)=>setData({...data,pass:e.target.value})}/>
      <input type="password" placeholder="Confirm Password" onChange={(e)=>setData({...data,cpass:e.target.value})}/>
      <button>Register</button>
      <p onClick={() => setPage("login")}>Already have account?</p>
    </form>
  );
}

