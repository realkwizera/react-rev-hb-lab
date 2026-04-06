// import React  from "react";
// import { Link } from "react-router-dom";
// export default function Navbar(){
//     return(
//         <div className="bg-green-600 text-white text-2xl">
//             <ul className="flex gap-7 py-7 justify-end px-10 cursor-pointer">
//                 <Link to="/">Home</Link>
//                 <Link to="#">Services</Link>
//                 <Link to="/profile">Profile</Link>
//                 <Link>About</Link>
//                 <Link to="/login">Login</Link>
                
//             </ul>
//         </div>
//     )
// }


import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="font-bold text-xl">Student Management</h1>
      <div className="space-x-4">
        <Link
          to="/"
          className="hover:bg-blue-500 px-3 py-2 rounded transition"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="hover:bg-blue-500 px-3 py-2 rounded transition"
        >
          Register
        </Link>
        <Link
          to="/dashboard/register"
          className="hover:bg-blue-500 px-3 py-2 rounded transition"
        >
          Dashboard (Register)
        </Link>
        <Link
          to="/dashboard/trainer"
          className="hover:bg-blue-500 px-3 py-2 rounded transition"
        >
          Dashboard (Trainer)
        </Link>
        <Link
          to="/students"
          className="hover:bg-blue-500 px-3 py-2 rounded transition"
        >
          Students
        </Link>
        <Link
          to="/attendance"
          className="hover:bg-blue-500 px-3 py-2 rounded transition"
        >
          Attendance
        </Link>
      </div>
    </nav>
  );
}