export const getTasks = () =>
  fetch("/api/tasks/").then((res) => res.json());

export const createTask = (title) =>
  fetch("/api/tasks/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  }).then((res) => res.json());

export const updateTask = (id, title) =>
  fetch(`/api/tasks/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title }),
  }).then((res) => res.json());

export const deleteTask = (id) =>
  fetch(`/api/tasks/${id}`, { method: "DELETE" });
