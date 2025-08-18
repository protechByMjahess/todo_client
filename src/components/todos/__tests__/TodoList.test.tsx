import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import TodoList from '../TodoList';
import { Todo } from '@/types/todo';

// Mock framer-motion
vi.mock('framer-motion', () => ({
	motion: {
		div: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => {
			// eslint-disable-next-line @typescript-eslint/no-unused-vars
			const { whileHover, whileTap, initial, animate, transition, exit, ...rest } = props;
			return <div {...rest}>{children}</div>;
		},
	},
	AnimatePresence: ({ children }: React.PropsWithChildren<Record<string, unknown>>) => <>{children}</>,
}));

// Mock child TodoItem to avoid testing its internals here
vi.mock('../TodoItem', () => ({
	default: ({ todo }: { todo: Todo }) => <div data-testid="todo-item">{todo.title}</div>,
}));

describe('TodoList', () => {
	const baseTodo = (id: number, title: string): Todo => ({
		id: String(id),
		title,
		description: 'desc',
		dueDate: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
		completed: false,
		isPinned: false,
		createdAt: new Date().toISOString(),
		updatedAt: new Date().toISOString(),
		userId: 'user',
		priority: 1,
	});

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('renders empty state with default message', () => {
		render(
			<TodoList
				todos={[]}
				onEdit={vi.fn()}
				onToggleCompletion={vi.fn()}
				onPin={vi.fn()}
				onDelete={vi.fn()}
				isOverdue={() => false}
			/>
		);

		expect(screen.getByText('No todos found')).toBeInTheDocument();
	});

	it('renders provided empty message and action', () => {
		render(
			<TodoList
				todos={[]}
				onEdit={vi.fn()}
				onToggleCompletion={vi.fn()}
				onPin={vi.fn()}
				onDelete={vi.fn()}
				isOverdue={() => false}
				emptyMessage="Nothing here yet"
				emptyAction={<button>New Todo</button>}
			/>
		);

		expect(screen.getByText('Nothing here yet')).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'New Todo' })).toBeInTheDocument();
	});

	it('renders list of todo items', () => {
		const todos = [
			baseTodo(1, 'A'),
			baseTodo(2, 'B'),
			baseTodo(3, 'C'),
		];

		render(
			<TodoList
				todos={todos}
				onEdit={vi.fn()}
				onToggleCompletion={vi.fn()}
				onPin={vi.fn()}
				onDelete={vi.fn()}
				isOverdue={() => false}
			/>
		);

		expect(screen.getAllByTestId('todo-item')).toHaveLength(3);
		expect(screen.getByText('A')).toBeInTheDocument();
		expect(screen.getByText('B')).toBeInTheDocument();
		expect(screen.getByText('C')).toBeInTheDocument();
	});
});
