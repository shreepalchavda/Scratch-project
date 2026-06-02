import React from "react";
import "./index.css";

export default function Section({ data, deleteStudent }) {
  return (
    <>
      <div className="header-row">
        <div>ID</div>
        <div>student name</div>
        <div>photo</div>
        <div>action</div>
      </div>

      {data.map((element) => {
        return (
          <div className="student-row" key={element.id}>
            <div>{element.id}</div>

            <div>{element.productname}</div>

            <div>
              <img src={element.pathsrc} alt="" />
            </div>

            <div>
              <button
                className="btn btn-danger"
                onClick={() => deleteStudent(element.id)}>
                Delete
              </button>
            </div>
          </div>
        );
      })}
    </>
  );
}
