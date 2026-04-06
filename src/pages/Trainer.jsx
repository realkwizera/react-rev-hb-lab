import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import Navbar from "../Components/Navbar";

export default function Trainer() {
  const { students, attendance, setAttendance } = useContext(AppContext);

  const markAttendance = (student) => {
    setAttendance([...attendance, { ...student, date: new Date() }]);
  };

  return (
    <div className="flex">
      <Navbar />

      <div className="ml-64 p-6 w-full bg-gray-100 min-h-screen">
        <h2 className="text-2xl mb-5">Trainer Dashboard</h2>

        <div className="bg-white p-4 rounded shadow mb-5">
          <h3>Students</h3>

          {students.length === 0 ? (
            <p>No students</p>
          ) : (
            students.map((s) => (
              <div key={s.id} className="flex justify-between border-b py-2">
                <span>{s.name}</span>
                <button onClick={() => markAttendance(s)} className="bg-green-500 text-white px-2 rounded">
                  Present
                </button>
              </div>
            ))
          )}
        </div>

        <div className="bg-white p-4 rounded shadow">
          <h3>Attendance</h3>

          {attendance.map((a, i) => (
            <div key={i}>{a.name} - {new Date(a.date).toLocaleString()}</div>
          ))}
        </div>
      </div>
    </div>
  );
}