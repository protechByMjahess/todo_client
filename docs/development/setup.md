# Development Setup Guide

This guide provides comprehensive instructions for setting up your development environment for the TaskMaster project, including all necessary tools, configurations, and best practices.

## 🚀 Prerequisites

### **Required Software**

#### **Node.js & npm**
- **Node.js**: Version 18.0.0 or higher
- **npm**: Version 9.0.0 or higher
- **Alternative**: Yarn 1.22.0+ or pnpm 8.0.0+

#### **Git & Version Control**
- **Git**: Version 2.30.0 or higher
- **GitHub CLI**: For enhanced GitHub workflow (optional)

#### **Code Editor**
- **VS Code**: Recommended with extensions
- **Alternative**: WebStorm, Sublime Text, or Vim/Emacs

#### **Browser**
- **Chrome**: For development and testing
- **Firefox**: For cross-browser testing
- **Safari**: For macOS testing

### **System Requirements**

#### **Minimum Requirements**
- **RAM**: 8GB (16GB recommended)
- **Storage**: 10GB free space
- **OS**: Windows 10+, macOS 10.15+, or Ubuntu 18.04+

#### **Recommended Requirements**
- **RAM**: 16GB or higher
- **Storage**: SSD with 20GB+ free space
- **OS**: Latest stable version
- **CPU**: Multi-core processor (4+ cores)

## 🛠️ Installation Steps

### 1. **Install Node.js**

#### **Using Node Version Manager (Recommended)**

**macOS/Linux:**
```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Restart terminal or run
source ~/.bashrc

# Install Node.js 18
nvm install 18
nvm use 18
nvm alias default 18

# Verify installation
node --version  # Should output v18.x.x
npm --version   # Should output 9.x.x
```

**Windows:**
```bash
# Install nvm-windows from: https://github.com/coreybutler/nvm-windows
# Download and install the latest release

# Install Node.js 18
nvm install 18.17.0
nvm use 18.17.0

# Verify installation
node --version
npm --version
```

