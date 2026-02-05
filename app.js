const container = document.getElementById("notes-container");
const btn = document.getElementById("add-note-btn");
const dateInput = document.getElementById("note-date");
const moodInput = document.getElementById("note-mood");
const contentInput = document.getElementById("note-content");
const calendarEl = document.getElementById("calendar");
const monthTitle = document.getElementById("monthTitle");
const prevBtn = document.getElementById("prevMonth");
const nextBtn = document.getElementById("nextMonth");

let currentMonth = new Date();
let selectedDate = null;

if (dateInput) {
  dateInput.value = new Date().toISOString().split("T")[0];
}
let notes = JSON.parse(localStorage.getItem("therapyNotes")) || [];

function saveStorage() {
  localStorage.setItem("therapyNotes", JSON.stringify(notes));
}

function render() {
  container.innerHTML = "";

  notes.forEach((note, index) => {
    const card = document.createElement("div");
    card.className = "note-card";

    card.innerHTML = `
        <small>${note.date} | Ruh Hali: ${note.mood}/10</small>
        <p>${note.content}</p>
        <button class="delete-btn" data-index="${index}">Sil</button>
        `;

    container.appendChild(card);
  });
}

btn.addEventListener("click", () => {
  if (!contentInput.value) return;
  notes.unshift({
    date: dateInput.value,
    mood: moodInput.value,
    content: contentInput.value,
  });

  saveStorage();
  render();
  renderCalender();

  contentInput.value = "";
  moodInput.value = "";
});

container.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const id = e.target.dataset.index;
    notes.splice(id, 1);
    saveStorage();
    render();
    renderCalender();
  }
});

function renderCalender() {
  calendarEl.innerHTML = "";

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  monthTitle.innerText = currentMonth.toLocaleString("tr", {
    month: "long",
    year: "numeric",
  });

  const lastDay = new Date(year, month + 1, 0).getDate();

  for (let d = 1; d <= lastDay; d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

    const div = document.createElement("div");
    div.className = "cal-day";
    div.innerText = d;

    if (notes.some((n) => n.date === dateStr)) {
      div.classList.add("has-note");
    }

    div.onclick = () => {
      selectedDate = dateStr;
      filterNotesByDate(dateStr);
    };

    calendarEl.appendChild(div);
  }
}

function filterNotesByDate(dateStr) {
  container.innerHTML = "";

  notes
    .map((note, index) => ({ note, index }))
    .filter((obj) => obj.note.date === dateStr)
    .forEach((obj) => {
      const card = document.createElement("div");
      card.className = "note-card";

      card.innerHTML = `
      <small>${obj.note.date} | Ruh Hali: ${obj.note.mood}/10</small>
      <p>${obj.note.content}</p>
      <button class="delete-btn" data-index="${obj.index}">Sil</button>
      `;
      container.appendChild(card);
    });
}
prevBtn.onclick = () => {
  currentMonth.setMonth(currentMonth.getMonth() - 1);
  renderCalender();
};
nextBtn.onclick = () => {
  currentMonth.setMonth(currentMonth.getMonth() + 1);
  renderCalender();
};

render();
renderCalender();
