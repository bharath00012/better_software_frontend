import React, { useState, useEffect } from "react";

export default function CommentList({ taskId }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);

  const load = async () => {
    const res = await fetch(`/api/tasks/${taskId}/comments`);
    setComments(await res.json());
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async () => {
    const url = editId ? `/api/comments/${editId}` : "/api/comments/";
    const method = editId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task_id: taskId, text }),
    });

    setText("");
    setEditId(null);
    load();
  };

  const remove = async (id) => {
    await fetch(`/api/comments/${id}`, { method: "DELETE" });
    load();
  };

  return (
    <div className="comment-box">
      <input
        className="holo-input"
        placeholder="Add comment"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button className="holo-btn" onClick={submit}>
        {editId ? "Update" : "Add"}
      </button>

      <div style={{ marginTop: "10px" }}>
        {comments.map((c) => (
          <div className="holo-card" key={c.id}>
            <p>{c.text}</p>

            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
              <button
                className="holo-btn-yellow"
                onClick={() => {
                  setEditId(c.id);
                  setText(c.text);
                }}
              >
                Edit
              </button>

              <button className="holo-btn-red" onClick={() => remove(c.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
