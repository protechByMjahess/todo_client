# TaskMaster - Todo Management System

A beautiful and modern todo management application built with Next.js, React, Redux Toolkit, and Tailwind CSS.

## ✨ Features

- **Beautiful UI/UX**: Modern design with smooth animations using Framer Motion
- **JWT Authentication**: Secure user authentication with access and refresh tokens
- **Todo Management**: Create, organize, and prioritize your tasks
- **Priority System**: 5-level priority system with visual indicators
- **Responsive Design**: Works perfectly on all devices
- **Real-time Validation**: Form validation with instant feedback
- **Redux State Management**: Centralized state management with Redux Toolkit

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd todo_client
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 Usage

### Authentication

1. **Sign Up**: Create a new account with email verification
2. **Login**: Sign in with your credentials
3. **Dashboard**: Access your personalized dashboard

### Todo Management

1. **Add Todo**: Click "Add Todo" button from the dashboard
2. **Fill Form**: 
   - Title (required, min 3 characters)
   - Description (required, min 10 characters)
   - Due Date (required, cannot be in the past)
   - Priority Level (1-5 with emojis)
3. **Submit**: Create your todo with beautiful animations

### Priority Levels

- 🌱 **Low** (1): Not urgent, can wait
- 📋 **Medium** (2): Moderate priority  
- 🔥 **High** (3): Most important and urgent

## 🏗️ Architecture

### Frontend
- **Next.js 15**: React framework with App Router
- **React 19**: Latest React with hooks
- **Redux Toolkit**: State management
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library

### API Endpoints

#### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/verify-email` - Email verification
- `POST /api/auth/refresh-token` - Token refresh

#### Todos
- `POST /api/todos/add` - Create new todo

### State Management

The app uses Redux Toolkit for state management with the following slices:
- **Auth Slice**: Handles authentication state, tokens, and user data

### Components

#### UI Components
- **Button**: Reusable button with variants, sizes, and loading states
- **Input**: Form input with validation and error handling

#### Feature Components
- **AddTodoForm**: Beautiful todo creation form with validation
- **Auth Forms**: Login, signup, and verification forms

## 🔐 Security

- JWT tokens for authentication
- Access token in Authorization header
- Refresh token for automatic token renewal
- Secure token storage

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   └── todos/         # Todo endpoints
│   ├── dashboard/         # Dashboard page
│   ├── add-todo/          # Add todo page
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── auth/             # Authentication components
│   ├── todos/            # Todo components
│   └── ui/               # Reusable UI components
├── store/                # Redux store
│   ├── features/         # Redux slices
│   └── hooks.ts          # Typed Redux hooks
├── services/             # API services
└── utils/                # Utility functions
```

## 🎨 Design System

### Colors
- **Primary**: Green to Blue gradient
- **Secondary**: Gray scale
- **Success**: Green
- **Error**: Red
- **Warning**: Orange/Yellow

### Animations
- Smooth page transitions
- Hover effects on interactive elements
- Loading states with spinners
- Form validation feedback

## 🧪 Testing

```bash
# Run linting
npm run lint

# Build for production
npm run build

# Start production server
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Redux team for state management
- Tailwind CSS for the utility-first approach
- Framer Motion for smooth animations

---

Built with ❤️ for productivity and organization.
