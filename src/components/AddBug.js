import { useState, useEffect } from "react";

function AddBug({ addBug, editingBug, updateBug }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");
  const [status, setStatus] = useState("Open");

  useEffect(() => {
    if (editingBug) {
      setTitle(editingBug.title);
      setPriority(editingBug.priority);
      setStatus(editingBug.status);
    }
  }, [editingBug]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    if (editingBug) {
      updateBug({
        ...editingBug,
        title,
        priority,
        status,
      });
    } else {
      addBug({
        id: Date.now(),
        title,
        priority,
        status,
        date: new Date().toLocaleDateString(),
      });
    }

    setTitle("");
    setPriority("Low");
    setStatus("Open");
  };

  return (
    <form className="bug-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Bug Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Open</option>
        <option>In Progress</option>
        <option>Resolved</option>
      </select>

      <button type="submit">{editingBug ? "Update Bug" : "Add Bug"}</button>
    </form>
  );
}

export default AddBug;
