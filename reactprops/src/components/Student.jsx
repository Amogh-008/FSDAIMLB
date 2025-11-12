import React from 'react'

function Student(props) {
  return (
    <div>
        <h1>Student Info</h1>
        <h2>Name: {props.name}</h2>
        <h2>Roll: {props.roll}</h2>
        <h2>Branch: {props.branch}</h2>
        <h2>Section: {props.section}</h2>
        <h2>College: {props.college}</h2>
    </div>
  )
}

export default Student