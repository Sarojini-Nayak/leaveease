import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../api/axios";

const ManageLeaves = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewNote, setReviewNote] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  useEffect(() => {
    fetchLeaves();
  }, []);

  const fetchLeaves = async () => {
    try {
      const { data } = await API.get("/leaves/all");
      setLeaves(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatus = async (id, status) => {
    try {
      await API.put(`/leaves/${id}/status`, { status, reviewNote });
      setReviewNote("");
      setSelectedId(null);
      fetchLeaves();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 p-8 w-full min-h-screen bg-gray-50">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">Manage Leaves</h1>
        <p className="text-gray-500 mb-8">Review and approve/reject leave requests</p>

        <div className="bg-white rounded-xl shadow p-6">
          {loading ? (
            <p className="text-gray-500">Loading...</p>
          ) : leaves.length === 0 ? (
            <p className="text-gray-500">No leave requests found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-gray-600">
                    <th className="text-left px-4 py-3">Employee</th>
                    <th className="text-left px-4 py-3">Department</th>
                    <th className="text-left px-4 py-3">Type</th>
                    <th className="text-left px-4 py-3">From</th>
                    <th className="text-left px-4 py-3">To</th>
                    <th className="text-left px-4 py-3">Reason</th>
                    <th className="text-left px-4 py-3">Status</th>
                    <th className="text-left px-4 py-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {leaves.map((leave) => (
                    <tr key={leave._id} className="border-t hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium">{leave.employee?.name}</td>
                      <td className="px-4 py-3">{leave.employee?.department}</td>
                      <td className="px-4 py-3">{leave.leaveType?.name || "N/A"}</td>
                      <td className="px-4 py-3">{new Date(leave.startDate).toLocaleDateString()}</td>
                      <td className="px-4 py-3">{new Date(leave.endDate).toLocaleDateString()}</td>
                      <td className="px-4 py-3">{leave.reason}</td>
                      <td className="px-4 py-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          leave.status === "approved" ? "bg-green-100 text-green-700" :
                          leave.status === "rejected" ? "bg-red-100 text-red-700" :
                          "bg-yellow-100 text-yellow-700"
                        }`}>
                          {leave.status}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        {leave.status === "pending" && (
                          <div className="flex flex-col gap-2">
                            {selectedId === leave._id && (
                              <input
                                type="text"
                                placeholder="Review note (optional)"
                                value={reviewNote}
                                onChange={(e) => setReviewNote(e.target.value)}
                                className="border border-gray-300 rounded px-2 py-1 text-xs"
                              />
                            )}
                            <div className="flex gap-2">
                              <button
                                onClick={() => {
                                  setSelectedId(leave._id);
                                  handleStatus(leave._id, "approved");
                                }}
                                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => {
                                  setSelectedId(leave._id);
                                  handleStatus(leave._id, "rejected");
                                }}
                                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs"
                              >
                                Reject
                              </button>
                            </div>
                          </div>
                        )}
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

export default ManageLeaves;