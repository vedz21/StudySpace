
const rooms = {
  Library: { emoji: "📖", tagline: "Quiet and calm, good for reading", bg: "#f3ead9", accent: "#8a6a3c" },
  Cafe: { emoji: "☕", tagline: "Warm and cosy background", bg: "#f6e6dd", accent: "#a9583a" },
  Forest: { emoji: "🌲", tagline: "Fresh, calm and green", bg: "#e9f2e6", accent: "#3f6b45" },
  Lounge: { emoji: "🎵", tagline: "Relaxed, chill vibes", bg: "#efe6f6", accent: "#5b4380" }
};


const urlParams = new URLSearchParams(window.location.search);
const roomKey = urlParams.get("room") in rooms ? urlParams.get("room") : "Library";
const room = rooms[roomKey];


const roomNameEl = document.getElementById("roomName");
if (roomNameEl) {
  roomNameEl.textContent = room.emoji + " " + roomKey + " Room";
  document.getElementById("roomTag").textContent = room.tagline;
  document.title = roomKey + " — StudySpace";


  document.documentElement.style.setProperty("--bg", room.bg);
  document.documentElement.style.setProperty("--accent", room.accent);
}




let totalSeconds = 25 * 60;
let timerInterval = null;

const timeDisplay = document.getElementById("timeDisplay");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const modeButtons = document.querySelectorAll(".mode-btn");

function updateTimeDisplay() {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  timeDisplay.textContent =
    String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}

function startTimer() {
  if (timerInterval !== null) return;
  timerInterval = setInterval(function () {
    if (totalSeconds > 0) {
      totalSeconds--;
      updateTimeDisplay();
    } else {
      clearInterval(timerInterval);
      timerInterval = null;
      alert("Time's up!");
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function switchMode(minutes, clickedButton) {
  pauseTimer();
  totalSeconds = minutes * 60;
  updateTimeDisplay();


  modeButtons.forEach(function (btn) {
    btn.classList.remove("active");
  });
  clickedButton.classList.add("active");
}

function resetTimer() {
  pauseTimer();
  const activeButton = document.querySelector(".mode-btn.active");
  const minutes = Number(activeButton.dataset.minutes);
  totalSeconds = minutes * 60;
  updateTimeDisplay();
}

if (startBtn) {
  startBtn.addEventListener("click", startTimer);
  pauseBtn.addEventListener("click", pauseTimer);
  resetBtn.addEventListener("click", resetTimer);

  modeButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchMode(Number(btn.dataset.minutes), btn);
    });
  });

  updateTimeDisplay();
}



const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const storageKey = "studyspace-tasks-" + roomKey;

function loadTasks() {
  const saved = localStorage.getItem(storageKey);
  return saved ? JSON.parse(saved) : [];
}

function saveTasks(tasks) {
  localStorage.setItem(storageKey, JSON.stringify(tasks));
}

function renderTasks() {
  const tasks = loadTasks();
  taskList.innerHTML = "";

  tasks.forEach(function (task, index) {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const span = document.createElement("span");
    span.textContent = task.text;
    span.addEventListener("click", function () {
      const current = loadTasks();
      current[index].done = !current[index].done;
      saveTasks(current);
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", function () {
      const current = loadTasks();
      current.splice(index, 1);
      saveTasks(current);
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  const remaining = tasks.filter(function (t) { return !t.done; }).length;
  taskCount.textContent = tasks.length
    ? remaining + " of " + tasks.length + " left"
    : "No tasks yet — add one above.";
}

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return;

  const tasks = loadTasks();
  tasks.push({ text: text, done: false });
  saveTasks(tasks);
  taskInput.value = "";
  renderTasks();
}

if (addTaskBtn) {
  addTaskBtn.addEventListener("click", addTask);
  taskInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") addTask();
  });
  renderTasks();
}




const quotes = [
  "Small steady sessions beat one big all-nighter.",
  "You don't need motivation to begin — begin, and motivation follows.",
  "Progress is quiet. Keep going.",
  "One focused hour beats three distracted ones.",
  "Done is better than perfect."
];

const quoteText = document.getElementById("quoteText");
const nextQuoteBtn = document.getElementById("nextQuoteBtn");

function showRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  quoteText.textContent = quotes[randomIndex];
}

if (quoteText) {
  showRandomQuote();
  nextQuoteBtn.addEventListener("click", showRandomQuote);
}
