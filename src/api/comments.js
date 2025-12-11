export const addComment = (task_id, text) =>
  fetch("/api/comments/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task_id, text }),
  }).then((res) => res.json());

export const updateComment = (id, text) =>
  fetch(`/api/comments/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  }).then((res) => res.json());

export const deleteComment = (id) =>
  fetch(`/api/comments/${id}`, { method: "DELETE" });
