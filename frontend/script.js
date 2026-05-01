const BASE_URL = "http://localhost:5000/api";


function getToken() {
  return localStorage.getItem("token");
}

// Load tasks
async function loadTasks() {
  const res = await fetch(`${BASE_URL}/tasks/project/1`, {
    headers: {
      Authorization: "Bearer " + getToken(),
    },
  });

  const data = await res.json();

  const container = document.getElementById("tasks");
  container.innerHTML = "<h2>Tasks</h2>";

  data.forEach(task => {
    container.innerHTML += `
      <p>${task.title} - ${task.status}</p>
    `;
  });
}

// Load overdue tasks
async function loadOverdue() {
  const res = await fetch(`${BASE_URL}/tasks/overdue`, {
    headers: {
      Authorization: "Bearer " + getToken(),
    },
  });

  const data = await res.json();

  const container = document.getElementById("tasks");
  container.innerHTML = "<h2>Overdue Tasks</h2>";

  data.forEach(task => {
    container.innerHTML += `
      <p>${task.title} - ${task.status}</p>
    `;
  });
}