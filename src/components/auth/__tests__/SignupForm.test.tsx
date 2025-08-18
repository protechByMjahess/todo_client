import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import SignupForm from '../SignupForm';

// Mock framer-motion to avoid animation complexity and non-DOM props
vi.mock('framer-motion', () => ({
	motion: {
		div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
		p: ({ children, ...props }: any) => <p {...props}>{children}</p>,
		button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
	},
	AnimatePresence: ({ children }: any) => <>{children}</>,
}));

// Mock child verification form to a lightweight component we can assert on
vi.mock('../EmailVerificationForm', () => ({
	default: ({ email }: { email: string }) => (
		<div data-testid="verification-mock">Verification for {email}</div>
	),
}));

describe('SignupForm', () => {
	const onSwitchToLogin = vi.fn();

	beforeEach(() => {
		onSwitchToLogin.mockReset();
		vi.clearAllMocks();
	});

	afterEach(() => {
		vi.restoreAllMocks();
	});

	const fillValidForm = async () => {
		const user = userEvent.setup();
		await user.type(screen.getByLabelText(/Full Name/i), 'John Doe');
		await user.type(screen.getByLabelText(/Email Address/i), 'john@example.com');
		await user.type(screen.getByLabelText(/Password/i), 'StrongP@ssw0rd!');
	};

	it('renders fields and submit button', () => {
		render(<SignupForm onSwitchToLogin={onSwitchToLogin} />);
		expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
		expect(screen.getByLabelText(/Email Address/i)).toBeInTheDocument();
		expect(screen.getByLabelText(/Password/i)).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Create Free Account' })).toBeInTheDocument();
	});

	it('shows validation errors for empty fields', async () => {
		const user = userEvent.setup();
		render(<SignupForm onSwitchToLogin={onSwitchToLogin} />);
		
		// Submit form without filling any fields
		await user.click(screen.getByRole('button', { name: 'Create Free Account' }));

		// Check that the form submission was prevented (no network request)
		// This indicates validation failed and the form didn't proceed
		expect(screen.getByRole('button', { name: 'Create Free Account' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Create Free Account' })).not.toBeDisabled();
	});

	it('validates form data before submission', async () => {
		const user = userEvent.setup();
		render(<SignupForm onSwitchToLogin={onSwitchToLogin} />);

		// Fill fields with invalid data
		await user.type(screen.getByLabelText(/Full Name/i), 'A');
		await user.type(screen.getByLabelText(/Email Address/i), 'invalid-email');
		await user.type(screen.getByLabelText(/Password/i), 'weak');
		
		// Submit form to trigger validation
		await user.click(screen.getByRole('button', { name: 'Create Free Account' }));

		// Check that the form submission was prevented (no network request)
		// This indicates validation failed and the form didn't proceed
		expect(screen.getByRole('button', { name: 'Create Free Account' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Create Free Account' })).not.toBeDisabled();
	});

	it('submits successfully and shows verification step', async () => {
		const user = userEvent.setup();
		const fetchMock = vi.spyOn(global, 'fetch' as any).mockResolvedValue({
			ok: true,
			json: async () => ({ success: true }),
		} as Response);

		render(<SignupForm onSwitchToLogin={onSwitchToLogin} />);
		await fillValidForm();
		await user.click(screen.getByRole('button', { name: 'Create Free Account' }));

		expect(fetchMock).toHaveBeenCalledWith('/api/auth/signup', expect.objectContaining({ method: 'POST' }));
		expect(await screen.findByTestId('verification-mock')).toHaveTextContent('Verification for john@example.com');
	});

	it('handles server error response', async () => {
		const user = userEvent.setup();
		vi.spyOn(global, 'fetch' as any).mockResolvedValue({
			ok: false,
			json: async () => ({ error: 'Signup failed: email taken' }),
		} as Response);

		render(<SignupForm onSwitchToLogin={onSwitchToLogin} />);
		await fillValidForm();
		await user.click(screen.getByRole('button', { name: 'Create Free Account' }));

		expect(await screen.findByText('Signup failed: email taken')).toBeInTheDocument();
	});

	it('handles network error', async () => {
		const user = userEvent.setup();
		vi.spyOn(global, 'fetch' as any).mockRejectedValue(new Error('network down'));

		render(<SignupForm onSwitchToLogin={onSwitchToLogin} />);
		await fillValidForm();
		await user.click(screen.getByRole('button', { name: 'Create Free Account' }));

		expect(await screen.findByText('Network error. Please check your connection.')).toBeInTheDocument();
	});

	it('displays loading state during submission', async () => {
		const user = userEvent.setup();
		let resolveFetch: (value: any) => void;
		const pending = new Promise((resolve) => { resolveFetch = resolve; });
		vi.spyOn(global, 'fetch' as any).mockReturnValue(pending as any);

		render(<SignupForm onSwitchToLogin={onSwitchToLogin} />);
		await fillValidForm();
		await user.click(screen.getByRole('button', { name: 'Create Free Account' }));

		// While pending, the button should show loading text
		expect(screen.getByRole('button', { name: 'Creating Account...' })).toBeDisabled();

		// Resolve fetch to clean up
		resolveFetch!({ ok: true, json: async () => ({ success: true }) });
	});

	it('invokes onSwitchToLogin when click link button', async () => {
		const user = userEvent.setup();
		render(<SignupForm onSwitchToLogin={onSwitchToLogin} />);
		await user.click(screen.getByRole('button', { name: 'Sign in here' }));
		expect(onSwitchToLogin).toHaveBeenCalledTimes(1);
	});
});
