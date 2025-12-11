import React, { useState, useEffect } from "react";
import CommentList from "./CommentList";

export default function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editId, setEditId] = useState(null);

  const load = async () => {
    const res = await fetch("/api/tasks/");
    setTasks(await res.json());
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async () => {
    const url = editId ? `/api/tasks/${editId}` : "/api/tasks/";
    const method = editId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    });

    setTitle("");
    setEditId(null);
    load();
  };

  const remove = async (id) => {
    await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="holo-card">
      {/* Input */}
      <input
        className="holo-input"
        placeholder="Enter task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <button className="holo-btn" onClick={submit}>
        {editId ? "Update" : "Add"}
      </button>

      {/* Task list */}
      <div style={{ marginTop: "20px" }}>
        {tasks.map((t) => (
          <div className="holo-card" style={{ marginBottom: "15px" }} key={t.id}>
            <h3 style={{ marginBottom: "10px", fontSize: 20 }}>{t.title}</h3>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                className="holo-btn-yellow"
                onClick={() => {
                  setEditId(t.id);
                  setTitle(t.title);
                }}
              >
                Edit
              </button>

              <button className="holo-btn-red" onClick={() => remove(t.id)}>
                Delete
              </button>
            </div>

            <CommentList taskId={t.id} />
          </div>
        ))}
      </div>
    </div>
  );
}
