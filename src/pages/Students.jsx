import Navbar from "../Components/Navbar";
import { useState } from "react";

export default function Students() {
  const [students, setStudents] = useState([
    { id: 1, name: "John", email: "john@gmail.com" },
    { id: 2, name: "Alice", email: "alice@gmail.com" }
  ]);

  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  return (
    <div>
      <div className="p-6">
        <h2 className="text-xl mb-4">Students List</h2>

        <table className="w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr key={s.id} className="text-center border-t">
                <td>{s.name}</td>
                <td>{s.email}</td>
                <td>
                  <button
                    onClick={() => deleteStudent(s.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}