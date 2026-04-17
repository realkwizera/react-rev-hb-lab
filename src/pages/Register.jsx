import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState(null);
  const [email, setEmail] = useState(null);
  const [password, setPassword] = useState(null);
  const [role, setRole] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null)
  const navigate = useNavigate();


  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!name || !email || !password || !role) {
      setError("Please fill all fields");
      return;
    }

    try {
      const response = axios.post("http://localhost:5000/add-user", {
        name: name,
        email: email,
        password: password,
        role: role
      })

      console.log(response)

      if (response.status === 201) {
        setSuccess(response.data.message);
        setEmail("");
        setName("");
        setPassword("");
        setRole("")
        setTimeout(() => {
          navigate("/login");
        }, 3000);
      }

    } catch (error) {
      setError(error.response.data.message);
      console.error(error);
    }

  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-green-100 to-blue-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-700">
          Register Student
        </h2>

        {error && (<p className="bg-red-500 text-white p-2 px-3 border border-red-600 rounded-md">{error}</p>)}
        {success && (<p className="bg-green-500 text-white p-2 px-3 border border-green-600 rounded-md">{success}</p>)}
        <div className="mb-4">
          <label className="block mb-1 text-gray-600">Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter student full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            required
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block mb-1 text-gray-600">Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="example@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            required
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block mb-1 text-gray-600">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Enter secure password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            required
          />
        </div>

        {/* Role */}
        <div className="mb-6">
          <label className="block mb-1 text-gray-600">Role</label>
          <select
            name="role"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            required
          >
            <option value="">Select role</option>
            <option value="principal">Principal</option>
            <option value="trainer">Trainer</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition duration-300"
        >
          Register
        </button>
      </form>
    </div>
  );
}