/// Database Simulation
let tasksDb = [];

/// Add Functionality
function addTask() {
    /// Get Input Values
    const taskInput = document.getElementById('todo-input');
    const taskDate = document.getElementById('todo-date');

    /// Validate Input
    if (validateInput(taskInput.value, taskDate.value)) {
        /// Create Task Object with a unique ID
        const newTask = {
            id: Date.now(), // ID unik berdasarkan timestamp
            task: taskInput.value,
            date: taskDate.value,
        }

        /// Add to database
        tasksDb.push(newTask);

        /// Render
        renderTasks();

        // Clear input fields
        taskInput.value = '';
        taskDate.value = '';
    }
}

/// Render Functionality
function renderTasks() {
    /// Clear Existing List
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = '';

    // Jika database kosong, tampilkan pesan
    if (tasksDb.length === 0) {
        taskList.innerHTML = '<li>No tasks added yet</li>';
        return; // Hentikan fungsi jika tidak ada task
    }

    /// Render Each Task
    tasksDb.forEach((taskObj) => {
        const li = document.createElement('li');
        // Set a data-id attribute to uniquely identify the task
        li.setAttribute('data-id', taskObj.id);

        // Create the inner HTML with task details and a delete button
        li.innerHTML = `
            <span class="task-details">${taskObj.task} - ${taskObj.date}</span>
            <button class="delete-btn">Hapus</button>
        `;
        taskList.appendChild(li);
    });
}

/// Delete All Functionality
function deleteAllTasks() {
    /// Clear Database
    tasksDb = [];

    /// Render
    renderTasks();
}

/// Delete a single task
function deleteTask(taskElement) {
    // Get the unique ID from the data-id attribute
    const taskId = Number(taskElement.getAttribute('data-id'));

    // Update the database by filtering out the task to be deleted
    tasksDb = tasksDb.filter(function(task) {
        return task.id !== taskId;
    });

    // Re-render the list
    renderTasks();
}

/// Event Listener for the entire task list (Event Delegation)
const taskList = document.getElementById('task-list');
taskList.addEventListener('click', function(event) {
    // Check if the clicked element is a delete button
    if (event.target.classList.contains('delete-btn')) {
        // Call the deleteTask function, passing the parent <li> element
        deleteTask(event.target.parentElement);
    }
});


/// Filter Functionality (Placeholder)
function filterTasks() { }

/// Input Validation
function validateInput(task, date) {
    /// Simple Validation
    if (task.trim() === '' || date.trim() === '') {
        alert('Please enter both task and due date.');
        return false;
    }
    return true;
}

// Initial render when the page loads
renderTasks();

