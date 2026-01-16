import { useEffect, useState } from "react";
import type { Task } from "./Types/Task";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";
import Filters from "./components/Filters";
import "./css/App.css";


function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : [];
  });
  const [filter, setFilter] = useState<"all" | "completed" | "incomplete">("all");


  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);


  const addTask = (title: string) => {
    setTasks(prev => [
      ...prev,
      { id: crypto.randomUUID(), title, completed: false }
    ]);
  };
  const toggleTask = (id: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };
  const updateTask = (id: string, title: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, title } : task
      )
    );
  };


  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };
  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "incomplete") return !task.completed;
    return true;
  });


  return (
    <div className="app">
      <h1 className="header"><span>To-Do APP</span></h1>
      <div className="container">
        <AddTaskForm onAdd={addTask} />
        <Filters current={filter} onChange={setFilter} />
        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onEdit={updateTask}
        />
      </div>
    </div>
  );
}
export default App;