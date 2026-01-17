# Task Management API

A complete Flask REST API for managing tasks with CRUD operations, filtering, and statistics.

## Features

- ✅ Create, Read, Update, Delete tasks
- 🔍 Filter tasks by status and priority
- 📊 Get task statistics
- 🗄️ SQLite database with SQLAlchemy ORM
- 🌐 CORS enabled for frontend integration
- 📝 RESTful API design

## Project Structure

```
FlaskApps/
├── app.py              # Main application file
├── requirements.txt    # Python dependencies
├── tasks.db           # SQLite database (created automatically)
└── README.md          # This file
```

## Installation

### Prerequisites

- Python 3.8 or higher
- pip (Python package manager)

### Setup Steps

1. **Clone or navigate to the project directory:**
   ```bash
   cd /Users/wilsonshamim/Desktop/Code/GITHub/WshamimGit/FlaskApps
   ```

2. **Create a virtual environment (recommended):**
   ```bash
   python3 -m venv venv
   ```

3. **Activate the virtual environment:**
   - On macOS/Linux:
     ```bash
     source venv/bin/activate
     ```
   - On Windows:
     ```bash
     venv\Scripts\activate
     ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Run the application:**
   ```bash
   python app.py
   ```

The server will start at `http://localhost:5000`

## API Endpoints

### Base URL
```
http://localhost:5000
```

### Endpoints

#### 1. Get API Information
```http
GET /
```
Returns API version and available endpoints.

#### 2. Get All Tasks
```http
GET /api/tasks
```
Optional query parameters:
- `status`: Filter by status (pending, in_progress, completed)
- `priority`: Filter by priority (low, medium, high)

**Example:**
```bash
curl http://localhost:5000/api/tasks?status=pending&priority=high
```

#### 3. Get Single Task
```http
GET /api/tasks/<task_id>
```

**Example:**
```bash
curl http://localhost:5000/api/tasks/1
```

#### 4. Create Task
```http
POST /api/tasks
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Complete project documentation",
  "description": "Write comprehensive README and API docs",
  "status": "pending",
  "priority": "high",
  "due_date": "2026-01-20T10:00:00"
}
```

**Example:**
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Complete project documentation",
    "description": "Write comprehensive README and API docs",
    "status": "pending",
    "priority": "high"
  }'
```

#### 5. Update Task
```http
PUT /api/tasks/<task_id>
Content-Type: application/json
```

**Request Body:**
```json
{
  "status": "completed",
  "priority": "medium"
}
```

**Example:**
```bash
curl -X PUT http://localhost:5000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "completed"}'
```

#### 6. Delete Task
```http
DELETE /api/tasks/<task_id>
```

**Example:**
```bash
curl -X DELETE http://localhost:5000/api/tasks/1
```

#### 7. Get Tasks by Status
```http
GET /api/tasks/status/<status>
```

**Example:**
```bash
curl http://localhost:5000/api/tasks/status/completed
```

#### 8. Get Statistics
```http
GET /api/stats
```

**Example:**
```bash
curl http://localhost:5000/api/stats
```

## Task Model

Each task has the following fields:

| Field | Type | Description | Required |
|-------|------|-------------|----------|
| id | Integer | Unique identifier | Auto-generated |
| title | String | Task title | Yes |
| description | Text | Task description | No |
| status | String | Task status (pending, in_progress, completed) | Default: pending |
| priority | String | Task priority (low, medium, high) | Default: medium |
| created_at | DateTime | Creation timestamp | Auto-generated |
| updated_at | DateTime | Last update timestamp | Auto-updated |
| due_date | DateTime | Due date | No |

## Response Format

All API responses follow this format:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Error message"
}
```

## Testing the API

### Using cURL

1. **Create a task:**
```bash
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Test Task", "priority": "high"}'
```

2. **Get all tasks:**
```bash
curl http://localhost:5000/api/tasks
```

3. **Update a task:**
```bash
curl -X PUT http://localhost:5000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "in_progress"}'
```

4. **Get statistics:**
```bash
curl http://localhost:5000/api/stats
```

### Using Python requests

```python
import requests

# Create a task
response = requests.post('http://localhost:5000/api/tasks', json={
    'title': 'Learn Flask',
    'description': 'Build a REST API',
    'priority': 'high'
})
print(response.json())

# Get all tasks
response = requests.get('http://localhost:5000/api/tasks')
print(response.json())
```

### Using Postman or Insomnia

Import the following collection or manually create requests for each endpoint.

## Database

The application uses SQLite database (`tasks.db`) which is created automatically on first run. The database is initialized with the Task table schema.

To reset the database, simply delete `tasks.db` and restart the application.

## Configuration

Key configuration options in `app.py`:

```python
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///tasks.db'
app.config['SECRET_KEY'] = 'your-secret-key-here'  # Change in production
```

## Development

### Running in Debug Mode

The application runs in debug mode by default:
```python
app.run(debug=True, host='0.0.0.0', port=5000)
```

### Adding New Features

1. Define new models in the Models section
2. Create new routes in the Routes section
3. Update this README with new endpoints

## Production Deployment

For production deployment:

1. **Change the secret key:**
   ```python
   app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'fallback-secret-key')
   ```

2. **Use a production database:**
   ```python
   app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('DATABASE_URL')
   ```

3. **Disable debug mode:**
   ```python
   app.run(debug=False)
   ```

4. **Use a production server (e.g., Gunicorn):**
   ```bash
   pip install gunicorn
   gunicorn app:app
   ```

## Troubleshooting

### Port Already in Use
If port 5000 is already in use, change it in `app.py`:
```python
app.run(debug=True, port=5001)
```

### Database Errors
Delete `tasks.db` and restart the application to recreate the database.

### Import Errors
Ensure all dependencies are installed:
```bash
pip install -r requirements.txt
```

## License

This project is open source and available for educational purposes.

## Author

Created as a complete Flask application example demonstrating REST API best practices.