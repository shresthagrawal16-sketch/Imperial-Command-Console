const board = document.getElementById("board");
const input = document.getElementById("taskInput");


const columns = [
  { id: "todo", title: "[ PENDING ]" },
  { id: "active", title: "[ IN PROGRESS ]" },
  { id: "done", title: "[ COMPLETED ]" }
];

function render() {
  board.innerHTML = "";
  const state = State.get();

  columns.forEach(col => {
  
    const div = document.createElement("div");
    div.className = "kanban-column";
    div.dataset.status = col.id;

  
    div.innerHTML = `
        <div class="col-header">
            <h2>${col.title}</h2>
            <div class="line-dec"></div>
        </div>
        <div class="task-list" id="list-${col.id}"></div>
    `;

div.ondragover = e => {
  e.preventDefault();
  div.classList.add("drag-over");
};

div.ondragleave = () => {
  div.classList.remove("drag-over");
};

div.ondrop = e => {
  div.classList.remove("drag-over");
  const id = e.dataTransfer.getData("text");
  State.update(s => {
    const task = s.directives.find(t => t.id == id);
    if (task) task.status = col.id;
    return s;
  });
  render();
};

    const listContainer = div.querySelector('.task-list');

   
    state.directives.filter(t => t.status == col.id).forEach(task => {
      const card = document.createElement("div");

   
      let extraClass = "";
      if (col.id === "active") extraClass = "active-task";
      if (col.id === "done") extraClass = "finished-task";

      card.className = `task-card ${extraClass}`;
      card.draggable = true;

      
      card.innerHTML = `
        <h3>Directive • ${task.id.toString().slice(-4)}</h3>
<p class="directive-meta">SECURITY LEVEL: ${Math.floor(Math.random()*5)+5}</p>
<p>${task.text}</p>
      `;

      card.ondragstart = e => e.dataTransfer.setData("text", task.id);
      listContainer.appendChild(card);
    });

    board.appendChild(div);
  });
}

function addTask() {
  if (!input.value) return;
  State.update(s => {
    s.directives.push({ id: Date.now(), text: input.value, status: "todo" });
    return s;
  });
  input.value = "";
  render();
}


input.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    addTask();
  }
});


render();