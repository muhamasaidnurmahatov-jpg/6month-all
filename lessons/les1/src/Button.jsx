import React from 'react'

export default function Button({ setNum, num }) {
  return (
    <div><button
        onClick={() => {
          setNum(num + 1);
        }}
      >
        +
      </button>
      <button
        onClick={() => {
          setNum(num - 1);
        }}
      >
        -
      </button>
      <button
        onClick={() => {
          setNum(num * 2);
        }}
      >
        *
      </button>
      <button
        onClick={() => {
          setNum(num / 2);
        }}
      >
        /
      </button>
    </div>
  )
}
