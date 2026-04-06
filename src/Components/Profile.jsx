// import React from 'react';

// export default function Profile(){
//     return(
//      <div className='ml-200 mt-80'>
//           <div className='text-2xl bg-gray-200 w-120 py-10 rounded-2xl px-5 shadow-lg'>
//         <h1 className='underline text-center font-bold text-4xl '>User profile</h1>
//         <p>Name: <br />  Email: <br /> Password: </p>
//        </div>
//      </div>
//     )
// }


import { useLocation } from "react-router-dom";

export default function Profile() {
  const { state } = useLocation();

  return (
    <div className="h-screen flex justify-center items-center">
      <div className="bg-white p-6 shadow rounded">
        <h2>Profile</h2>
        <p>Name: {state?.name}</p>
        <p>Role: {state?.role || "Student"}</p>
      </div>
    </div>
  );
}