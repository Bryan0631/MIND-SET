export type Role = "admin" | "user";
export type State = "active" | "inactive";

export interface User {
  id?: string;
  name: string;
  lastname?: string;
  email: string;
  password: string;
  confirmPassword?: string;
  phone?: string;
  role?: Role;
  state?: State;
  session_token?: string;
}

export interface Task {
  id?: string;
  title: string;
  description?: string;
  assignedTo?: string;
  status?: "pending" | "in_progress" | "done";
  dueDate?: string;
}

export interface Training {
  id?: string;
  title: string;
  description?: string;
  assignedTo?: string;
  completed?: boolean;
  date?: string;
}

export interface ApiResponse {
  success: boolean;
  message: string;
  data?: any;
  error?: any;
}
