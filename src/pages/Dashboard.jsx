import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import "../App.css";

export default function Dashboard({ onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [deadline, setDeadline] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "tasks"), (snapshot) => {
      const tasksArray = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setTasks(tasksArray);
    });

    return () => unsub();
  }, []);

  const addTask = async () => {
    if (!newTask.trim()) return;

    await addDoc(collection(db, "tasks"), {
      text: newTask.trim(),
      deadline: deadline || "",
      assignedTo: assignedTo || "",
    });

    setNewTask("");
    setDeadline("");
    setAssignedTo("");
  };

  const deleteTask = async (id) => {
    await deleteDoc(doc(db, "tasks", id));
  };

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <div>
            <h2 className="title">Dashboard</h2>
            <p className="sub">Real time tasks synced with Firebase Firestore</p>
          </div>
          <button className="btn" onClick={onLogout}>Logout</button>
        </div>

        <div className="sectionTitle">Add Task</div>

        <div className="grid">
          <input
            className="input"
            type="text"
            placeholder="Enter task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />

          <input
            className="input"
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />

          <select
            className="select"
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
          >
            <option value="">Assign To</option>
            <option value="Ian">Ian</option>
            <option value="Teammate1">Teammate1</option>
            <option value="Teammate2">Teammate2</option>
          </select>

          <button className="btn primary" onClick={addTask}>Add</button>
        </div>

        <div className="sectionTitle">Tasks</div>

        <div className="list">
          {tasks.length === 0 ? (
            <div className="item">
              <div className="itemLeft">
                <div className="itemTitle">No tasks yet</div>
                <div className="itemMeta">Add your first task above.</div>
              </div>
            </div>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className="item">
                <div className="itemLeft">
                  <div className="itemTitle">{task.text}</div>
                  <div className="itemMeta">
                    {task.deadline ? `Due: ${task.deadline}` : "No deadline"}
                    {task.assignedTo ? ` • Assigned: ${task.assignedTo}` : ""}
                  </div>
                </div>
                <button className="btn danger" onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}