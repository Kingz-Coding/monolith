// Hamburger Menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('nav ul');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
  hamburger.classList.toggle('active'); // animate hamburger to X
});

// Modal
const enterBtn = document.querySelector('.enter-btn');
const modal = document.getElementById('task-modal');
const closeBtn = document.getElementById('close-btn');

enterBtn.addEventListener('click', () => {
  modal.style.display = 'flex';
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

// Task Manager
const addTaskBtn = document.getElementById('add-task');
const clearAllBtn = document.getElementById('clear-all'); // new
const newTaskInput = document.getElementById('new-task');
const taskList = document.getElementById('task-list');
const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');

let tasks = [];

function updateProgress() {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  progressBar.style.width = percent + '%';
  progressText.textContent = `${percent}% Completed`;
}

function renderTasks() {
  taskList.innerHTML = '';
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.textContent = task.text;
    if (task.completed) li.classList.add('completed');

    li.addEventListener('click', () => {
      tasks[index].completed = !tasks[index].completed;
      renderTasks();
      updateProgress();
    });

    taskList.appendChild(li);
  });
}

// Add Task
addTaskBtn.addEventListener('click', () => {
  const text = newTaskInput.value.trim();
  if (text === '') return;
  tasks.push({ text, completed: false });
  newTaskInput.value = '';
  renderTasks();
  updateProgress();
});

// Clear All Tasks
clearAllBtn.addEventListener('click', () => {
  tasks = [];
  renderTasks();
  updateProgress();
});

// Philosophy Generator
const philosophyBtn = document.getElementById('generate-philosophy');
const philosophyText = document.getElementById('philosophy-text');

const philosophies = [
  "Silence is the ultimate weapon of power.",
  "Discipline is the bridge between goals and accomplishment.",
  "Strength is built in the quiet moments.",
  "A calm mind is the foundation of mastery.",
  "To conquer yourself is the greatest victory.",
  "Mastery begins when excuses end.",
  "Clarity comes from simplicity, not noise.",
  "Patience is the companion of wisdom.",
  "The mind that is still is the mind that moves mountains.",
  "Endurance is forged through consistency, not intensity."
];

philosophyBtn.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * philosophies.length);
  philosophyText.textContent = philosophies[randomIndex];
});

const timerLink = document.getElementById("Timer");
const timermodal = document.getElementById("pomodoroModal");
const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const restartBtn = document.getElementById("restartBtn");
const closeModal = document.getElementById('closeModal');



let time = 25 * 60; // 25 minutes
let interval = null;
let isRunning = false;

function updateDisplay() {
  let minutes = Math.floor(time / 60);
  let seconds = time % 60;
  timerDisplay.textContent =
    `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

timerLink.addEventListener("click", (e) => {
  e.preventDefault();
  timermodal.classList.add("show");
});

startBtn.addEventListener("click", () => {
  if (!isRunning) {
    isRunning = true;
    interval = setInterval(() => {
      if (time > 0) {
        time--;
        updateDisplay();
      } else {
        clearInterval(interval);
        isRunning = false; 
        alert("Pomodoro complete! Take a break ☕");
      }
    }, 1000);
  }
});

pauseBtn.addEventListener("click", () => {
  clearInterval(interval);
  isRunning = false;
});

restartBtn.addEventListener("click", () => {
  clearInterval(interval);
  isRunning = false;
  time = 25 * 60;
  updateDisplay();
});

closeModal.addEventListener('click', () => {
  timermodal.classList.remove("show");
});


updateDisplay();

const form = document.getElementById('contact-form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Transmission received. Continue building.');
  form.reset();
});
