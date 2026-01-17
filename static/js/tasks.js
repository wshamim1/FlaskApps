// Tasks page functionality
const { showNotification, formatDate, formatRelativeTime, apiRequest } = window.utils;

let currentTasks = [];
let taskToDelete = null;

// Load tasks on page load
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
});

// Load all tasks
async function loadTasks() {
    try {
        const statusFilter = document.getElementById('statusFilter').value;
        const priorityFilter = document.getElementById('priorityFilter').value;
        
        let endpoint = '/tasks';
        const params = new URLSearchParams();
        
        if (statusFilter) params.append('status', statusFilter);
        if (priorityFilter) params.append('priority', priorityFilter);
        
        if (params.toString()) {
            endpoint += `?${params.toString()}`;
        }
        
        const data = await apiRequest(endpoint);
        currentTasks = data.tasks;
        displayTasks(currentTasks);
    } catch (error) {
        showNotification('Failed to load tasks', 'error');
        document.getElementById('tasksContainer').innerHTML = `
            <div class="loading">
                <i class="fas fa-exclamation-circle"></i> Failed to load tasks
            </div>
        `;
    }
}

// Display tasks
function displayTasks(tasks) {
    const container = document.getElementById('tasksContainer');
    
    if (tasks.length === 0) {
        container.innerHTML = `
            <div class="loading">
                <i class="fas fa-inbox"></i> No tasks found
            </div>
        `;
        return;
    }
    
    container.innerHTML = tasks.map(task => `
        <div class="task-card priority-${task.priority}">
            <div class="task-header">
                <div>
                    <h3 class="task-title">${escapeHtml(task.title)}</h3>
                    <div class="task-badges">
                        <span class="badge badge-${task.status}">${task.status.replace('_', ' ')}</span>
                        <span class="badge badge-${task.priority}">${task.priority}</span>
                    </div>
                </div>
            </div>
            
            ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ''}
            
            <div class="task-meta">
                <span><i class="fas fa-calendar"></i> ${formatDate(task.due_date)}</span>
                <span><i class="fas fa-clock"></i> ${formatRelativeTime(task.created_at)}</span>
            </div>
            
            <div class="task-actions">
                <button class="btn-icon edit" onclick="editTask(${task.id})" title="Edit">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon delete" onclick="deleteTask(${task.id})" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Filter tasks
function filterTasks() {
    loadTasks();
}

// Reset filters
function resetFilters() {
    document.getElementById('statusFilter').value = '';
    document.getElementById('priorityFilter').value = '';
    loadTasks();
}

// Open task modal for creating
function openTaskModal() {
    document.getElementById('modalTitle').textContent = 'Create New Task';
    document.getElementById('taskForm').reset();
    document.getElementById('taskId').value = '';
    document.getElementById('taskModal').classList.add('active');
}

// Open task modal for editing
async function editTask(taskId) {
    try {
        const data = await apiRequest(`/tasks/${taskId}`);
        const task = data.task;
        
        document.getElementById('modalTitle').textContent = 'Edit Task';
        document.getElementById('taskId').value = task.id;
        document.getElementById('taskTitle').value = task.title;
        document.getElementById('taskDescription').value = task.description || '';
        document.getElementById('taskStatus').value = task.status;
        document.getElementById('taskPriority').value = task.priority;
        
        if (task.due_date) {
            const date = new Date(task.due_date);
            const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
            document.getElementById('taskDueDate').value = localDate.toISOString().slice(0, 16);
        }
        
        document.getElementById('taskModal').classList.add('active');
    } catch (error) {
        showNotification('Failed to load task details', 'error');
    }
}

// Close task modal
function closeTaskModal() {
    document.getElementById('taskModal').classList.remove('active');
}

// Save task (create or update)
async function saveTask(event) {
    event.preventDefault();
    
    const taskId = document.getElementById('taskId').value;
    const taskData = {
        title: document.getElementById('taskTitle').value,
        description: document.getElementById('taskDescription').value,
        status: document.getElementById('taskStatus').value,
        priority: document.getElementById('taskPriority').value
    };
    
    const dueDate = document.getElementById('taskDueDate').value;
    if (dueDate) {
        taskData.due_date = new Date(dueDate).toISOString();
    }
    
    try {
        if (taskId) {
            // Update existing task
            await apiRequest(`/tasks/${taskId}`, {
                method: 'PUT',
                body: JSON.stringify(taskData)
            });
            showNotification('Task updated successfully');
        } else {
            // Create new task
            await apiRequest('/tasks', {
                method: 'POST',
                body: JSON.stringify(taskData)
            });
            showNotification('Task created successfully');
        }
        
        closeTaskModal();
        loadTasks();
    } catch (error) {
        showNotification(error.message || 'Failed to save task', 'error');
    }
}

// Delete task
function deleteTask(taskId) {
    taskToDelete = taskId;
    document.getElementById('deleteModal').classList.add('active');
}

// Close delete modal
function closeDeleteModal() {
    document.getElementById('deleteModal').classList.remove('active');
    taskToDelete = null;
}

// Confirm delete
async function confirmDelete() {
    if (!taskToDelete) return;
    
    try {
        await apiRequest(`/tasks/${taskToDelete}`, {
            method: 'DELETE'
        });
        showNotification('Task deleted successfully');
        closeDeleteModal();
        loadTasks();
    } catch (error) {
        showNotification('Failed to delete task', 'error');
    }
}

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    const taskModal = document.getElementById('taskModal');
    const deleteModal = document.getElementById('deleteModal');
    
    if (event.target === taskModal) {
        closeTaskModal();
    }
    if (event.target === deleteModal) {
        closeDeleteModal();
    }
});

// Made with Bob
