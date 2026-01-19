// import React from 'react'
// import {useState} from 'react'
// import axios from 'axios'

// function AddData() {
//        const [formdata,setformdata]=useState({
//          name:'',
//          phone:'',
//         image:''
//     })

//     const convertBase64=(file)=>{//converBase is used to read the image file
//         return new Promise((resolve,reject)=>{
//             const fileReader=new FileReader()
//             fileReader.readAsDataURL(file)
//             fileReader.onload = () => {
//                 resolve(fileReader.result)
//             };
//             fileReader.onerror=(error)=>{
//                 reject(error)
//             };

//         })
//     };

    
//     const handleChange=async(e)=>{
//         if(e.target.name==="image")
//         {
//             const file=e.target.files[0];
              
//             const base64=await convertBase64(file);

        
//         setformdata({...formdata,[e.target.name]:base64 })
//     }
//     else{
//         setformdata({...formdata,[e.target.name]:e.target.value})
//     }
// }


//     const handleSubmit=async(e)=>{
    
//             e.preventDefault()
    
//             try {
//                 const token=localStorage.getItem('token')

//                 console.log(token);
                
//                 if(!token)
//                 {
//                     alert("Authentication failed")
                    
//                     return
//                 }
//                 const res= await axios.post(`${import.meta.env.VITE_API_URL}api/addData`,formdata,{
//                     headers:{
//                         Authorization: `Bearer ${token}`
//                     }
//                 })
//                 console.log(res);
    
//                 if(res.status===201)
//                 {
//                     alert("data added successfully")
                    
//                 }
//                 else{
//                     alert("data addition failed")
//                 }
                
                
//             } catch (error) {
//                 alert("error adding data",error);
                
                
//             }
//         }



//   return (
//     <div>
        
//         <form onSubmit={handleSubmit}>
//                 <h2>Add Data</h2>
//                 <input type="text"  name="name" value={formdata.name} placeholder='Enter your name' onChange={handleChange}/>
//                 <input type="number"  name="phone" value={formdata.phone} placeholder='Enter your number' onChange={handleChange}/>
//                 <input type="file" name="image" onChange={handleChange}/>
//                <button type="submit">Submit</button>
//             </form>
//      </div>
//   )
// }

// export default AddData
import { useState } from "react";
import axios from "axios";

export default function AddProduct({ setPage }) {
  const [data, setData] = useState({ name: "", phone: "" });
  const token = localStorage.getItem("token");

  const submit = async (e) => {
    e.preventDefault();
    await axios.post(
      `${import.meta.env.VITE_API_URL}api/adddata`,
      data,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    alert("Product added");
    setPage("home");
  };

  return (
    <form onSubmit={submit}>
      <h2>Add Product</h2>
      <input placeholder="Name" onChange={(e)=>setData({...data,name:e.target.value})}/>
      <input placeholder="Phone" onChange={(e)=>setData({...data,phone:e.target.value})}/>
       <input type="file" name="image" onChange={handleChange}/>
      <button>Add</button>
    </form>
  );
}
