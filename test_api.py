"""
Simple test script to verify the Task Management API
Run this after starting the Flask application
"""

import requests
import json

BASE_URL = "http://localhost:5000"

def print_response(title, response):
    """Pretty print API response"""
    print(f"\n{'='*60}")
    print(f"{title}")
    print(f"{'='*60}")
    print(f"Status Code: {response.status_code}")
    try:
        print(f"Response: {json.dumps(response.json(), indent=2)}")
    except:
        print(f"Response: {response.text}")

def test_api():
    """Test all API endpoints"""
    
    # 1. Test home endpoint
    print("\n🏠 Testing Home Endpoint...")
    response = requests.get(f"{BASE_URL}/")
    print_response("GET /", response)
    
    # 2. Create a task
    print("\n📝 Creating a new task...")
    task_data = {
        "title": "Complete Flask Tutorial",
        "description": "Learn Flask REST API development",
        "status": "pending",
        "priority": "high"
    }
    response = requests.post(f"{BASE_URL}/api/tasks", json=task_data)
    print_response("POST /api/tasks", response)
    
    if response.status_code == 201:
        task_id = response.json()['task']['id']
        
        # 3. Get all tasks
        print("\n📋 Getting all tasks...")
        response = requests.get(f"{BASE_URL}/api/tasks")
        print_response("GET /api/tasks", response)
        
        # 4. Get single task
        print(f"\n🔍 Getting task #{task_id}...")
        response = requests.get(f"{BASE_URL}/api/tasks/{task_id}")
        print_response(f"GET /api/tasks/{task_id}", response)
        
        # 5. Update task
        print(f"\n✏️ Updating task #{task_id}...")
        update_data = {
            "status": "in_progress",
            "priority": "medium"
        }
        response = requests.put(f"{BASE_URL}/api/tasks/{task_id}", json=update_data)
        print_response(f"PUT /api/tasks/{task_id}", response)
        
        # 6. Get tasks by status
        print("\n🔎 Getting tasks by status (in_progress)...")
        response = requests.get(f"{BASE_URL}/api/tasks/status/in_progress")
        print_response("GET /api/tasks/status/in_progress", response)
        
        # 7. Create more tasks for statistics
        print("\n📝 Creating additional tasks...")
        tasks = [
            {"title": "Write Documentation", "status": "completed", "priority": "high"},
            {"title": "Code Review", "status": "pending", "priority": "medium"},
            {"title": "Deploy Application", "status": "pending", "priority": "low"}
        ]
        for task in tasks:
            requests.post(f"{BASE_URL}/api/tasks", json=task)
        
        # 8. Get statistics
        print("\n📊 Getting task statistics...")
        response = requests.get(f"{BASE_URL}/api/stats")
        print_response("GET /api/stats", response)
        
        # 9. Filter tasks
        print("\n🔍 Filtering tasks (status=pending, priority=high)...")
        response = requests.get(f"{BASE_URL}/api/tasks?status=pending&priority=high")
        print_response("GET /api/tasks?status=pending&priority=high", response)
        
        # 10. Delete task
        print(f"\n🗑️ Deleting task #{task_id}...")
        response = requests.delete(f"{BASE_URL}/api/tasks/{task_id}")
        print_response(f"DELETE /api/tasks/{task_id}", response)
        
        print("\n✅ All tests completed!")
    else:
        print("\n❌ Failed to create initial task. Cannot continue tests.")

if __name__ == "__main__":
    print("🚀 Starting API Tests...")
    print(f"Testing API at: {BASE_URL}")
    print("Make sure the Flask application is running!")
    
    try:
        test_api()
    except requests.exceptions.ConnectionError:
        print("\n❌ Error: Could not connect to the API.")
        print("Please make sure the Flask application is running at http://localhost:5000")
    except Exception as e:
        print(f"\n❌ Error occurred: {str(e)}")

# Made with Bob
