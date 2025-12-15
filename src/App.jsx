import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);

  function addItem() {
    if (text === '')return 
      setItems([...items,text])
      setText('')
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo App</h1>

      <input
        type="text"
        placeholder="Yoz..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={addItem}>Qo'sh</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
