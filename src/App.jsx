import { useState, useEffect } from "react";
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

function Item({ name, isPacked }) {
  return (
    <li className="item">
      {name} {isPacked && "✅"}
    </li>
  );
}

function App() {
  const [text, setText] = useState("");
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  function addItem() {
    if (text.trim() === "") return;
    setItems([...items, { id: Date.now(), text }]);
    setText("");
  }

  function deleteItem(id) {
    setItems(items.filter((item) => item.id !== id));
  }

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(items));
  }, [items]);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Todo App</h1>

      <input
        type="text"
        placeholder="Yoz..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && addItem()}
      />

      <button onClick={addItem}>Qo'sh</button>

      {items.length === 0 && <p>Hozircha todo yo'q</p>}

      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.text}
            <button onClick={() => deleteItem(item.id)}>✖️</button>
          </li>
        ))}
      </ul>

      <Card />
      <Profile />

      <section>
        <h1>Sally Ride's Packing list</h1>
        <ul>
          <Item isPacked={true} name="Space suit" />
          <Item isPacked={true} name="Helmet with a golden leaf" />
          <Item isPacked={false} name="Photo of Tam" />
        </ul>
      </section>
    </div>
  );
}

export default App;
