import { useState } from "react";
import axios from "axios";

export default function PerformanceForm() {
  const [formData, setFormData] = useState({
    work_type: "",
    work_name: "",
    time_start: "",
    time_end: "",
    status: "doing",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3001/log", formData); // backend endpoint
      alert("Performance log saved!");
    } catch (err) {
      console.error(err);
      alert("Failed to save log.");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "400px" }}>
      <input name="work_type" placeholder="Type of work" onChange={handleChange} required />
      <input name="work_name" placeholder="Name of work" onChange={handleChange} required />
      <label>Start Time:</label>
      <input type="datetime-local" name="time_start" onChange={handleChange} required />
      <label>End Time:</label>
      <input type="datetime-local" name="time_end" onChange={handleChange} required />
      <select name="status" onChange={handleChange}>
        <option value="doing">Doing</option>
        <option value="succeed">Succeed</option>
        <option value="cancel">Cancel</option>
      </select>
      <button type="submit">Save</button>
    </form>
  );
}