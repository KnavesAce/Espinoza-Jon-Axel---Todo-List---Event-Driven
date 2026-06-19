document.getElementById('addBtn').addEventListener('click', () => addTask());
 
document.getElementById('taskInput').addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
      addTask();
    }
  });

//Add task function
function addTask(taskTextParam = null, isDone = false) {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskTextParam || taskInput.value.trim();
    if (taskText === '') return;

    const li = document.createElement('li');
    if (isDone) li.classList.add('done');

    const leftDiv = document.createElement('div');
    leftDiv.classList.add('taskLeft');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('taskCheckbox');
    checkbox.checked = isDone;

    const span = document.createElement('span');
    span.textContent = ` ${taskText}`;
    span.classList.add('taskText');

    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.classList.add('removeBtn');
    removeBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        li.remove();
        updateLocalStorage();

        Swal.fire({
        title: 'Task has been removed.',
        text: 'Yay nabawasan gawain!',
        imageUrl: 'imgs/remove.jfif',
        imageWidth: 200,
        imageHeight: 200,
        imageAlt: 'Remove',
        timer: 1500,
        showConfirmButton: false
        });
    });
    
    checkbox.addEventListener('change', function () {
        li.classList.toggle('done', checkbox.checked);
        li.remove();
        const taskList = document.getElementById('taskList');
        checkbox.checked ? taskList.appendChild(li) : taskList.prepend(li);
        updateLocalStorage();
    });

    li.appendChild(leftDiv);
    li.appendChild(removeBtn);

    document.getElementById('taskList').prepend(li);
    if (!taskTextParam) taskInput.value = '';

    updateLocalStorage();

    if (!taskTextParam) {
        Swal.fire({
        title: 'Task has been added.',
        text: 'Aray ko! Bagong gawain na naman!',
        imageUrl: 'imgs/add.jpg',
        imageWidth: 200,
        imageHeight: 200,
        imageAlt: 'Add cat',
        timer: 1500,
        showConfirmButton: false
        });
        }
}

//Remove All function
document.getElementById('removeAllBtn').addEventListener('click', function () {
    const taskList = document.getElementById('taskList');

    if (taskList.children.length === 0) {
    Swal.fire({
        title: 'Nothing to remove!',
        text: 'Your task list is already empty.',
        imageUrl: 'imgs/confused.webp',
        imageWidth: 200,
        imageHeight: 300,
        imageAlt: 'Confused cat',
        timer: 1500,
        showConfirmButton: false
    });
    return;
    }

    taskList.innerHTML = '';
    localStorage.removeItem('catTasks');

    Swal.fire({
        title: 'All of your tasks are removed',
        text: 'Pwede na mag bebe time!',
        imageUrl: 'imgs/bebetime.jpg',
        imageWidth: 200,
        imageHeight: 300,
        imageAlt: 'Bebe time',
        timer: 1500,
        showConfirmButton: false
    });
});

// Toggle Dark Mode
document.getElementById('toggleDarkMode').addEventListener('click', function () {
    document.body.classList.toggle('dark');

    const modeBtn = document.getElementById('toggleDarkMode');
    const isDark = document.body.classList.contains('dark');
    const catImg = document.getElementById('cat-img');

    if (isDark) {
        modeBtn.textContent = '☀️ Light Mode';
        catImg.src = 'imgs/chanchan.jpg'; 
        localStorage.setItem('theme', 'dark');
    } else {
        modeBtn.textContent = '🌙 Dark Mode';
        catImg.src = 'imgs/light.jpg';
        localStorage.setItem('theme', 'light');
    }
});

function updateLocalStorage() {
    const tasks = [];
    const taskItems = document.querySelectorAll('#taskList li');
    taskItems.forEach(li => {
        const text = li.querySelector('.taskText').textContent.trim();
        const isDone = li.classList.contains('done');
        tasks.push({ text, isDone });
    });
    
    localStorage.setItem('catTasks', JSON.stringify(tasks));
    }
    window.addEventListener('DOMContentLoaded', function () {
    const savedTasks = JSON.parse(localStorage.getItem('catTasks')) || [];
    savedTasks.forEach(task => addTask(task.text, task.isDone));
    });
    
    window.addEventListener('DOMContentLoaded', function () {
    const savedTheme = localStorage.getItem('theme');
    const modeBtn = document.getElementById('toggleDarkMode');
    const catImg = document.getElementById('cat-img');
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark');
        modeBtn.textContent = '☀️ Light Mode';
        catImg.src = 'imgs/chanchan.jpg';
    } else {
        document.body.classList.remove('dark');
        modeBtn.textContent = '🌙 Dark Mode';
        catImg.src = 'imgs/light.jpg';
    }
});
      
  
  
  
