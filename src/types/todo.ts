export interface Todo {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
  isPinned: boolean;
  createdAt: string;
  updatedAt: string;
  userId: string;
  priority: number;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginatedResponse {
  data: Todo[];
  meta: PaginationMeta;
}
