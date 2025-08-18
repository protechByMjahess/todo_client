import '@testing-library/jest-dom';
import { vi, beforeEach, afterEach } from 'vitest';
import React from 'react';

// Mock Next.js router
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => '/',
}));

// Mock Next.js image component
vi.mock('next/image', () => ({
  default: ({ src, alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => {
    return React.createElement('img', { src, alt, ...props });
  },
}));

// Mock Framer Motion to fix whileHover and whileTap warnings
vi.mock('framer-motion', () => {
  // Helper function to filter out Framer Motion specific props
  const filterMotionProps = (props: Record<string, unknown>) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const {
      whileHover,
      whileTap,
      animate,
      initial,
      exit,
      transition,
      variants,
      layout,
      drag,
      dragConstraints,
      dragElastic,
      dragMomentum,
      dragPropagation,
      dragSnapToOrigin,
      dragTransition,
      onDrag,
      onDragEnd,
      onDragStart,
      onDragTransition,
      onHoverStart,
      onHoverEnd,
      onTap,
      onTapStart,
      onTapCancel,
      onAnimationStart,
      onAnimationComplete,
      onUpdate,
      onLayoutAnimationComplete,
      onViewportEnter,
      onViewportLeave,
      viewport,
      ...domProps
    } = props;
    
    return domProps;
  };

  // Create motion components for common HTML elements
  const createMotionComponent = (elementType: string) => {
    const MotionComponent = ({ children, ...props }: React.PropsWithChildren<Record<string, unknown>>) => {
      const filteredProps = filterMotionProps(props);
      return React.createElement(elementType, filteredProps, children);
    };
    MotionComponent.displayName = `motion.${elementType}`;
    return MotionComponent;
  };

  return {
    motion: {
      div: createMotionComponent('div'),
      button: createMotionComponent('button'),
      form: createMotionComponent('form'),
      span: createMotionComponent('span'),
      p: createMotionComponent('p'),
      h1: createMotionComponent('h1'),
      h2: createMotionComponent('h2'),
      h3: createMotionComponent('h3'),
      h4: createMotionComponent('h4'),
      h5: createMotionComponent('h5'),
      h6: createMotionComponent('h6'),
      label: createMotionComponent('label'),
      input: createMotionComponent('input'),
      textarea: createMotionComponent('textarea'),
      select: createMotionComponent('select'),
      option: createMotionComponent('option'),
      ul: createMotionComponent('ul'),
      ol: createMotionComponent('ol'),
      li: createMotionComponent('li'),
      section: createMotionComponent('section'),
      article: createMotionComponent('article'),
      header: createMotionComponent('header'),
      footer: createMotionComponent('footer'),
      nav: createMotionComponent('nav'),
      main: createMotionComponent('main'),
      aside: createMotionComponent('aside'),
    },
    AnimatePresence: (() => {
      const Component = ({ children }: React.PropsWithChildren<Record<string, unknown>>) => children;
      Component.displayName = 'AnimatePresence';
      return Component;
    })(),
    useAnimationControls: () => ({
      start: vi.fn(),
      stop: vi.fn(),
      set: vi.fn(),
    }),
    useMotionValue: (initial: unknown) => ({
      get: () => initial,
      set: vi.fn(),
      on: vi.fn(),
    }),
    useTransform: (value: { get: () => unknown }, transform: (val: unknown) => unknown) => ({
      get: () => transform(value.get()),
      on: vi.fn(),
    }),
  };
});

// Global test setup
beforeEach(() => {
  // Clear all mocks before each test
  vi.clearAllMocks();
  
  // Reset DOM
  document.body.innerHTML = '';
  document.head.innerHTML = '';
});

afterEach(() => {
  // Clean up after each test
  vi.resetAllMocks();
  
  // Clean up any timers
  vi.clearAllTimers();
});
