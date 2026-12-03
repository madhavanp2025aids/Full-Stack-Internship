
/*import { useState } from 'react'

function Counter() {

    const [student, setStudent] = useState({
        age: 20,
        name: "Madhu",
        marks: 96
    });

    function updateName() {
        setStudent((prev) => ({
            ...prev,
            name: "Maddy"
        }));
    }

    function updateMarks() {
        setStudent((prev) => ({
            ...prev,
            marks: 100
        }));
    }

    function reset() {
        setStudent((prev) => ({
            ...prev,
            marks: 0
        }));
    }

    return (
        <>
            <h1>Student Details</h1>

            <h2>Age: {student.age}</h2>
            <h2>Name: {student.name}</h2>
            <h2>Marks: {student.marks}</h2>

            <button onClick={updateName}>Update Name</button>
            <button onClick={updateMarks}>Update Marks</button>
            <button onClick={reset}>Reset</button>
        </>
    );
}*/
/*import {useEffect,useState} from 'react'

function counter(){
     const[attendance,setAttendance]=useState(0);
     useEffect(()=>{
        console.log("Hi from useEffect")
        },[attendance])
        function increment(){
            setAttendance(attendance+1)
        }
        return(
            <>
            <h1>Hi</h1>
            <p>Attendance: {attendance}</p>
            <button onClick={increment}>Increment</button>
            </>
        );
}

export default counter*/ 
import {  useEffect } from "react";

function Counter() {
  useEffect(()=>{
    console.log("Hi from useffect")
    const timer=setInterval(()=>{
        console.log("HELLO Students")
    }, 2000)
    return()=>{
        clearInterval(timer);
        console.log("Component unmounted and timer cleared")
    }
  },[])

  return (
    <>
      <div className="bg-violet-300 dark:bg-gray-800 px-6 py-6 ring shadow-xl ring-gray-900/5">
        <h1>Timer Console</h1>
        <h1>Hi</h1>
      </div>
    </>
  );
}
export default Counter;
