// Statistics page functionality
const { showNotification, apiRequest } = window.utils;

// Load stats on page load
document.addEventListener('DOMContentLoaded', () => {
    loadStats();
});

// Load statistics
async function loadStats() {
    try {
        const data = await apiRequest('/stats');
        displayStats(data.stats);
    } catch (error) {
        showNotification('Failed to load statistics', 'error');
    }
}

// Display statistics
function displayStats(stats) {
    // Total tasks
    document.getElementById('totalTasks').textContent = stats.total;
    
    // Status statistics
    document.getElementById('pendingTasks').textContent = stats.by_status.pending;
    document.getElementById('inProgressTasks').textContent = stats.by_status.in_progress;
    document.getElementById('completedTasks').textContent = stats.by_status.completed;
    
    // Priority statistics
    document.getElementById('highPriority').textContent = stats.by_priority.high;
    document.getElementById('mediumPriority').textContent = stats.by_priority.medium;
    document.getElementById('lowPriority').textContent = stats.by_priority.low;
    
    // Calculate percentages
    const total = stats.total || 1; // Avoid division by zero
    
    // Status percentages
    const pendingPercent = Math.round((stats.by_status.pending / total) * 100);
    const inProgressPercent = Math.round((stats.by_status.in_progress / total) * 100);
    const completedPercent = Math.round((stats.by_status.completed / total) * 100);
    
    updateProgressBar('pendingProgress', 'pendingPercent', pendingPercent);
    updateProgressBar('inProgressProgress', 'inProgressPercent', inProgressPercent);
    updateProgressBar('completedProgress', 'completedPercent', completedPercent);
    
    // Priority percentages
    const highPercent = Math.round((stats.by_priority.high / total) * 100);
    const mediumPercent = Math.round((stats.by_priority.medium / total) * 100);
    const lowPercent = Math.round((stats.by_priority.low / total) * 100);
    
    updateProgressBar('highProgress', 'highPercent', highPercent);
    updateProgressBar('mediumProgress', 'mediumPercent', mediumPercent);
    updateProgressBar('lowProgress', 'lowPercent', lowPercent);
    
    // Completion rate
    updateCompletionRate(completedPercent);
}

// Update progress bar
function updateProgressBar(barId, textId, percent) {
    const bar = document.getElementById(barId);
    const text = document.getElementById(textId);
    
    if (bar && text) {
        bar.style.width = `${percent}%`;
        text.textContent = `${percent}%`;
    }
}

// Update completion rate circular progress
function updateCompletionRate(percent) {
    const rateElement = document.getElementById('completionRate');
    const circleElement = document.getElementById('completionCircle');
    
    if (rateElement) {
        rateElement.textContent = `${percent}%`;
    }
    
    if (circleElement) {
        // Create circular progress using conic-gradient
        const completedColor = '#10b981'; // success color
        const remainingColor = '#e2e8f0'; // border color
        
        circleElement.style.background = `conic-gradient(
            ${completedColor} 0% ${percent}%,
            ${remainingColor} ${percent}% 100%
        )`;
        circleElement.style.borderRadius = '50%';
        circleElement.style.position = 'relative';
        
        // Add inner white circle if not exists
        if (!circleElement.querySelector('.circle-bg')) {
            const innerCircle = document.createElement('div');
            innerCircle.className = 'circle-bg';
            innerCircle.style.cssText = `
                position: absolute;
                top: 10px;
                left: 10px;
                right: 10px;
                bottom: 10px;
                background: white;
                border-radius: 50%;
            `;
            circleElement.appendChild(innerCircle);
        }
    }
}

// Refresh statistics
function refreshStats() {
    loadStats();
    showNotification('Statistics refreshed');
}

// Made with Bob
