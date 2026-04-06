import Navbar from "../Components/Navbar";
import { useState } from "react";

export default function Attendance() {
  const [students, setStudents] = useState([
    { id: 1, name: "John", present: false },
    { id: 2, name: "Alice", present: false }
  ]);

  const toggleAttendance = (id) => {
    setStudents(students.map(s =>
      s.id === id ? { ...s, present: !s.present } : s
    ));
  };

  return (
    <div>
      <div className="p-6">
        <h2 className="text-xl mb-4">Attendance</h2>

        {students.map((s) => (
          <div key={s.id} className="flex justify-between p-3 border mb-2">
            <span>{s.name}</span>
            <button
              onClick={() => toggleAttendance(s.id)}
              className={`px-4 py-1 rounded ${
                s.present ? "bg-green-500" : "bg-gray-400"
              } text-white`}
            >
              {s.present ? "Present" : "Absent"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}