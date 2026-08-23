const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');
const themeToggle = document.getElementById('theme-toggle');

themeToggle.addEventListener('click', function () {
  document.body.classList.toggle('dark');
});

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const text = input.value.trim();
  if (text === '') return;

  const item = document.createElement('li');

  const label = document.createElement('span');
  label.textContent = text;

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Eliminar';
  deleteBtn.addEventListener('click', function () {
    item.remove();
  });

  item.appendChild(label);
  item.appendChild(deleteBtn);
  list.appendChild(item);

  input.value = '';
});