#### **Direct Installation**
Download from [nodejs.org](https://nodejs.org/) and install the LTS version.

### 2. **Install Git**

#### **macOS:**
```bash
# Using Homebrew
brew install git

# Or download from https://git-scm.com/download/mac
```

#### **Windows:**
Download and install from [git-scm.com](https://git-scm.com/download/win)

#### **Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install git
```

#### **Verify Git Installation:**
```bash
git --version
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### 3. **Install VS Code**

#### **Download & Install**
1. Visit [code.visualstudio.com](https://code.visualstudio.com/)
2. Download for your operating system
3. Install following the installation wizard

#### **Essential Extensions**
Install these extensions for optimal development experience:

```bash
# Install extensions via command line
code --install-extension esbenp.prettier-vscode
code --install-extension dbaeumer.vscode-eslint
code --install-extension bradlc.vscode-tailwindcss
code --install-extension ms-vscode.vscode-typescript-next
code --install-extension ms-vscode.vscode-json
code --install-extension ms-vscode.vscode-css-peek
code --install-extension formulahendry.auto-rename-tag
code --install-extension christian-kohler.path-intellisense
code --install-extension ms-vscode.vscode-react-native
code --install-extension ms-vscode.vscode-js-debug
```

#### **VS Code Settings**
Create `.vscode/settings.json` in your project:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.preferences.importModuleSpecifier": "relative",
  "typescript.suggest.autoImports": true,
  "emmet.includeLanguages": {
    "typescript": "html",
    "typescriptreact": "html"
  },
  "tailwindCSS.includeLanguages": {
    "typescript": "html",
    "typescriptreact": "html"
  },
  "files.associations": {
    "*.css": "tailwindcss"
  }
}
```

## 📥 Project Setup

### 1. **Clone the Repository**

```bash
# Clone the repository
git clone https://github.com/your-username/taskmaster.git
cd taskmaster

# Verify the clone
ls -la
```

### 2. **Install Dependencies**

```bash
# Install all dependencies
npm install

# Or with yarn
yarn install

# Or with pnpm
pnpm install

# Verify installation
npm list --depth=0
```

### 3. **Environment Configuration**

#### **Create Environment File**
```bash
# Copy example environment file
cp .env.example .env.local

# Edit environment variables
nano .env.local
# or
code .env.local
```

#### **Required Environment Variables**
```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Authentication
NEXT_PUBLIC_JWT_SECRET=your-jwt-secret-here
NEXT_PUBLIC_REFRESH_TOKEN_SECRET=your-refresh-token-secret

# Development
NODE_ENV=development
NEXT_TELEMETRY_DISABLED=1

# Database (if using)
DATABASE_URL=your-database-url
REDIS_URL=your-redis-url

# External Services
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-smtp-user
SMTP_PASS=your-smtp-password
```

### 4. **Verify Installation**

```bash
# Check if everything is working
npm run build

# Start development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to verify the application is running.

## 🔧 Development Tools Configuration

### 1. **ESLint Configuration**

#### **Install ESLint Extensions**
```bash
# Install ESLint globally (optional)
npm install -g eslint

# Install project-specific ESLint
npm install --save-dev eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
```

#### **ESLint Configuration File**
```javascript
// .eslintrc.js
module.exports = {
  extends: [
    'next/core-web-vitals',
    '@typescript-eslint/recommended',
  ],
  parser: '@typescript-eslint/parser',
  plugins: ['@typescript-eslint'],
  rules: {
    '@typescript-eslint/no-unused-vars': 'error',
    '@typescript-eslint/no-explicit-any': 'warn',
    'prefer-const': 'error',
    'no-var': 'error',
  },
};
```

### 2. **Prettier Configuration**

#### **Install Prettier**
```bash
npm install --save-dev prettier
```

#### **Prettier Configuration File**
```json
// .prettierrc
{
  "semi": true,
  "trailingComma": "es5",
  "singleQuote": true,
  "printWidth": 80,
  "tabWidth": 2,
  "useTabs": false,
  "bracketSpacing": true,
  "arrowParens": "avoid"
}
```

#### **Prettier Ignore File**
```gitignore
# .prettierignore
node_modules
.next
build
dist
*.min.js
*.min.css
```

### 3. **TypeScript Configuration**

#### **TypeScript Configuration File**
```json
// tsconfig.json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@/components/*": ["./src/components/*"],
      "@/utils/*": ["./src/utils/*"],
      "@/types/*": ["./src/types/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

## 🧪 Testing Setup

### 1. **Install Testing Dependencies**

```bash
# Install testing tools
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

### 2. **Testing Configuration**

#### **Vitest Configuration**
```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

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
        '**/*.config.*',
        'coverage/',
      ],
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
```

#### **Test Setup File**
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

## 🚀 Development Workflow

### 1. **Daily Development Process**

```bash
# Start your day
git pull origin main
npm install  # If dependencies changed

# Start development server
npm run dev

# In another terminal, run tests in watch mode
npm run test

# Before committing
npm run lint
npm run type-check
npm run test:run
npm run build
```

### 2. **Pre-commit Hooks**

#### **Install Husky**
```bash
npm install --save-dev husky lint-staged
npm run prepare
```

#### **Configure Husky**
```bash
# Add pre-commit hook
npx husky add .husky/pre-commit "npx lint-staged"
```

#### **Configure Lint Staged**
```json
// package.json
{
  "lint-staged": {
    "*.{js,jsx,ts,tsx}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.{json,css,md}": [
      "prettier --write"
    ]
  }
}
```

### 3. **Git Workflow**

#### **Branch Naming Convention**
```bash
# Feature branches
git checkout -b feature/user-authentication
git checkout -b feature/todo-management

# Bug fix branches
git checkout -b fix/login-validation-error
git checkout -b fix/mobile-responsive-issue

# Hotfix branches
git checkout -b hotfix/security-vulnerability
```

#### **Commit Message Convention**
```bash
# Use conventional commits
git commit -m "feat: add user authentication system"
git commit -m "fix: resolve login validation error"
git commit -m "docs: update API documentation"
git commit -m "style: improve button component styling"
git commit -m "refactor: restructure authentication logic"
git commit -m "test: add unit tests for auth service"
```

## 🔍 Debugging & Troubleshooting

### 1. **Common Issues & Solutions**

#### **Port Already in Use**
```bash
# Error: Port 3000 is already in use
# Solution: Use a different port
npm run dev -- -p 3001
# or
PORT=3001 npm run dev
```

#### **Dependencies Installation Issues**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Check for version conflicts
npm ls
```

#### **TypeScript Errors**
```bash
# Run type checking
npm run type-check

# Check for type issues
npx tsc --noEmit

# Clear TypeScript cache
rm -rf .next
```

#### **Build Errors**
```bash
# Clear Next.js cache
rm -rf .next

# Rebuild
npm run build

# Check for environment variables
echo $NODE_ENV
```

### 2. **Debugging Tools**

#### **VS Code Debugging**
Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "name": "Next.js: debug server-side",
      "type": "node-terminal",
      "request": "launch",
      "command": "npm run dev"
    },
    {
      "name": "Next.js: debug client-side",
      "type": "chrome",
      "request": "launch",
      "url": "http://localhost:3000"
    },
    {
      "name": "Next.js: debug full stack",
      "type": "node-terminal",
      "request": "launch",
      "command": "npm run dev",
      "serverReadyAction": {
        "pattern": "started server on .+, url: (https?://.+)",
        "uriFormat": "%s",
        "action": "debugWithChrome"
      }
    }
  ]
}
```

#### **Browser Developer Tools**
- **React Developer Tools**: Install browser extension
- **Redux DevTools**: Install browser extension
- **Network Tab**: Monitor API calls and performance
- **Console**: View logs and errors

## 📚 Additional Resources

### 1. **Documentation**
- **[Next.js Documentation](https://nextjs.org/docs)**
- **[React Documentation](https://react.dev/)**
- **[TypeScript Handbook](https://www.typescriptlang.org/docs/)**
- **[Tailwind CSS Documentation](https://tailwindcss.com/docs)**

### 2. **Development Tools**
- **[VS Code Extensions](https://marketplace.visualstudio.com/)**
- **[Chrome DevTools](https://developer.chrome.com/docs/devtools/)**
- **[Postman](https://www.postman.com/)**: API testing
- **[Insomnia](https://insomnia.rest/)**: API testing alternative

### 3. **Community Resources**
- **Next.js Discord**: Community support
- **React Discord**: React community
- **Stack Overflow**: Q&A platform
- **GitHub Discussions**: Project-specific discussions

## 📋 Development Checklist

### **Before Starting Development**
- [ ] Node.js 18+ installed and verified
- [ ] Git configured with user information
- [ ] VS Code installed with essential extensions
- [ ] Repository cloned and dependencies installed
- [ ] Environment variables configured
- [ ] Development server running successfully

### **During Development**
- [ ] Follow coding standards and conventions
- [ ] Write tests for new functionality
- [ ] Use TypeScript for type safety
- [ ] Follow Git workflow and commit conventions
- [ ] Run linting and type checking regularly

### **Before Committing**
- [ ] All tests passing
- [ ] Linting errors resolved
- [ ] TypeScript compilation successful
- [ ] Build successful
- [ ] Code reviewed and approved

---

## 🆘 Getting Help

If you encounter issues during setup:

1. **Check the troubleshooting section** above
2. **Review the documentation** in the `docs/` folder
3. **Search existing issues** on GitHub
4. **Create a new issue** with detailed information
5. **Ask in community channels** (Discord, Stack Overflow)

---

*This development setup guide ensures you have everything needed to contribute to TaskMaster effectively. Follow these steps carefully and you'll be ready to start developing in no time!*
