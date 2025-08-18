# Testing Strategy

This document outlines the comprehensive testing strategy for TaskMaster, including testing approaches, methodologies, tools, and best practices to ensure high-quality, reliable code.

## 🎯 Testing Philosophy

### 1. **Quality First Approach**
- **Prevention over Detection**: Catch issues early in development
- **Automated Testing**: Reduce manual testing effort
- **Continuous Quality**: Integrate testing into development workflow
- **User-Centric Testing**: Focus on user experience and functionality

### 2. **Testing Pyramid**
```
        /\
       /  \     E2E Tests (Few, Slow, Expensive)
      /____\
     /      \   Integration Tests (Some, Medium, Medium)
    /________\
   /          \  Unit Tests (Many, Fast, Cheap)
  /____________\
```

### 3. **Testing Principles**
- **Test Behavior, Not Implementation**: Focus on what the code does, not how
- **Fast Feedback Loop**: Quick test execution for rapid development
- **Reliable Tests**: Tests that don't flake or fail intermittently
- **Maintainable Tests**: Easy to understand and update

## 🧪 Testing Types & Coverage

### 1. **Unit Testing (70% of tests)**
- **Purpose**: Test individual functions and components in isolation
- **Coverage Target**: 90%+ code coverage
- **Speed**: < 100ms per test
- **Scope**: Individual functions, components, utilities

#### **What to Unit Test**
- ✅ **Pure Functions**: Utility functions, formatters, validators
- ✅ **Component Logic**: Component state changes, event handlers
- ✅ **Redux Slices**: Actions, reducers, selectors
- ✅ **Service Functions**: API calls, data transformations
- ❌ **External Dependencies**: Third-party libraries, APIs
- ❌ **Integration Points**: Component interactions, API integrations

#### **Unit Test Examples**
```typescript
// Testing a utility function
describe('formatDate', () => {
  it('formats date correctly', () => {
    const date = new Date('2024-01-15');
    expect(formatDate(date)).toBe('Jan 15, 2024');
  });

  it('handles invalid date', () => {
    expect(formatDate(null)).toBe('Invalid Date');
  });
});

// Testing a component
describe('Button', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button')).toHaveTextContent('Click me');
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### 2. **Integration Testing (20% of tests)**
- **Purpose**: Test component interactions and API integrations
- **Coverage Target**: Critical user flows
- **Speed**: < 1 second per test
- **Scope**: Component interactions, API calls, form submissions

#### **What to Integration Test**
- ✅ **Form Submissions**: Complete form workflows
- ✅ **API Integrations**: Service layer with mocked APIs
- ✅ **Component Interactions**: Parent-child component communication
- ✅ **User Flows**: Multi-step user journeys
- ❌ **External Services**: Real API calls, database operations

#### **Integration Test Examples**
```typescript
// Testing form submission flow
describe('AddTodoForm Integration', () => {
  it('submits form and updates store', async () => {
    const mockTodo = { title: 'Test Todo', description: 'Test Description' };
    const mockApi = vi.fn().mockResolvedValue(mockTodo);
    
    render(
      <Provider store={store}>
        <AddTodoForm onSubmit={mockApi} />
      </Provider>
    );

    // Fill form
    fireEvent.change(screen.getByLabelText('Title'), {
      target: { value: mockTodo.title }
    });
    fireEvent.change(screen.getByLabelText('Description'), {
      target: { value: mockTodo.description }
    });

    // Submit form
    fireEvent.click(screen.getByRole('button', { name: 'Create Todo' }));

    // Verify API call
    await waitFor(() => {
      expect(mockApi).toHaveBeenCalledWith(mockTodo);
    });

    // Verify store update
    expect(store.getState().todos.items).toContain(mockTodo);
  });
});
```

### 3. **End-to-End Testing (10% of tests)**
- **Purpose**: Test complete user workflows from start to finish
- **Coverage Target**: Critical user journeys
- **Speed**: < 30 seconds per test
- **Scope**: Full application workflows, user scenarios

#### **What to E2E Test**
- ✅ **User Registration**: Complete signup flow
- ✅ **User Authentication**: Login and logout flows
- ✅ **Todo Management**: Create, read, update, delete todos
- ✅ **Critical Paths**: Main user workflows
- ❌ **Edge Cases**: Rare scenarios, error conditions

#### **E2E Test Examples**
```typescript
// Testing complete user registration flow
describe('User Registration E2E', () => {
  it('allows user to register and access dashboard', async () => {
    // Navigate to signup page
    await page.goto('/signup');
    
    // Fill registration form
    await page.fill('[data-testid="email"]', 'test@example.com');
    await page.fill('[data-testid="password"]', 'password123');
    await page.fill('[data-testid="confirm-password"]', 'password123');
    
    // Submit form
    await page.click('[data-testid="submit-button"]');
    
    // Verify email verification page
    await expect(page).toHaveText('Check your email');
    
    // Mock email verification (in test environment)
    await page.goto('/verify-email?token=test-token');
    
    // Verify redirect to dashboard
    await expect(page).toHaveURL('/dashboard');
    await expect(page).toHaveText('Welcome to your dashboard');
  });
});
```

## 🛠️ Testing Tools & Infrastructure

### 1. **Test Runner: Vitest**
- **Fast Execution**: Native ESM support, parallel execution
- **Watch Mode**: Automatic test re-running during development
- **Coverage Reports**: Built-in coverage reporting
- **TypeScript Support**: Native TypeScript support
- **React Testing**: Optimized for React component testing

#### **Vitest Configuration**
```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/__tests__/setup.ts'],
    globals: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'src/__tests__/',
        '**/*.d.ts',
        '**/*.config.*'
      ]
    }
  }
});
```

### 2. **React Testing Library**
- **User-Centric Testing**: Test components as users interact with them
- **Accessibility Testing**: Built-in accessibility testing utilities
- **Semantic Queries**: Query elements by their semantic meaning
- **Event Simulation**: Realistic user interaction simulation

#### **Testing Library Setup**
```typescript
// src/__tests__/setup.ts
import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock Next.js router
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn(),
    prefetch: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => '/',
}));

