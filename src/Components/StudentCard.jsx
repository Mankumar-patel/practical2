import React from "react";

function StudentCard(props) {
  return (
    <div style={{ border: "1px solid black", padding: "10px", margin: "10px" ,backgroundColor:"lightgreen"}}>
      <h2 >{props.name}</h2>
      <p>Roll No: {props.rollNo}</p>
      <p>Course: {props.course}</p>
      <p>Email: {props.email}</p>
    </div>
  );
}

export default StudentCard;