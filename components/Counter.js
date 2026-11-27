"use client";
import { useState } from "react";
import "./Counter.css";
export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p className="counterbgColor">Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>clicked {count} times</button>
    </div>
  );
}
