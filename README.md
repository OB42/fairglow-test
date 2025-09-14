# Task Tracker

## Backend Setup (Flask API)

1. **Create and activate a virtual environment:**

   ```bash
   python -m venv venv
   source venv/bin/activate
   ```

2. **Install Python dependencies:**

   ```bash
   pip install -r requirements.txt
   ```

3. **Start the server:**

   ```bash
   python3 app.py
   ```

   The API will be available at `http://localhost:5000`

## Frontend Setup (React App)

1. **Navigate to the frontend directory:**

   ```bash
   cd frontend
   ```

2. **Install dependencies:**

   ```bash
   yarn
   ```

3. **Start the development server:**

   ```bash
   yarn start
   ```

   The app will open at `http://localhost:3000`

## Usage

1. Start both the backend and frontend servers
2. Open your browser to `http://localhost:3000`

## API Endpoints

- `GET /tasks` - Retrieve all tasks
- `POST /tasks` - Create a new task
- `PATCH /tasks/<id>` - Update a task
- `DELETE /tasks/<id>` - Delete a specific task
- `DELETE /tasks/completed` - Delete all completed tasks

## Tech Stack

- **Frontend:** React, TypeScript
- **Backend:** Flask, SQLAlchemy
- **Database:** SQLite
