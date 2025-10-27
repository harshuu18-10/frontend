import React, { useState, useEffect } from "react";
import axios from "axios";

function Home() {
  const [students, setStudents] = useState([]);

  const loadStudents = async () => {
    const resp = await axios.get("https://student-management-backend-1-eh1t.onrender.com/students");
    setStudents(resp.data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  return (
    <>
      <h2>All Students</h2>
      {students.length > 0 ? (
        students.map((s) => (
          <div key={s.id} className="card">
            <h4>
              ID: {s.id} | Name: {s.name} | Age: {s.age} | Course: {s.course}
            </h4>
          </div>
        ))
      ) : (
        <h3>No students found</h3>
      )}
    </>
  );
}

export default Home;
