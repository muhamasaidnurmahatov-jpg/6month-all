import React from 'react'

export default function Btn({ setNum, num }) {
  return (
    <div>
    <button setNum={setNum} />
      <button onClick={() => {
        setNum(num + 1);
     }}>+</button>
    </div>
  )
}
