import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import TodoItem from '../TodoItem';
import { Todo } from '@/types/todo';

// Mock framer-motion to avoid whileHover/whileTap DOM warnings
vi.mock('framer-motion', () => ({
	motion: {
		div: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => {
			// strip framer-motion props
			// eslint-disable-next-line @typescript-eslint/no-unused-vars
			const { whileHover, whileTap, initial, animate, transition, exit, ...rest } = props;
			return <div {...rest}>{children}</div>;
		},
		button: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => {
			// eslint-disable-next-line @typescript-eslint/no-unused-vars
			const { whileHover, whileTap, initial, animate, transition, exit, ...rest } = props;
			return <button {...rest}>{children}</button>;
		},
		p: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => <p {...props}>{children}</p>,
	},
	AnimatePresence: ({ children }: React.PropsWithChildren<Record<string, unknown>>) => <>{children}</>,
}));

describe('TodoItem', () => {
	const baseTodo: Todo = {
		id: '1',
		title: 'Test Todo',
		description: 'This is a test description',
		dueDate: new Date(Date.now() + 60 * 60 * 1000).toISOString(),
		completed: false,
		isPinned: false,
		createdAt: new Date().toISOString(),
		updatedAt: new Date().toISOString(),
		userId: 'user_1',
		priority: 2,
	};

	const noop = vi.fn();
	const notOverdue = () => false;
	const isOverdue = () => true;

	beforeEach(() => {
		vi.clearAllMocks();
	});

	it('renders title, description, and priority label', () => {
		render(
			<TodoItem
				todo={baseTodo}
				index={0}
				onEdit={noop}
				onToggleCompletion={noop}
				onPin={noop}
				onDelete={noop}
				isOverdue={notOverdue}
			/>
		);

		expect(screen.getByText('Test Todo')).toBeInTheDocument();
		expect(screen.getByText('This is a test description')).toBeInTheDocument();
		// Priority 2 => 📋 Medium
		expect(screen.getByText('📋 Medium')).toBeInTheDocument();
	});

	it('shows badges for completed, pinned, and overdue states', () => {
		const todoCompletedPinned: Todo = { ...baseTodo, completed: true, isPinned: true };
		render(
			<TodoItem
				todo={todoCompletedPinned}
				index={1}
				onEdit={noop}
				onToggleCompletion={noop}
				onPin={noop}
				onDelete={noop}
				isOverdue={notOverdue}
			/>
		);

		expect(screen.getByText('✅ Completed')).toBeInTheDocument();
		expect(screen.getByText('📌 Pinned')).toBeInTheDocument();
	});

	it('shows overdue badge when due date has passed and not completed', () => {
		const overdueTodo: Todo = { ...baseTodo, completed: false };
		render(
			<TodoItem
				todo={overdueTodo}
				index={2}
				onEdit={noop}
				onToggleCompletion={noop}
				onPin={noop}
				onDelete={noop}
				isOverdue={isOverdue}
			/>
		);

		expect(screen.getByText('🚨 Overdue')).toBeInTheDocument();
	});

	it('invokes callbacks when action buttons are clicked', async () => {
		const user = userEvent.setup();
		const onEdit = vi.fn();
		const onToggleCompletion = vi.fn();
		const onPin = vi.fn();
		const onDelete = vi.fn();

		render(
			<TodoItem
				todo={baseTodo}
				index={0}
				onEdit={onEdit}
				onToggleCompletion={onToggleCompletion}
				onPin={onPin}
				onDelete={onDelete}
				isOverdue={notOverdue}
			/>
		);

		await user.click(screen.getByRole('button', { name: /Edit/i }));
		expect(onEdit).toHaveBeenCalledWith(baseTodo);

		await user.click(screen.getByRole('button', { name: /Pin/i }));
		expect(onPin).toHaveBeenCalledWith(baseTodo);

		await user.click(screen.getByRole('button', { name: /Complete/i }));
		expect(onToggleCompletion).toHaveBeenCalledWith(baseTodo);

		await user.click(screen.getByRole('button', { name: /Delete/i }));
		expect(onDelete).toHaveBeenCalledWith(baseTodo);
	});
});
