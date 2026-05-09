import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import Sidebar from "../components/Sidebar";
import API from "../api/axios";

const Dashboard = () => {
  const { user } = useAuth();
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaves = async () => {
      try {
        if (user?.role === "employee") {
          const { data } = await API.get("/leaves/my");
          setLeaves(data);
        } else {
          const { data } = await API.get("/leaves/all");
          setLeaves(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaves();
  }, [user]);

  const pending = leaves.filter((l) => l.status === "pending").length;
  const approved = leaves.filter((l) => l.status === "approved").length;
  const rejected = leaves.filter((l) => l.status === "rejected").length;

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 p-8 w-full min-h-screen bg-gray-50">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">
          Welcome, {user?.name}! 👋
        </h1>
        <p className="text-gray-500 mb-8 capitalize">Role: {user?.role} | Department: {user?.department}</p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow p-6 border-l-4 border-blue-500">
            <p className="text-gray-500 text-sm">Total Leaves</p>
            <h2 className="text-3xl font-bold text-blue-900">{leaves.length}</h2>
          </div>
          <div className="bg-white rounded-xl shadow p-6 border-l-4 border-yellow-500">
            <p className="text-gray-500 text-sm">Pending</p>
            <h2 className="text-3xl font-bold text-yellow-600">{pending}</h2>
          </div>
          <div className="bg-white rounded-xl shadow p-6 border-l-4 border-green-500">
            <p className="text-gray-500 text-sm">Approved</p>
            <h2 className="text-3xl font-bold text-green-600">{approved}</h2>
          </div>
          <div className="bg-white rounded-xl shadow p-6 border-l-4 border-red-500">
            <p className="text-gray-500 text-sm">Rejected</p>
            <h2 className="text-3xl font-bold text-red-600">{rejected}</h2>
          </div>
        </div>

        {/* Leave Balance for Employee */}
        {user?.role === "employee" && (
          <div className="bg-white rounded-xl shadow p-6 mb-8 flex items-center gap-4">
            <div className="bg-blue-100 rounded-full p-4">
              <span className="text-3xl">🏖️</span>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Remaining Leave Balance</p>
              <h2 className="text-3xl font-bold text-blue-900">{user?.leaveBalance} days</h2>
            </div>
          </div>
        )}

        {/* Recent Leaves Table */}
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-lg font-bold text-blue-900 mb-4">Recent Leaves</h3>
          {loading ? (
            <p className="text-gray-500">Loading...</p>
          ) : leaves.length === 0 ? (
            <p className="text-gray-500">No leaves found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-600">
                    <th className="text-left px-4 py-3">Employee</th>
                    <th className="text-left px-4 py-3">Type</th>
                    <th className="text-left px-4 py-3">From</th>
                    <th className="text-left px-4 py-3">To</th>
                    <th className="text-left px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {leaves.slice(0, 5).map((leave) => (
                    <tr key={leave._id} className="border-t">
                      <td className="px-4 py-3">{leave.employee?.name || user?.name}</td>
                      <td className="px-4 py-3">{leave.leaveType?.name || "N/A"}</td>
                      <td className="px-4 py-3">{new Date(leave.startDate).toLocaleDateString()}</td>
                      <td className="px-4 py-3">{new Date(leave.endDate).toLocaleDateString()}</td>
                      <td className="px-4 py-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          leave.status === "approved" ? "bg-green-100 text-green-700" :
                          leave.status === "rejected" ? "bg-red-100 text-red-700" :
                          "bg-yellow-100 text-yellow-700"
                        }`}>
                          {leave.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;