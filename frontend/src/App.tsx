import React, { useEffect, useState } from "react";
import TaskGateway, { Task } from "./TaskGateway";
import "./App.css";

const gateway = new TaskGateway();

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskDescription, setNewTaskDescription] = useState("");
  const [isAddingTask, setIsAddingTask] = useState(false);

  useEffect(() => {
    gateway.getTasks().then(setTasks);
  }, []);

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTask = await gateway.addTask(
      newTaskTitle.trim(),
      newTaskDescription.trim()
    );
    setTasks([...tasks, newTask]);
    setNewTaskTitle("");
    setNewTaskDescription("");
    setIsAddingTask(false);
  };

  const toggleTask = async (id: number, completed: boolean) => {
    const updated = await gateway.updateTask(id, !completed);
    setTasks(tasks.map((t) => (t.id === id ? updated : t)));
  };

  const removeTask = async (id: number) => {
    await gateway.deleteTask(id);
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const deleteCompletedTasks = async () => {
    await gateway.deleteCompletedTasks();
    setTasks(tasks.filter((t) => !t.completed));
  };
  const canClearCompletedTasks = tasks.some((t) => t.completed);
  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
      </header>

      <main className="app-main">
        <div className="task-controls">
          <button
            className="add-task-btn"
            onClick={() => setIsAddingTask(!isAddingTask)}
          >
            {isAddingTask ? "Cancel" : "+ Add New Task"}
          </button>

          {
            <button
              className="clear-completed-btn"
              onClick={deleteCompletedTasks}
              disabled={!canClearCompletedTasks}
            >
              Clear Completed
            </button>
          }
        </div>

        {isAddingTask && (
          <form className="task-form" onSubmit={addTask}>
            <div className="form-group">
              <label htmlFor="task-title">Task Title *</label>
              <input
                id="task-title"
                type="text"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Enter task title..."
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="task-description">Description</label>
              <textarea
                id="task-description"
                value={newTaskDescription}
                onChange={(e) => setNewTaskDescription(e.target.value)}
                placeholder="Enter task description (optional)..."
                rows={3}
              />
            </div>
            <div className="form-actions">
              <button type="submit" className="submit-btn">
                Add Task
              </button>
              <button
                type="button"
                className="cancel-btn"
                onClick={() => setIsAddingTask(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="tasks-container">
          {tasks.length === 0 ? (
            <div className="empty-state">
              <p>No tasks yet. Add your first task to get started!</p>
            </div>
          ) : (
            <div className="tasks-list">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`task-item ${task.completed ? "completed" : ""}`}
                >
                  <div className="task-content">
                    <div className="task-header">
                      <h3 className="task-title">{task.title}</h3>
                      <div className="task-actions">
                        <button
                          className={`toggle-btn ${
                            task.completed ? "completed" : ""
                          }`}
                          onClick={() => toggleTask(task.id, task.completed)}
                          title={
                            task.completed
                              ? "Mark as incomplete"
                              : "Mark as complete"
                          }
                        >
                          {task.completed ? "✓" : "○"}
                        </button>
                        <button
                          className="delete-btn"
                          onClick={() => removeTask(task.id)}
                          title="Delete task"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                    {task.description && (
                      <p className="task-description">{task.description}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
