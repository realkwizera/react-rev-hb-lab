// import React from "react";
// import { useState } from "react";
// export default function Login(){
//     const [email,setEmail] = useState("");
//     const [password,setPassword]=useState("");
//     const [submit,setSubmit]=useState("");

//     const handleSubmit=()=>{
//         setSubmit("Successfully");
//     }

//     return(
//        <div className="bg-gray-200 min-h-screen flex items-center justify-center">
//         <form action="" className="bg-white p-8 py-12 rounded-2xl shadow-lg w-130">
            
//             <h2 className="text-2xl mb-3 text-center font-bold">Login</h2>
//             <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" className="border p-3 rounded-lg w-full mb-5"/>
//             <input type="pasword" value={password} placeholder="Password" className="border rounded-lg p-3 w-full mb-5" />
//             <button type="submit" onSubmit={()=>handleSubmit('The email is'+email)} className="border p-3 w-40 rounded-lg bg-green-600 text-white cursor-pointer text-xl">Send</button>  <span className="text-xl">I don't have account!</span> <a href="#" className="text-green-600 ml-5 text-xl">Register</a>
//         </form>
//         </div>
//     )
// }



import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!role) return alert("Select role");
    navigate(`/dashboard/${role}`);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-200">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow w-96">
        <h2 className="text-2xl mb-4 text-center">Login</h2>

        <select
          className="w-full p-3 border mb-4"
          onChange={(e) => setRole(e.target.value)}
          required
        >
          <option value="">Select Role</option>
          <option value="register">Register</option>
          <option value="trainer">Trainer</option>
        </select>

        <button className="bg-blue-600 text-white w-full py-3 rounded">
          Enter
        </button>
      </form>
    </div>
  );
}