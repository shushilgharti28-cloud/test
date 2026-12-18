import React from 'react'

function Array({ Skills ,Subject, Number}) {
  return (
    <>
      <h1>Hello</h1>
      <h2>Darling</h2>
      <ul>
        {Skills.map((Skill) =>
          (< li key={Skill} > {Skill} </li>))}
      </ul>
      <ul>
        {Subject.map((Sub) =>
          (< li key={Sub} > {Sub} </li>))}
      </ul>
      <ul>
        {Number.map((Num) =>
          (< li key={Num} > {Num} </li>))}
      </ul>
    </>
  )
}

export default Array