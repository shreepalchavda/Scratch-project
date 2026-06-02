import { useState } from "react";
import "./App.css";
import Form from "./Components/Form";
import Section from "./Components/Section";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";

function App() {
  const [students, setStudents] = useState([
    {
      id: 1,
      productname: "darshit gadhiya",
      pathsrc: "user.png",
    },
    {
      id: 2,
      productname: "dipak ladani",
      pathsrc: "user.png",
    },
    {
      id: 3,
      productname: "krish virpariya",
      pathsrc: "user.png",
    },
  ]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  const deleteStudent = (id) => {
    const updatedStudents = students.filter(
      (student) => student.id !== id
    );

    setStudents(updatedStudents);
  };

  return (
    <>
      <Form addStudent={addStudent} />

      <h1>data</h1>

      <Section
        data={students}
        deleteStudent={deleteStudent}
      />
    </>
  );
}

export default App;