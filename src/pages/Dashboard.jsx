import { useParams, Link } from "react-router-dom";
import Navbar from "../Components/Navbar";

export default function Dashboard() {
  const { role } = useParams();

  return (
    <div>

      <div className="p-6">
        <h2 className="text-2xl mb-6">Dashboard ({role})</h2>

        {role === "register" && (
          <div className="space-x-4">
            <Link to="/register" className="bg-green-500 text-white p-3 rounded">
              Register Student
            </Link>
            <Link to="/students" className="bg-blue-500 text-white p-3 rounded">
              View Students
            </Link>
          </div>
        )}

        {role === "trainer" && (
          <div className="space-x-4">
            <Link to="/attendance" className="bg-purple-500 text-white p-3 rounded">
              Take Attendance
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}