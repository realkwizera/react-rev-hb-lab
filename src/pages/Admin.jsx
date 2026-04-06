import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import Navbar from "../Components/Navbar";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const { users, setUsers } = useContext(AppContext);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const addUser = () => {
    const newUser = { id: Date.now(), name, role };
    setUsers([...users, newUser]);
    navigate("/profile", { state: newUser });
  };

  return (
    <div className="flex">
      <Navbar />

      <div className="ml-64 p-6 w-full">
        <input onChange={(e) => setName(e.target.value)} placeholder="Name" className="border p-2" />
        <select onChange={(e) => setRole(e.target.value)} className="border p-2 ml-2">
          <option>Role</option>
          <option value="trainer">Trainer</option>
          <option value="register">Register</option>
        </select>

        <button onClick={addUser} className="bg-green-500 text-white p-2 ml-2">Add</button>

        {users.map((u) => (
          <div key={u.id}>{u.name} - {u.role}</div>
        ))}
      </div>
    </div>
  );
}