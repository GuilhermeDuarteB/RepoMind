// define os estados possíveis das tarefas
export type TaskStatus =
  | "Backlog"
  | "Todo"
  | "InProgress"
  | "InReview"
  | "Done";

// define as prioridades possíveis
export type TaskPriority = "Low" | "Medium" | "High" | "Urgent";

// define os dados enviados para criar uma tarefa
export interface CreateTaskRequest {
  title: string;
  description: string | null;
  priority: TaskPriority;
  dueAt: string | null;
}

// define os dados das tarefas recebidos da api
export interface TaskResponse {
  id: string;
  workspaceId: string;
  projectId: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  dueAt: string | null;
  createdAt: string;
  updatedAt: string;
}