// Mock Framer Motion
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    button: ({ children, ...props }: any) => <button {...props}>{children}</button>,
    form: ({ children, ...props }: any) => <form {...props}>{children}</form>,
  },
}));
```

### 3. **Mocking & Stubbing**
- **MSW (Mock Service Worker)**: API mocking for integration tests
- **Vitest Mocks**: Module and function mocking
- **Test Utilities**: Custom mock helpers and utilities

#### **Mocking Examples**
```typescript
// Mock API responses
const mockApiResponse = {
  success: true,
  data: { id: 1, title: 'Test Todo' }
};

// Mock fetch
global.fetch = vi.fn().mockResolvedValue({
  json: vi.fn().mockResolvedValue(mockApiResponse),
  ok: true,
  status: 200
});

// Mock Redux store
const mockStore = configureStore({
  reducer: {
    auth: authReducer,
    todos: todosReducer
  },
  preloadedState: {
    auth: { isAuthenticated: true, user: mockUser },
    todos: { items: [], loading: false }
  }
});
```

## 📊 Testing Metrics & Coverage

### 1. **Code Coverage Targets**
- **Overall Coverage**: 90%+
- **Critical Paths**: 95%+
- **Business Logic**: 95%+
- **UI Components**: 85%+
- **Utilities**: 95%+

### 2. **Coverage Reports**
```bash
# Generate coverage report
npm run test:coverage

# Coverage output
----------|---------|----------|---------|---------|-------------------
File      | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s
----------|---------|----------|---------|---------|-------------------
All files |    92.5 |     89.2 |    94.1 |    92.5 |
----------|---------|----------|---------|---------|-------------------
```

### 3. **Quality Metrics**
- **Test Execution Time**: < 30 seconds for full suite
- **Test Reliability**: < 1% flaky tests
- **Test Maintenance**: < 10% of development time
- **Bug Detection**: 80%+ of bugs caught by tests

## 🔄 Testing Workflow

### 1. **Development Workflow**
```
Write Code → Write Tests → Run Tests → Fix Issues → Commit Code
```

### 2. **Pre-commit Testing**
```bash
# Pre-commit hooks
npm run lint          # Code quality checks
npm run type-check    # TypeScript validation
npm run test:run      # Quick test execution
npm run build         # Build verification
```

### 3. **Continuous Integration**
```yaml
# GitHub Actions example
name: Test Suite
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check
      - run: npm run test:coverage
      - run: npm run build
```

## 📝 Test Writing Guidelines

### 1. **Test Structure (AAA Pattern)**
```typescript
describe('ComponentName', () => {
  it('should do something specific', () => {
    // Arrange - Set up test data and conditions
    const mockData = { id: 1, name: 'Test' };
    const mockHandler = vi.fn();
    
    // Act - Execute the function or action
    render(<Component data={mockData} onAction={mockHandler} />);
    fireEvent.click(screen.getByRole('button'));
    
    // Assert - Verify the expected outcome
    expect(mockHandler).toHaveBeenCalledWith(mockData);
    expect(screen.getByText('Success')).toBeInTheDocument();
  });
});
```

### 2. **Naming Conventions**
- **Test Files**: `ComponentName.test.tsx`
- **Test Suites**: `describe('ComponentName', () => {})`
- **Test Cases**: `it('should do something specific', () => {})`
- **Test IDs**: `data-testid="descriptive-name"`

### 3. **Test Data Management**
```typescript
// Test data factories
const createMockUser = (overrides = {}) => ({
  id: 1,
  email: 'test@example.com',
  name: 'Test User',
  ...overrides
});

