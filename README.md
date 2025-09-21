# TaskHive - Team Collaboration Tool

A MERN stack application for team task management with drag-and-drop capabilities.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or a cloud instance)
- npm or yarn

## Installation

### Setting up the Backend

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a .env file in the server directory with the following content:
```
MONGODB_URI=mongodb://localhost:27017/taskhive
PORT=5000
NODE_ENV=development
```

4. Start the server:
```bash
npm run dev
```

The server will run on http://localhost:5000

### Setting up the Frontend

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open in your default browser at http://localhost:3000

## Features

- Create and manage boards
- Create tasks with title, description, assignee, and due date
- Drag and drop tasks between columns
- Responsive design with Tailwind CSS
- Real-time updates
- Delete boards and tasks

## Project Structure

```
taskhive/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── utils/      # Utility functions
│   │   └── App.js      # Root component
│   └── package.json
└── server/          # Node.js backend
    ├── src/
    │   ├── controllers/  # Route controllers
    │   ├── models/      # MongoDB models
    │   ├── routes/      # API routes
    │   └── server.js    # Server entry point
    └── package.json
```

## API Endpoints

### Boards
- GET /api/boards - Get all boards
- GET /api/boards/:id - Get a specific board
- POST /api/boards - Create a new board
- PUT /api/boards/:id - Update a board
- DELETE /api/boards/:id - Delete a board

### Tasks
- GET /api/tasks/board/:boardId - Get all tasks for a board
- POST /api/tasks - Create a new task
- PUT /api/tasks/:id - Update a task
- DELETE /api/tasks/:id - Delete a task
- POST /api/tasks/move - Move a task between columns