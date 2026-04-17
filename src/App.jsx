// import React  from "react";
// import Navbar from "./Components/Navbar";
// import Login from "./Components/Login"
// import Profile from "./Components/Profile"
// import Home from "./Components/Home"
// import { BrowserRouter ,Routes ,Route  } from "react-router-dom";

// export default function App(){
//   return(
//   <>
//   <BrowserRouter>
//   <Navbar/>
//     <Routes>
//       <Route path="/" element={<Home/>}/>
//       <Route path="/login" element={<Login/>}/>
//       <Route path="/Profile" element={<Profile/>}/>
//     </Routes>
//   </BrowserRouter>
//   </>
//   )
// }


import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Attendance from "./pages/Attendance";

export default function App() {
  return (
    <BrowserRouter>
      {/* <Navbar /> */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard/:role" element={<Dashboard />} />
        <Route path="/students" element={<Students />} />
        <Route path="/attendance" element={<Attendance />} />
      </Routes>
    </BrowserRouter>
  );
}