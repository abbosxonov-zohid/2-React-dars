import { useState } from "react";
import "./App.css";
import Card from "./Card";
import { getImageUrl } from "./utils.jsx";

function Avatar({ person, size }) {
  return (
    <img
      className="avatar"
      src={getImageUrl(person)}
      alt={person.name}
      width={size}
      height={size}
    />
  );
}

function Profile() {
  return (
    <div>
      <Avatar
        size={100}
        person={{
          name: "Zohid",
          imageId: "H455oFdsi",
        }}
      />
    </div>
  );
}

function App() {
  const [text, setText] = useState("");
  const [items, setItems] = useState([]);

  function addItem() {
    if (text === "") return;
    setItems([...items, text]);
    setText("");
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

      <Card />
      <Profile />
    </div>
  );
}

export default App;
