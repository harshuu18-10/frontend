import React, { useState } from "react";
import axios from "axios";

function Update() {
  const [student, setStudent] = useState({ id: "", name: "", age: "", course: "" });
  const [msg, setMsg] = useState("");

  const handleUpdate = async () => {
    try {
      const resp = await axios.put(`https://student-management-backend-1-eh1t.onrender.com/students/${student.id}`, student);
      setMsg(resp.data.msg);
    } catch (err) {
      setMsg(err.response?.data?.msg || "Error updating student");
    }
  };

  return (
    <>
      <h2>Update Student</h2>
      <input placeholder="ID" onChange={(e) => setStudent({ ...student, id: e.target.value })} />
      <input placeholder="New Name" onChange={(e) => setStudent({ ...student, name: e.target.value })} />
      <input placeholder="New Age" onChange={(e) => setStudent({ ...student, age: e.target.value })} />
      <input placeholder="New Course" onChange={(e) => setStudent({ ...student, course: e.target.value })} />
      <br />
      <button onClick={handleUpdate}>Update</button>
      <p>{msg}</p>
    </>
  );
}

export default Update;
