# Testing Guide

This project uses [Vitest](https://vitest.dev/) as the test runner and [@testing-library/react](https://testing-library.com/docs/react-testing-library/intro/) for testing React components.

## Setup

The testing environment is already configured with:
- **Vitest** - Fast test runner
- **@testing-library/react** - React component testing utilities
- **jsdom** - DOM environment for Node.js
- **@testing-library/jest-dom** - Custom Jest matchers for DOM elements

## Running Tests

### Development Mode (Watch Mode)
```bash
npm run test
```
This runs tests in watch mode, automatically re-running when files change.

### Run Tests Once
```bash
npm run test:run
```
This runs all tests once and exits.

### Run Tests with UI
```bash
npm run test:ui
```
This opens the Vitest UI for a better testing experience.

### Run Tests with Coverage
```bash
npm run test:coverage
```
This generates a coverage report showing which parts of your code are tested.

## Test Structure

### Component Tests
Component tests are located in `src/components/*/__tests__/` directories and follow the naming convention `ComponentName.test.tsx`.

### Test Utilities
- `src/__tests__/setup.ts` - Global test setup and mocks
- `src/__tests__/utils/test-utils.tsx` - Custom render functions and test helpers

## Writing Tests

### Basic Component Test Structure
```tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ComponentName from '../ComponentName';

describe('ComponentName', () => {
  it('renders correctly', () => {
    render(<ComponentName />);
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('handles user interactions', () => {
    const handleClick = vi.fn();
    render(<ComponentName onClick={handleClick} />);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### Testing Best Practices

1. **Test Behavior, Not Implementation**
   - Focus on what the component does, not how it does it
   - Test user interactions and outcomes

2. **Use Semantic Queries**
   - Prefer `getByRole`, `getByLabelText`, `getByText` over `getByTestId`
   - Only use `getByTestId` for elements that can't be queried semantically

3. **Test Accessibility**
   - Ensure components are accessible by testing ARIA attributes
   - Test keyboard navigation where applicable

4. **Mock External Dependencies**
   - Mock API calls, router functions, and external libraries
   - Use `vi.mock()` for module mocking

5. **Test Edge Cases**
   - Test error states, loading states, and empty states
   - Test boundary conditions and invalid inputs

## Current Test Coverage

### Button Component (`src/components/ui/__tests__/Button.test.tsx`)
The Button component is fully tested with coverage for:
- ✅ All prop variations (type, variant, size, disabled, loading)
- ✅ User interactions (click events)
- ✅ Accessibility attributes
- ✅ CSS classes and styling
- ✅ Icon positioning and rendering
- ✅ Loading states and disabled states
- ✅ Event handling (onClick with proper disabled states)

## Adding New Tests

When adding new components or features:

1. Create a `__tests__` directory in the component's folder
2. Name test files as `ComponentName.test.tsx`
3. Follow the existing test patterns and structure
4. Ensure good test coverage for all props and interactions
5. Add tests for accessibility and edge cases

## Mocking

### Next.js Router
```tsx
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    // ... other router methods
  }),
}));
```

### Framer Motion
```tsx
vi.mock('framer-motion', () => ({
  motion: {
    button: ({ children, ...props }: any) => (
      <button {...props}>{children}</button>
    ),
  },
}));
```

## Troubleshooting

### Common Issues

1. **Test Environment Not Set Up**
   - Ensure `jsdom` is installed and configured
   - Check that `vitest.config.ts` is properly configured

2. **Component Not Rendering**
   - Check for missing providers (Redux, Router, etc.)
   - Use the custom `render` function from test-utils

3. **Async Operations**
   - Use `waitFor` for asynchronous operations
   - Mock timers with `vi.useFakeTimers()` when needed

4. **CSS Classes Not Found**
   - Ensure `css: true` is set in Vitest config
   - Check that Tailwind classes are properly processed

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Jest DOM Matchers](https://github.com/testing-library/jest-dom)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
