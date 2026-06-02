import React, { useState } from "react";
import "./App.css";
import "./index.css";

export default function Form({ addStudent }) {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!id || !name || !course) {
      alert("please fill all fields");
      return;
    }

    addStudent({
      id: Number(id),
      productname: name,
      pathsrc: "user.png",
      course: course,
    });

    setId("");
    setName("");
    setCourse("");
  };

  return (
    <>
      <form className="form" onSubmit={handleSubmit}>
        <h1>student listing</h1>

        <div>
          <label>Id : </label>
          <input
            type="number"
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
        </div>

        <div>
          <label>Name : </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label>Course : </label>
          <input
            type="text"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          />
        </div>

        <button type="submit" className="border-0">
          ADD
        </button>
      </form>
    </>
  );
}