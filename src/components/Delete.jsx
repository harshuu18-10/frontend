import React, { useState } from "react";
import axios from "axios";

function Delete() {
  const [id, setId] = useState("");
  const [msg, setMsg] = useState("");

  const handleDelete = async () => {
    try {
      const resp = await axios.delete(`https://student-management-backend-1-eh1t.onrender.com/students/${id}`);
      setMsg(resp.data.msg);
    } catch (err) {
      setMsg(err.response?.data?.msg || "Error deleting student");
    }
  };

  return (
    <>
      <h2>Delete Student</h2>
      <input placeholder="Student ID" onChange={(e) => setId(e.target.value)} />
      <br />
      <button onClick={handleDelete}>Delete</button>
      <p>{msg}</p>
    </>
  );
}

export default Delete;
