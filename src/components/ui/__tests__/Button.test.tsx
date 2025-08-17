import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Button from '../Button';

// Mock framer-motion to avoid animation-related issues in tests
vi.mock('framer-motion', () => ({
  motion: {
    button: ({ children, ...props }: any) => (
      <button {...props}>{children}</button>
    ),
  },
}));

describe('Button Component', () => {
  it('renders with default props', () => {
    render(<Button>Click me</Button>);
    
    const button = screen.getByRole('button', { name: 'Click me' });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('type', 'button');
    expect(button).not.toBeDisabled();
  });

  it('renders with custom type', () => {
    render(<Button type="submit">Submit</Button>);
    
    const button = screen.getByRole('button', { name: 'Submit' });
    expect(button).toHaveAttribute('type', 'submit');
  });

  it('renders with different variants', () => {
    const { rerender } = render(<Button variant="primary">Primary</Button>);
    expect(screen.getByRole('button', { name: 'Primary' })).toBeInTheDocument();

    rerender(<Button variant="secondary">Secondary</Button>);
    expect(screen.getByRole('button', { name: 'Secondary' })).toBeInTheDocument();

    rerender(<Button variant="outline">Outline</Button>);
    expect(screen.getByRole('button', { name: 'Outline' })).toBeInTheDocument();

    rerender(<Button variant="ghost">Ghost</Button>);
    expect(screen.getByRole('button', { name: 'Ghost' })).toBeInTheDocument();
  });

  it('renders with different sizes', () => {
    const { rerender } = render(<Button size="sm">Small</Button>);
    expect(screen.getByRole('button', { name: 'Small' })).toBeInTheDocument();

    rerender(<Button size="md">Medium</Button>);
    expect(screen.getByRole('button', { name: 'Medium' })).toBeInTheDocument();

    rerender(<Button size="lg">Large</Button>);
    expect(screen.getByRole('button', { name: 'Large' })).toBeInTheDocument();
  });

  it('renders with full width', () => {
    render(<Button fullWidth>Full Width</Button>);
    
    const button = screen.getByRole('button', { name: 'Full Width' });
    expect(button).toHaveClass('w-full');
  });

  it('renders with custom className', () => {
    render(<Button className="custom-class">Custom</Button>);
    
    const button = screen.getByRole('button', { name: 'Custom' });
    expect(button).toHaveClass('custom-class');
  });

  it('renders with icon on left', () => {
    const icon = <span data-testid="icon">🚀</span>;
    render(<Button icon={icon} iconPosition="left">With Icon</Button>);
    
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    // The button name includes the icon emoji when icon is on the left
    expect(screen.getByRole('button', { name: '🚀 With Icon' })).toBeInTheDocument();
  });

  it('renders with icon on right', () => {
    const icon = <span data-testid="icon">🚀</span>;
    render(<Button icon={icon} iconPosition="right">With Icon</Button>);
    
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    // The button name includes the icon emoji when icon is on the right
    expect(screen.getByRole('button', { name: 'With Icon 🚀' })).toBeInTheDocument();
  });

  it('renders in loading state', () => {
    render(<Button loading>Loading</Button>);
    
    // The button name includes the loading text
    const button = screen.getByRole('button', { name: 'Loading...' });
    expect(button).toBeDisabled();
    expect(screen.getByText('Loading...')).toBeInTheDocument();
    // The animate-spin class is on the loading spinner div, not the button
    expect(screen.getByRole('button').querySelector('.animate-spin')).toBeInTheDocument();
  });

  it('renders with custom loading text', () => {
    render(<Button loading loadingText="Please wait...">Loading</Button>);
    
    expect(screen.getByText('Please wait...')).toBeInTheDocument();
  });

  it('renders in disabled state', () => {
    render(<Button disabled>Disabled</Button>);
    
    const button = screen.getByRole('button', { name: 'Disabled' });
    expect(button).toBeDisabled();
  });

  it('calls onClick when clicked and not disabled', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Clickable</Button>);
    
    const button = screen.getByRole('button', { name: 'Clickable' });
    fireEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('does not call onClick when disabled', () => {
    const handleClick = vi.fn();
    render(<Button disabled onClick={handleClick}>Disabled</Button>);
    
    const button = screen.getByRole('button', { name: 'Disabled' });
    fireEvent.click(button);
    
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('does not call onClick when loading', () => {
    const handleClick = vi.fn();
    render(<Button loading onClick={handleClick}>Loading</Button>);
    
    // The button name includes the loading text
    const button = screen.getByRole('button', { name: 'Loading...' });
    fireEvent.click(button);
    
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('renders children correctly', () => {
    render(
      <Button>
        <span>Complex</span> <strong>Content</strong>
      </Button>
    );
    
    expect(screen.getByText('Complex')).toBeInTheDocument();
    expect(screen.getByText('Content')).toBeInTheDocument();
  });

  it('applies correct base classes', () => {
    render(<Button>Test</Button>);
    
    const button = screen.getByRole('button', { name: 'Test' });
    expect(button).toHaveClass('inline-flex');
    expect(button).toHaveClass('items-center');
    expect(button).toHaveClass('justify-center');
    expect(button).toHaveClass('font-semibold');
    expect(button).toHaveClass('rounded-lg');
    expect(button).toHaveClass('transition-all');
    expect(button).toHaveClass('duration-200');
  });

  it('applies correct focus styles', () => {
    render(<Button>Test</Button>);
    
    const button = screen.getByRole('button', { name: 'Test' });
    expect(button).toHaveClass('focus:outline-none');
    expect(button).toHaveClass('focus:ring-2');
    expect(button).toHaveClass('focus:ring-green-500');
    expect(button).toHaveClass('focus:ring-offset-2');
  });

  it('applies correct disabled styles', () => {
    render(<Button disabled>Test</Button>);
    
    const button = screen.getByRole('button', { name: 'Test' });
    expect(button).toHaveClass('disabled:opacity-50');
    expect(button).toHaveClass('disabled:cursor-not-allowed');
  });
});