const createMockTodo = (overrides = {}) => ({
  id: 1,
  title: 'Test Todo',
  description: 'Test Description',
  completed: false,
  priority: 1,
  dueDate: new Date('2024-12-31'),
  ...overrides
});
```

## 🚀 Performance Testing

### 1. **Bundle Size Testing**
```bash
# Analyze bundle size
npm run build
npm run analyze

# Bundle size limits
# Main bundle: < 200KB
# Vendor bundle: < 500KB
# Total bundle: < 1MB
```

### 2. **Performance Benchmarks**
```typescript
// Performance testing
describe('Performance', () => {
  it('renders large lists efficiently', () => {
    const largeList = Array.from({ length: 1000 }, (_, i) => ({
      id: i,
      title: `Todo ${i}`,
      description: `Description ${i}`
    }));

    const startTime = performance.now();
    render(<TodoList todos={largeList} />);
    const endTime = performance.now();

    expect(endTime - startTime).toBeLessThan(100); // < 100ms
  });
});
```

## 🔍 Testing Best Practices

### 1. **Do's**
- ✅ **Test User Behavior**: Focus on what users see and do
- ✅ **Use Semantic Queries**: Prefer `getByRole`, `getByLabelText`
- ✅ **Test Accessibility**: Ensure components are accessible
- ✅ **Mock External Dependencies**: Don't test third-party code
- ✅ **Write Maintainable Tests**: Clear, readable test code
- ✅ **Test Edge Cases**: Error states, boundary conditions

### 2. **Don'ts**
- ❌ **Test Implementation Details**: Don't test private methods
- ❌ **Over-Mock**: Don't mock everything, test real behavior
- ❌ **Write Brittle Tests**: Don't test specific CSS classes
- ❌ **Ignore Test Performance**: Don't write slow tests
- ❌ **Skip Error Testing**: Don't ignore error scenarios

### 3. **Test Organization**
```typescript
// Group related tests
describe('User Authentication', () => {
  describe('Login Form', () => {
    it('validates required fields');
    it('shows error for invalid credentials');
    it('redirects on successful login');
  });

  describe('Registration Form', () => {
    it('validates email format');
    it('ensures password strength');
    it('creates new user account');
  });
});
```

## 🐛 Debugging Tests

### 1. **Common Issues**
- **Component Not Rendering**: Check for missing providers
- **Async Operations**: Use `waitFor` for async behavior
- **Mock Issues**: Verify mock setup and cleanup
- **Environment Issues**: Check test environment configuration

### 2. **Debugging Tools**
```typescript
// Debug test rendering
screen.debug(); // Log DOM structure

// Debug specific elements
screen.debug(screen.getByRole('button'));

// Log test state
console.log('Store state:', store.getState());
console.log('Component props:', component.props);
```

### 3. **Troubleshooting Checklist**
- [ ] Test environment properly configured
- [ ] All required providers wrapped around component
- [ ] Mocks properly set up and cleaned up
- [ ] Async operations handled with `waitFor`
- [ ] Test data matches expected format
- [ ] No side effects between tests

## 📚 Testing Resources

### 1. **Documentation**
- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)

### 2. **Tools & Libraries**
- **Vitest**: Fast test runner
- **React Testing Library**: Component testing utilities
- **MSW**: API mocking
- **Testing Library Jest DOM**: Custom matchers

### 3. **Community Resources**
- Testing Library Discord
- React Testing Library GitHub discussions
- Vitest GitHub issues and discussions

---

## 📋 Testing Checklist

### Before Writing Tests
- [ ] Understand the component/function behavior
- [ ] Identify critical user interactions
- [ ] Plan test coverage strategy
- [ ] Set up test environment

### While Writing Tests
- [ ] Follow AAA pattern (Arrange, Act, Assert)
- [ ] Use semantic queries when possible
- [ ] Test both success and error scenarios
- [ ] Ensure tests are independent and isolated

### After Writing Tests
- [ ] Verify test coverage meets targets
- [ ] Check test execution time
- [ ] Ensure tests pass consistently
- [ ] Update documentation if needed

---

*This testing strategy ensures TaskMaster maintains high quality standards while providing fast feedback during development. Follow these guidelines to write effective, maintainable tests.*
