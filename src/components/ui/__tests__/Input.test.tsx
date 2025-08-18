import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event';
import Input from '../Input';

// Mock framer-motion to avoid animation-related issues in tests
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => <div {...props}>{children}</div>,
    p: ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => <p {...props}>{children}</p>,
  },
}));

describe('Input Component', () => {
  const defaultProps = {
    id: 'test-input',
    label: 'Test Label',
    value: '',
    onChange: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders with default props', () => {
    render(<Input {...defaultProps} />);
    
    expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'text');
  });

  it('renders with custom type', () => {
    render(<Input {...defaultProps} type="email" />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('type', 'email');
  });

  it('renders with placeholder', () => {
    render(<Input {...defaultProps} placeholder="Enter text here" />);
    
    expect(screen.getByPlaceholderText('Enter text here')).toBeInTheDocument();
  });

  it('renders with required indicator', () => {
    render(<Input {...defaultProps} required />);
    
    expect(screen.getByText('*')).toBeInTheDocument();
    expect(screen.getByText('*')).toHaveClass('text-red-500');
  });

  it('renders with maxLength attribute', () => {
    render(<Input {...defaultProps} maxLength={50} />);
    
    expect(screen.getByRole('textbox')).toHaveAttribute('maxLength', '50');
  });

  it('calls onChange when input value changes', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    
    render(<Input {...defaultProps} onChange={onChange} />);
    
    const input = screen.getByRole('textbox');
    await user.type(input, 'test');
    
    // user.type calls onChange for each character, so we check the last call
    expect(onChange).toHaveBeenLastCalledWith('t');
    expect(onChange).toHaveBeenCalledTimes(4); // 4 characters typed
    expect(onChange).toHaveBeenNthCalledWith(1, 't');
    expect(onChange).toHaveBeenNthCalledWith(2, 'e');
    expect(onChange).toHaveBeenNthCalledWith(3, 's');
    expect(onChange).toHaveBeenNthCalledWith(4, 't');
  });

  it('renders password input with toggle button', () => {
    render(<Input {...defaultProps} type="password" />);
    
    const input = screen.getByLabelText('Test Label');
    expect(input).toHaveAttribute('type', 'password');
    
    const toggleButton = screen.getByRole('button');
    expect(toggleButton).toBeInTheDocument();
    expect(toggleButton).toHaveTextContent('👁️‍🗨️');
  });

  it('toggles password visibility when toggle button is clicked', async () => {
    const user = userEvent.setup();
    
    render(<Input {...defaultProps} type="password" />);
    
    const input = screen.getByLabelText('Test Label');
    const toggleButton = screen.getByRole('button');
    
    // Initially password type
    expect(input).toHaveAttribute('type', 'password');
    
    // Click toggle button
    await user.click(toggleButton);
    
    // Should now be text type
    expect(input).toHaveAttribute('type', 'text');
    expect(toggleButton).toHaveTextContent('👁️');
    
    // Click again to hide password
    await user.click(toggleButton);
    
    // Should be password type again
    expect(input).toHaveAttribute('type', 'password');
    expect(toggleButton).toHaveTextContent('👁️‍🗨️');
  });

  it('renders error state correctly', () => {
    render(<Input {...defaultProps} error="This field is required" />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('border-red-300', 'bg-red-50');
    
    expect(screen.getByText('This field is required')).toBeInTheDocument();
    expect(screen.getByText('This field is required')).toHaveClass('text-red-600');
  });

  it('renders validation success state correctly', () => {
    render(
      <Input 
        {...defaultProps} 
        value="test value" 
        showValidation={true} 
      />
    );
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('border-green-400', 'bg-green-50');
    
    expect(screen.getByText('✓')).toBeInTheDocument();
  });

  it('applies custom className', () => {
    render(<Input {...defaultProps} className="custom-class" />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('custom-class');
  });

  it('handles focus and blur events', async () => {
    const user = userEvent.setup();
    
    render(<Input {...defaultProps} />);
    
    const input = screen.getByRole('textbox');
    
    // Focus the input
    await user.click(input);
    expect(input).toHaveFocus();
    
    // Blur the input
    await user.tab();
    expect(input).not.toHaveFocus();
  });

  it('renders with different input types', () => {
    const { rerender } = render(<Input {...defaultProps} type="text" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'text');
    
    rerender(<Input {...defaultProps} type="email" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email');
    
    rerender(<Input {...defaultProps} type="number" />);
    expect(screen.getByRole('spinbutton')).toHaveAttribute('type', 'number');
    
    rerender(<Input {...defaultProps} type="password" />);
    expect(screen.getByLabelText('Test Label')).toHaveAttribute('type', 'password');
  });

  it('shows validation checkmark only when showValidation is true and has value', () => {
    const { rerender } = render(<Input {...defaultProps} value="test" showValidation={false} />);
    expect(screen.queryByText('✓')).not.toBeInTheDocument();
    
    rerender(<Input {...defaultProps} value="test" showValidation={true} />);
    expect(screen.getByText('✓')).toBeInTheDocument();
    
    rerender(<Input {...defaultProps} value="" showValidation={true} />);
    expect(screen.queryByText('✓')).not.toBeInTheDocument();
  });

  it('applies correct base classes', () => {
    render(<Input {...defaultProps} />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('w-full', 'px-4', 'py-3', 'border', 'rounded-lg');
    expect(input).toHaveClass('focus:ring-2', 'focus:ring-green-500', 'focus:border-transparent');
    expect(input).toHaveClass('transition-all', 'duration-200', 'placeholder-gray-400', 'text-gray-900');
  });

  it('applies correct error state classes', () => {
    render(<Input {...defaultProps} error="Error message" />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('border-red-300', 'bg-red-50');
  });

  it('applies correct success state classes', () => {
    render(<Input {...defaultProps} value="test" showValidation={true} />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('border-green-400', 'bg-green-50');
  });

  it('applies correct hover state classes', () => {
    render(<Input {...defaultProps} />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('hover:border-green-400');
  });

  it('renders label with correct classes', () => {
    render(<Input {...defaultProps} />);
    
    const label = screen.getByText('Test Label');
    expect(label).toHaveClass('block', 'text-sm', 'font-medium', 'text-gray-700', 'mb-2');
  });

  it('handles empty string value correctly', () => {
    render(<Input {...defaultProps} value="" />);
    
    const input = screen.getByRole('textbox');
    expect(input).toHaveValue('');
  });

  it('handles whitespace-only value correctly', () => {
    render(<Input {...defaultProps} value="   " showValidation={true} />);
    
    // Should not show validation success for whitespace-only values
    expect(screen.queryByText('✓')).not.toBeInTheDocument();
  });
});
