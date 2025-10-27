import React, { useState } from "react";
import axios from "axios";

function Add() {
  const [student, setStudent] = useState({ id: "", name: "", age: "", course: "" });
  const [msg, setMsg] = useState("");

  const handleAdd = async () => {
    try {
      const resp = await axios.post("https://student-management-backend-1-eh1t.onrender.com/students", student);
      setMsg(resp.data.msg);
    } catch (err) {
      setMsg(err.response?.data?.msg || "Error adding student");
    }
  };

  return (
    <>
      <h2>Add Student</h2>
      <input placeholder="ID" onChange={(e) => setStudent({ ...student, id: e.target.value })} />
      <input placeholder="Name" onChange={(e) => setStudent({ ...student, name: e.target.value })} />
      <input placeholder="Age" onChange={(e) => setStudent({ ...student, age: e.target.value })} />
      <input placeholder="Course" onChange={(e) => setStudent({ ...student, course: e.target.value })} />
      <br />
      <button onClick={handleAdd}>Add</button>
      <p>{msg}</p>
    </>
  );
}

export default Add;
