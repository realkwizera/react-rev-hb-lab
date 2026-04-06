import React, { useState } from "react";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!formData.name || !formData.email || !formData.password || !formData.role) {
      alert("Please fill all fields");
      return;
    }

    console.log("Registered Student:", formData);
    alert(`Student ${formData.name} registered successfully!`);

    // Reset form
    setFormData({ name: "", email: "", password: "", role: "" });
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

        {/* Name */}
        <div className="mb-4">
          <label className="block mb-1 text-gray-600">Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter student full name"
            value={formData.name}
            onChange={handleChange}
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
            value={formData.email}
            onChange={handleChange}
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
            value={formData.password}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            required
          />
        </div>

        {/* Role */}
        <div className="mb-6">
          <label className="block mb-1 text-gray-600">Role</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:ring-2 focus:ring-green-400 outline-none"
            required
          >
            <option value="">Select role</option>
            <option value="student">Student</option>
            <option value="trainer">Trainer</option>
          </select>
        </div>

        {/* Button */}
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