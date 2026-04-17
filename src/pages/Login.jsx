import { data, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-200">
      <div className="bg-white p-8 rounded-xl shadow w-96">
        <h2 className="text-2xl mb-4 text-center">Login</h2>        
        <div>
          <div>
            <label>Email:</label>
            <input type="email" name="email" value={email}
              className="w-full p-3 border border-gray-300 mb-4"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label>Password:</label>
            <input type="password" name="password" value={password}
              className="w-full p-3 border border-gray-300 mb-4"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>


        <button className="bg-blue-600 text-white w-full py-3 cursor-pointer rounded">
          Login
        </button>
        <div className="mt-3 text-blue-400">
        <a href="/register"> Create an account</a>
      </div>
      </div>
      
    </div>
  );
}