import { getTasks, createTask, removeTask,checkTask, uncheckTask } from "./functions.js";
const userInput = document.getElementById('task-input');
const addTaskButton = document.getElementById('add-task-btn');
const tasksList = document.getElementById('tasks-list');



const GET_TASKS_URL = 'https://us-central1-js04-b4877.cloudfunctions.net/tasks'
const CREATE_TASK_URL = 'https://us-central1-js04-b4877.cloudfunctions.net/tasks/create'

let task = '';

// User input event listener
userInput.addEventListener('input', (e) => {
    task = e.target.value;
    if(!task) {
        addTaskButton.disabled = true;
    } else {
        addTaskButton.disabled = false; 
    }
});
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});
// Add task button click event
addTaskButton.addEventListener('click', addTask);

// Load tasks on page load
window.addEventListener("load", (event) => {
  console.log("page is fully loaded");
  getTasks(GET_TASKS_URL).then(tasks => {
      renderTasks(tasks.data);
  });
});

async function addTask() {
    const isCreated = await createTask(CREATE_TASK_URL, task);
    if(isCreated) {
        const response = await getTasks(GET_TASKS_URL)
        renderTasks(response.data);
    }
    userInput.value = '';
    addTaskButton.disabled = true;
}

// Function to render tasks
function renderTasks(tasks, wrapper) {
    tasksList.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        const taskTitle = document.createElement('span');
        taskTitle.textContent = task.text;
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', async (e) => {
            if (e.target.checked) {
                const res = await checkTask(GET_TASKS_URL, task.id);
                if(res.ok !== 'ok') {
                    checkbox.checked = true;
                }
            } else {
                const res = await uncheckTask(GET_TASKS_URL, task.id);
                if(res.ok !== 'ok') {
                    checkbox.checked = false;
                }
            }
        });
        const removeTaskButton = document.createElement('button');
        removeTaskButton.textContent = 'Remove';
        removeTaskButton.addEventListener('click', async () => {
            const result = await removeTask(GET_TASKS_URL, task.id);
            if (result.status === 'ok') {
                li.style.animation = 'fadeOut 0.3s forwards';
                const response = await getTasks(GET_TASKS_URL)
                renderTasks(response.data);
            }
        });
        li.append(taskTitle);
        li.append(checkbox);
        li.append(removeTaskButton);
        tasksList.append(li);
    });
}

