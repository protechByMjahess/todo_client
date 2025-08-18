# Quick Start Guide

Get TaskMaster up and running on your local machine in under 10 minutes.

## 🚀 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18.0.0 or higher
- **npm** 9.0.0 or higher (or **yarn** 1.22.0+)
- **Git** for version control

### Verify Your Environment

```bash
# Check Node.js version
node --version
# Should output: v18.0.0 or higher

# Check npm version
npm --version
# Should output: 9.0.0 or higher

# Check Git version
git --version
# Should output: git version 2.x.x or higher
```

## 📥 Installation

### 1. Clone the Repository

```bash
# Clone the repository
git clone <your-repository-url>
cd todo_client

# Or if you're starting fresh
mkdir todo_client
cd todo_client
```

### 2. Install Dependencies

```bash
# Install all dependencies
npm install

# Or with yarn
yarn install
```

### 3. Environment Setup

Create a `.env.local` file in the root directory:

```bash
# Create environment file
touch .env.local
```

Add the following environment variables:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Authentication
NEXT_PUBLIC_JWT_SECRET=your-jwt-secret-here
NEXT_PUBLIC_REFRESH_TOKEN_SECRET=your-refresh-token-secret

# Development
NODE_ENV=development
```

### 4. Start Development Server

```bash
# Start the development server
npm run dev

# Or with yarn
yarn dev
```

Your application will be available at [http://localhost:3000](http://localhost:3000)

## 🎯 First Steps

### 1. Open Your Browser

Navigate to [http://localhost:3000](http://localhost:3000) to see the TaskMaster application.

### 2. Create Your First Account

1. Click **"Sign Up"** in the navigation
2. Fill in your details:
   - Email: `your-email@example.com`
   - Password: `your-secure-password`
   - Confirm Password: `your-secure-password`
3. Click **"Create Account"**
4. Check your email for verification link

### 3. Sign In

1. Click **"Login"** in the navigation
2. Enter your credentials
3. Click **"Sign In"**

### 4. Create Your First Todo

1. From the dashboard, click **"Add Todo"**
2. Fill in the todo details:
   - Title: `Complete project setup`
   - Description: `Finish setting up the development environment and documentation`
   - Due Date: Select a future date
   - Priority: Choose a priority level
3. Click **"Create Todo"**

## 🔧 Development Commands

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint issues

# Testing
npm run test         # Run tests in watch mode
npm run test:run     # Run tests once
npm run test:ui      # Run tests with UI
npm run test:coverage # Run tests with coverage

# Type Checking
npm run type-check   # Run TypeScript type checking
```

### Hot Reload

The development server includes hot reload functionality:
- Changes to React components will automatically refresh the browser
- CSS changes are applied instantly
- API route changes require a server restart

## 📁 Project Structure

```
todo_client/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── api/            # API routes
│   │   ├── dashboard/      # Dashboard page
│   │   ├── add-todo/       # Add todo page
│   │   └── layout.tsx      # Root layout
│   ├── components/         # React components
│   │   ├── auth/          # Authentication components
│   │   ├── todos/         # Todo components
│   │   └── ui/            # Reusable UI components
│   ├── store/             # Redux store
│   ├── services/          # API services
│   └── utils/             # Utility functions
├── public/                # Static assets
├── docs/                  # Documentation
└── package.json           # Dependencies and scripts
```

## 🐛 Troubleshooting

### Common Issues

#### Port Already in Use

```bash
# Error: Port 3000 is already in use
# Solution: Use a different port
npm run dev -- -p 3001
```

#### Dependencies Installation Issues

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

#### TypeScript Errors

```bash
# Run type checking
npm run type-check

# Check for type issues
npx tsc --noEmit
```

#### Build Errors

```bash
# Clear Next.js cache
rm -rf .next

# Rebuild
npm run build
```

### Getting Help

If you encounter issues:

1. **Check the console** for error messages
2. **Review the logs** in your terminal
3. **Check the browser console** for client-side errors
4. **Verify environment variables** are set correctly
5. **Check the documentation** for specific error solutions

## 🚀 Next Steps

Now that you're up and running:

1. **Explore the Codebase**: Review the project structure and components
2. **Read the Documentation**: Check out the comprehensive guides in the `docs/` folder
3. **Run Tests**: Ensure everything is working with `npm run test`
4. **Make Changes**: Start developing new features
5. **Build for Production**: Test the production build with `npm run build`

## 📚 Additional Resources

- **[Installation Guide](./installation.md)** - Detailed setup instructions
- **[Environment Configuration](./environment.md)** - Complete environment setup
- **[Architecture Overview](../architecture/system-overview.md)** - System design and structure
- **[Development Setup](../development/setup.md)** - Development environment configuration

---

**Need Help?** Create an issue in the repository or check the troubleshooting sections in the documentation.

---

*This quick start guide gets you from zero to a running application in minutes. For detailed information, explore the comprehensive documentation in the `docs/` folder.*
