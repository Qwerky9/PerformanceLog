import { useEffect, useState } from "react";
import axios from "axios";

export default function PerformanceList() {
  const [logs, setLogs] = useState([]);
  const [editing, setEditing] = useState(null);
  const [searchDate, setSearchDate] = useState(""); // For input
  const [filterDate, setFilterDate] = useState(""); // For actual filtering

  useEffect(() => {
    fetchLogs();
  }, [filterDate]);

  const fetchLogs = async () => {
    const url = filterDate
      ? `http://localhost:3001/logs?date=${filterDate}`
      : "http://localhost:3001/logs";

    const res = await axios.get(url);
    setLogs(res.data);
  };

  const deleteLog = async (id) => {
    await axios.delete(`http://localhost:3001/log/${id}`);
    fetchLogs();
  };

  const updateLog = async (id, updatedData) => {
    await axios.put(`http://localhost:3001/log/${id}`, updatedData);
    setEditing(null);
    fetchLogs();
  };

  const handleSearch = () => {
    setFilterDate(searchDate);
  };

  const handleClear = () => {
    setSearchDate("");
    setFilterDate("");
  };

  return (
    <div>
      <h2>Performance Logs</h2>

      {/* Search section */}
      <div style={{ marginBottom: "20px" }}>
        <label>
          Search by Start Date:{" "}
          <input
            type="date"
            value={searchDate}
            onChange={(e) => setSearchDate(e.target.value)}
          />
        </label>
        <button onClick={handleSearch} style={{ marginLeft: "10px" }}>
          Search
        </button>
        {filterDate && (
          <button onClick={handleClear} style={{ marginLeft: "10px" }}>
            Clear
          </button>
        )}
      </div>

      {logs.map((log) =>
        editing === log.id ? (
          <EditForm
            key={log.id}
            log={log}
            onSave={(data) => updateLog(log.id, data)}
            onCancel={() => setEditing(null)}
          />
        ) : (
          <div
            key={log.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            <p>
              <strong>Type:</strong> {log.work_type}
            </p>
            <p>
              <strong>Name:</strong> {log.work_name}
            </p>
            <p>
              <strong>Start:</strong> {new Date(log.time_start).toLocaleString()}
            </p>
            <p>
              <strong>End:</strong> {new Date(log.time_end).toLocaleString()}
            </p>
            <p>
              <strong>Status:</strong> {log.status}
            </p>
            <button onClick={() => setEditing(log.id)}>Edit</button>
            <button onClick={() => deleteLog(log.id)}>Delete</button>
          </div>
        )
      )}
    </div>
  );
}

function EditForm({ log, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    ...log,
    time_start: log.time_start?.slice(0, 16) || "",
    time_end: log.time_end?.slice(0, 16) || "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(formData);
      }}
    >
      <input
        name="work_type"
        value={formData.work_type}
        onChange={handleChange}
      />
      <input
        name="work_name"
        value={formData.work_name}
        onChange={handleChange}
      />
      <input
        type="datetime-local"
        name="time_start"
        value={formData.time_start}
        onChange={handleChange}
      />
      <input
        type="datetime-local"
        name="time_end"
        value={formData.time_end}
        onChange={handleChange}
      />
      <select name="status" value={formData.status} onChange={handleChange}>
        <option value="doing">Doing</option>
        <option value="succeed">Succeed</option>
        <option value="cancel">Cancel</option>
      </select>
      <button type="submit">Save</button>
      <button type="button" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
}
