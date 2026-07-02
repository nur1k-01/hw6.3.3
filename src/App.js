import React, { useEffect, useState } from 'react';

export default function App() {
  const [count, setCount] = useState(() => {
    const saved = parseInt(localStorage.getItem('count'), 10);
    return Number.isNaN(saved) ? 0 : Math.min(Math.max(saved, 0), 15);
  });

  useEffect(() => {
    localStorage.setItem('count', count);
  }, [count]);

  const change = (val) => setCount(p => Math.min(Math.max(p + val, 0), 15));

  return (
    <div>
      <h1>Текущее значение: {count}</h1>
      <button onClick={() => change(-5)} disabled={count === 0}>-5</button>
      <button onClick={() => change(-1)} disabled={count === 0}>-1</button>
      <button onClick={() => change(1)} disabled={count === 15}>+1</button>
      <button onClick={() => change(5)} disabled={count === 15}>+5</button>
    </div>
  );
}