import { useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../api/axios";

const ApplyLeave = () => {
  const [form, setForm] = useState({
    leaveType: "",
    startDate: "",
    endDate: "",
    reason: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const leaveTypes = [
    { _id: "sick", name: "Sick Leave" },
    { _id: "casual", name: "Casual Leave" },
    { _id: "annual", name: "Annual Leave" },
    { _id: "maternity", name: "Maternity Leave" },
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");
    try {
      await API.post("/leaves/apply", form);
      setSuccess("Leave applied successfully!");
      setForm({ leaveType: "", startDate: "", endDate: "", reason: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Failed to apply leave");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 p-8 w-full min-h-screen bg-gray-50">
        <h1 className="text-3xl font-bold text-blue-900 mb-2">Apply for Leave</h1>
        <p className="text-gray-500 mb-8">Fill in the details to submit a leave request</p>

        <div className="bg-white rounded-xl shadow p-8 max-w-lg">
          {error && <div className="bg-red-100 text-red-600 px-4 py-2 rounded mb-4">{error}</div>}
          {success && <div className="bg-green-100 text-green-600 px-4 py-2 rounded mb-4">{success}</div>}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Leave Type</label>
              <select
                name="leaveType"
                value={form.leaveType}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select leave type</option>
                {leaveTypes.map((type) => (
                  <option key={type._id} value={type._id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Start Date</label>
              <input
                type="date"
                name="startDate"
                value={form.startDate}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">End Date</label>
              <input
                type="date"
                name="endDate"
                value={form.endDate}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Reason</label>
              <textarea
                name="reason"
                value={form.reason}
                onChange={handleChange}
                required
                rows={4}
                className="w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter reason for leave"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 rounded-lg mt-2 transition"
            >
              {loading ? "Submitting..." : "Submit Leave Request"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ApplyLeave;