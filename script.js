const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const text = input.value.trim();
  if (text === '') return;

  const item = document.createElement('li');
  item.textContent = text;
  list.appendChild(item);

  input.value = '';
});
