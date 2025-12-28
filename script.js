document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const list = document.getElementById('todo-list');

  const loadTodos = () => {
    const data = localStorage.getItem('todos');
    if (!data) return;
    try {
      const todos = JSON.parse(data);
      todos.forEach(t => addTodoToDOM(t.text, t.completed, true));
    } catch (e) {
      console.error('Failed to load todos', e);
    }
  };

  const saveTodos = () => {
    const todos = [];
    list.querySelectorAll('li').forEach(li => {
      const label = li.querySelector('label');
      const checkbox = li.querySelector('input[type=checkbox]');
      todos.push({ text: label.textContent, completed: checkbox.checked });
    });
    localStorage.setItem('todos', JSON.stringify(todos));
  };

  const createTodoElement = (text, completed) => {
    const li = document.createElement('li');
    if (completed) li.classList.add('completed');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = completed;
    checkbox.addEventListener('change', () => {
      li.classList.toggle('completed', checkbox.checked);
      saveTodos();
    });

    const label = document.createElement('label');
    label.textContent = text;

    const delBtn = document.createElement('button');
    delBtn.textContent = '×';
    delBtn.className = 'delete';
    delBtn.addEventListener('click', () => {
      li.remove();
      saveTodos();
    });

    li.appendChild(checkbox);
    li.appendChild(label);
    li.appendChild(delBtn);

    return li;
  };

  const addTodoToDOM = (text, completed = false, skipSave = false) => {
    const li = createTodoElement(text, completed);
    list.appendChild(li);
    if (!skipSave) saveTodos();
  };

  form.addEventListener('submit', e => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addTodoToDOM(text);
    input.value = '';
  });

  loadTodos();
});