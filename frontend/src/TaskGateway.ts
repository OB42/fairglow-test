export interface Task {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
}

export default class TaskGateway {
  private baseUrl: string;

  constructor(baseUrl: string = "http://localhost:5000") {
    this.baseUrl = baseUrl;
  }

  async getTasks(): Promise<Task[]> {
    const response = await fetch(`${this.baseUrl}/tasks`);
    if (!response.ok) {
      throw new Error("Failed to fetch tasks");
    }
    return response.json();
  }

  async addTask(title: string, description?: string): Promise<Task> {
    const response = await fetch(`${this.baseUrl}/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });
    if (!response.ok) {
      throw new Error("Failed to add task");
    }
    return response.json();
  }

  async updateTask(id: number, completed: boolean): Promise<Task> {
    const response = await fetch(`${this.baseUrl}/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed }),
    });
    if (!response.ok) {
      throw new Error("Failed to update task");
    }
    return response.json();
  }

  async deleteTask(id: number): Promise<void> {
    const response = await fetch(`${this.baseUrl}/tasks/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Failed to delete task");
    }
  }

  async deleteCompletedTasks(): Promise<void> {
    const response = await fetch(`${this.baseUrl}/tasks/completed`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Failed to delete completed tasks");
    }
  }
}
