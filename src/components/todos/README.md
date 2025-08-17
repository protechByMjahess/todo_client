# Reusable Todo Components

This directory contains reusable components for displaying and managing todos throughout the application.

## Components

### TodoItem
A reusable component that displays a single todo item with all its functionality.

**Props:**
- `todo: Todo` - The todo object to display
- `index: number` - The index of the todo in the list (used for animations)
- `onEdit: (todo: Todo) => void` - Callback when edit button is clicked
- `onToggleCompletion: (todo: Todo) => void` - Callback when completion status is toggled
- `onDelete: (todo: Todo) => void` - Callback when delete button is clicked
- `isOverdue: (dueDate: string) => boolean` - Function to determine if a todo is overdue

**Features:**
- Responsive design with mobile-first approach
- Priority indicators with color coding
- Completion status display
- Overdue warnings
- Edit, complete/reopen, and delete actions
- Smooth animations with Framer Motion

**Usage:**
```tsx
import TodoItem from '@/components/todos/TodoItem';

<TodoItem
  todo={todo}
  index={0}
  onEdit={handleEdit}
  onToggleCompletion={handleToggle}
  onDelete={handleDelete}
  isOverdue={isOverdue}
/>
```

### TodoList
A container component that renders a list of todos using TodoItem components.

**Props:**
- `todos: Todo[]` - Array of todos to display
- `onEdit: (todo: Todo) => void` - Callback for edit actions
- `onToggleCompletion: (todo: Todo) => void` - Callback for completion toggle
- `onDelete: (todo: Todo) => void` - Callback for delete actions
- `isOverdue: (dueDate: string) => boolean` - Function to check overdue status
- `emptyMessage?: string` - Custom message when no todos exist
- `emptyAction?: React.ReactNode` - Optional action button when list is empty

**Features:**
- Handles empty state with customizable message and action
- Consistent styling and animations
- Reusable across different parts of the application

**Usage:**
```tsx
import TodoList from '@/components/todos/TodoList';

<TodoList
  todos={todos}
  onEdit={handleEdit}
  onToggleCompletion={handleToggle}
  onDelete={handleDelete}
  isOverdue={isOverdue}
  emptyMessage="No todos found"
  emptyAction={<Button>Create Todo</Button>}
/>
```

## Types

All components use the shared `Todo` interface from `@/types/todo`:

```tsx
interface Todo {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
  userId: string;
  priority: number;
}
```

## Styling

Components use Tailwind CSS classes and are designed to be responsive:
- Mobile-first design approach
- Consistent spacing and typography
- Hover effects and transitions
- Priority-based color coding
- Status indicators with appropriate colors

## Animation

Components use Framer Motion for smooth animations:
- Staggered entrance animations for list items
- Hover effects and transitions
- Smooth state changes

## Reusability

These components are designed to be used in various contexts:
- Dashboard views
- Search results
- Filtered lists
- Different page layouts
- Modal or sidebar displays

## Example Use Cases

1. **Dashboard Overview**: Display recent or important todos
2. **Search Results**: Show filtered todo results
3. **Category Views**: Display todos by priority or status
4. **Mobile Views**: Responsive todo lists for mobile devices
5. **Embedded Lists**: Todo lists within other components or pages
