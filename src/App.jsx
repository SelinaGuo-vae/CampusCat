import { useState } from "react";


const initialCats = [
  { id: 1, name: "Midnight", color: "tabby white", traits: "white socks black nose" },
  { id: 2, name: "Sunshine", color: "tortoiseshell", traits: "mixed coat" },
  { id: 3, name: "Charlie", color: "tuxedo", traits: "mustache face" },
  { id: 4, name: "Long Boy", color: "ginger", traits: "long body" },
  { id: 5, name: "Pepper", color: "tabby", traits: "green eyes" },
];

export default function App() {
  const [cats, setCats] = useState(initialCats);
  const [search, setSearch] = useState("");
  const [netid, setNetid] = useState("");

  const [lastAction, setLastAction] = useState({});

  function feed(catId) {
    if (!netid) {
      alert("Enter NetID first");
      return;
    }
  
    const key = netid + "-" + catId;
    const now = Date.now();
  
    if (lastAction[key] && now - lastAction[key] < 5000) {
      alert("Too fast! Wait a few seconds.");
      return;
    }
  
    setLastAction({ ...lastAction, [key]: now });
  
    setCats(cats.map(c =>
      c.id === catId
        ? { ...c, feeds: [...(c.feeds || []), now] }
        : c
    ));
  }
  function vote(catId) {
    if (!netid) {
      alert("Enter NetID first");
      return;
    }
  
    const key = netid + "-" + catId;
    const now = Date.now();
  
    if (lastAction[key] && now - lastAction[key] < 5000) {
      alert("Too fast! Wait a few seconds.");
      return;
    }
  
    setLastAction({ ...lastAction, [key]: now });
  
    setCats(cats.map(c =>
      c.id === catId ? { ...c, vote: (c.vote || 0) + 1 } : c
    ));
  }

  const filtered = cats.filter(c =>
    (c.name + c.color + c.traits).toLowerCase().includes(search.toLowerCase())
  );

  const sorted = [...cats].sort((a, b) =>
    ((b.vote || 0) + (b.feed || 0)) - ((a.vote || 0) + (a.feed || 0))
  );

  return (
    <div style={{ padding: 20 }}>
      <h1>🐱 DKU Campus Cat</h1>

      <input
        placeholder="Search cats..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <input
        placeholder="Enter NetID"
        value={netid}
        onChange={e => setNetid(e.target.value)}
        style={{ marginLeft: 10 }}
      />

      <h2>All Cats</h2>

      {filtered.map(cat => (
        <div key={cat.id} style={{ border: "1px solid gray", margin: 10, padding: 10 }}>
          <h3>{cat.name}</h3>
          <p>{cat.color} | {cat.traits}</p>
          <p>Feed: {cat.feed || 0} | Vote: {cat.vote || 0}</p>

          <button onClick={() => feed(cat.id)}>Feed</button>
          <button onClick={() => vote(cat.id)} style={{ marginLeft: 10 }}>Vote</button>
        </div>
      ))}

      <h2>🏆 Leaderboard</h2>

      {sorted.map(cat => (
        <div key={cat.id}>
          {cat.name} — {(cat.feed || 0) + (cat.vote || 0)}
        </div>
      ))}
    </div>
  );
}