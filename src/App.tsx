import { useState } from "react";
import './App.css'

export default function App() {
  const [count, setCount] = useState(0);


  return (
    <div>

      <h1>Valor atual: {count}</h1>
      <button onClick={() => setCount(count + 3)}>Aumentar</button>
      <button onClick={() => setCount(count - 2)}>Diminuir</button> 
      <h1> { count ==19? 'você conseguiu': ''} </h1>
    </div>
   
  );
}