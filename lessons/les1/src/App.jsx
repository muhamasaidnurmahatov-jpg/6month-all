import { useState } from "react";
import "./App.css";
import Num from "./Num.jsx";
import Btn from "./Btn.jsx";
import Input from "./Input.jsx";
import Button from "./Button.jsx";


function App() {
  const [num, setNum] = useState(0);
  const [input1, setInput1] = useState("");
  const [input2, setInput2] = useState("");
  return (
    <div className="App">
      <Num num={num} />
      <Btn setNum={setNum} num={num} />
      <Input input1={input1} setInput1={setInput1} input2={input2} setInput2={setInput2} />
      <Button setNum={setNum} num={num} />
    </div>
  );
}

export default App;
