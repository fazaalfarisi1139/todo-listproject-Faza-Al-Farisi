// DOM Elements
const todoInput = document.getElementById('todo-input');
const dateInput = document.getElementById('date-input');
const addBtn = document.getElementById('add-btn');
const deleteAllBtn = document.getElementById('delete-all-btn');
const todoList = document.getElementById('todo-list');

// State
let todos = [];

// Render Todos
function renderTodos(filterDate = '') {
  todoList.innerHTML = '';

  let filteredTodos = todos;
  if (filterDate) {
    filteredTodos = todos.filter(todo => todo.date === filterDate);
  }

  if (filteredTodos.length === 0) {
    todoList.innerHTML = `<tr><td colspan="4" class="empty-msg">No task found</td></tr>`;
    return;
  }

  filteredTodos.forEach((todo, index) => {
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.date || '-'}</td>
      <td>${todo.completed ? 'Completed' : 'Pending'}</td>
      <td>
        <button onclick="toggleStatus(${index})">${todo.completed ? 'Undo' : 'Done'}</button>
        <button onclick="deleteTodo(${index})">Delete</button>
      </td>
    `;

    todoList.appendChild(row);
  });
}

// Add Todo
addBtn.addEventListener('click', () => {
  const task = todoInput.value.trim();
  const date = dateInput.value;

  if (task === '') {
    alert('Please enter a todo task!');
    return;
  }

  todos.push({ task, date, completed: false });
  todoInput.value = '';
  dateInput.value = '';

  renderTodos();
});

// Delete Todo
function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

// Toggle Status
function toggleStatus(index) {
  todos[index].completed = !todos[index].completed;
  renderTodos();
}

// Delete All
deleteAllBtn.addEventListener('click', () => {
  if (confirm('Are you sure to delete all tasks?')) {
    todos = [];
    renderTodos();
  }
});

// Filter Todo
document.getElementById('filter-btn').addEventListener('click', () => {
  const filterDate = dateInput.value;
  renderTodos(filterDate);
});

// Initial render
renderTodos();
