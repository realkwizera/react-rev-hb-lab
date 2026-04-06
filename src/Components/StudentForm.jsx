import { useState } from "react";

export default function StudentForm({ onAdd }) {
  const [name, setName] = useState("");

  return (
    <div className="bg-white p-5 rounded-xl shadow mb-6">
      <input
        type="text"
        placeholder="Enter student name"
        className="border p-2 rounded w-full mb-3"
        onChange={(e) => setName(e.target.value)}
      />

      <button
        onClick={() => {
          if (!name) return;
          onAdd(name);
          setName("");
        }}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Add Student
      </button>
    </div>
  );
}