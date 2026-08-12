import React from "react";
import StudentCard from "./Components/StudentCard";
import "./App.css"
function App() {
  return (
    <div>
      <h1>Student Profile Cards</h1>

      <StudentCard
        name="Rahul Sharma"
        rollNo="101"
        course="BCA"
        email="rahul@gmail.com"
      />
      
      <StudentCard 
        name="Priya Patel"
        rollNo="102"
        course="BSc IT"
        email="priya@gmail.com" 
      />

      <StudentCard
        name="Amit Verma"
        rollNo="103"
        course="MCA"
        email="amit@gmail.com"
      />
    </div>
  );
}

export default App;