import React from "react";
import TaskList from "./components/TaskList";

export default function App() {
  return (
    <div style={{ padding: "30px", maxWidth: "900px", margin: "auto" }}>
      <h1 className="holo-title">HOLOGRAM TASK MANAGER</h1>
      <TaskList />
    </div>
  );
}
