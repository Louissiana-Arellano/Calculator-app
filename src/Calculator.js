import { useState, useRef } from "react";
import "./Calculator.css";

const scientificOps = {
  "sin": (x) => Math.sin(x),
  "cos": (x) => Math.cos(x),
  "tan": (x) => Math.tan(x),
  "log": (x) => Math.log10(x),
  "ln": (x) => Math.log(x),
  "sqrt": (x) => Math.sqrt(x),
  "^": (a, b) => Math.pow(a, b),
};

export default function Calculator() {
  const [input, setInput] = useState("");
  const [cursorPos, setCursorPos] = useState(0);
  const inputRef = useRef(null);

  // Update input and cursor position
  const handleClick = (value) => {
    const left = input.slice(0, cursorPos);
    const right = input.slice(cursorPos);
    const newInput = left + value + right;
    setInput(newInput);
    setCursorPos(cursorPos + value.length);
    setTimeout(() => {
      inputRef.current.setSelectionRange(cursorPos + value.length, cursorPos + value.length);
    }, 0);
  };

  const clear = () => {
    setInput("");
    setCursorPos(0);
    setTimeout(() => {
      inputRef.current.setSelectionRange(0, 0);
    }, 0);
  };

  const handleScientific = (func) => handleClick(func + "(");

  const calculate = () => {
    try {
      let expr = input
        .replace(/sin\(/g, "Math.sin(")
        .replace(/cos\(/g, "Math.cos(")
        .replace(/tan\(/g, "Math.tan(")
        .replace(/log\(/g, "Math.log10(")
        .replace(/ln\(/g, "Math.log(")
        .replace(/sqrt\(/g, "Math.sqrt(")
        .replace(/\^/g, "**");
      setInput(eval(expr).toString());
      setCursorPos(eval(expr).toString().length);
      setTimeout(() => {
        inputRef.current.setSelectionRange(input.length, input.length);
      }, 0);
    } catch {
      setInput("Error");
      setCursorPos(0);
      setTimeout(() => {
        inputRef.current.setSelectionRange(0, 0);
      }, 0);
    }
  };

  // Update cursor position when user types or clicks
  const handleInputChange = (e) => {
    setInput(e.target.value);
    setCursorPos(e.target.selectionStart);
  };
  const handleInputClick = (e) => {
    setCursorPos(e.target.selectionStart);
  };

  return (
    <div className="app-container">
      <div className="calculator">
        <input
          ref={inputRef}
          value={input}
          onChange={handleInputChange}
          onClick={handleInputClick}
          className="calculator-display"
        />

        {/* Scientific buttons row */}
        <div className="calculator-scientific-buttons">
          <button className="btn sci" onClick={() => handleScientific("sin")}>sin</button>
          <button className="btn sci" onClick={() => handleScientific("cos")}>cos</button>
          <button className="btn sci" onClick={() => handleScientific("tan")}>tan</button>
          <button className="btn sci" onClick={() => handleScientific("log")}>log</button>
          <button className="btn sci" onClick={() => handleScientific("ln")}>ln</button>
          <button className="btn sci" onClick={() => handleScientific("sqrt")}>√</button>
          <button className="btn sci" onClick={() => handleClick("^")}>^</button>
          <button className="btn sci" onClick={() => handleClick("(")}>(</button>
          <button className="btn sci" onClick={() => handleClick(")")}>)</button>
        </div>

        <div className="calculator-buttons">
          <button className="btn clear" onClick={clear}>C</button>
          <button className="btn operator" onClick={() => handleClick("%")}>%</button>
          <button className="btn operator" onClick={() => handleClick("/")}>÷</button>
          <button className="btn operator" onClick={() => handleClick("*")}>×</button>

          <button className="btn" onClick={() => handleClick("7")}>7</button>
          <button className="btn" onClick={() => handleClick("8")}>8</button>
          <button className="btn" onClick={() => handleClick("9")}>9</button>
          <button className="btn operator" onClick={() => handleClick("-")}>−</button>

          <button className="btn" onClick={() => handleClick("4")}>4</button>
          <button className="btn" onClick={() => handleClick("5")}>5</button>
          <button className="btn" onClick={() => handleClick("6")}>6</button>
          <button className="btn operator" onClick={() => handleClick("+")}>+</button>

          <button className="btn" onClick={() => handleClick("1")}>1</button>
          <button className="btn" onClick={() => handleClick("2")}>2</button>
          <button className="btn" onClick={() => handleClick("3")}>3</button>
          <button className="btn equal" onClick={calculate}>=</button>

          <button className="btn zero" onClick={() => handleClick("0")}>0</button>
          <button className="btn" onClick={() => handleClick(".")}>.</button>
        </div>
      </div>
    </div>
  );
}
