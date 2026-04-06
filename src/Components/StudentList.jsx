import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export default function Attendance() {
  const { attendance } = useContext(AppContext);

  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h3 className="text-xl font-semibold mb-4">Attendance Records</h3>

      {attendance.length === 0 ? (
        <p className="text-gray-500">No attendance yet</p>
      ) : (
        attendance.map((a, i) => (
          <div key={i} className="border-b py-2">
            {a.name} - {new Date(a.date).toLocaleString()}
          </div>
        ))
      )}
    </div>
  );
}