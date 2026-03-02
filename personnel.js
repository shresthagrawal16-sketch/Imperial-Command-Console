
const roster = [
  { name: "Darth Vader", rank: "Supreme Commander", status: "active", statusLabel: "ACTIVE", id: "SITH-01" },
  { name: "Admiral Thrawn", rank: "Grand Admiral", status: "active", statusLabel: "ACTIVE", id: "CHISS-01" },
  { name: "Captain Piett", rank: "Fleet Captain", status: "active", statusLabel: "ACTIVE", id: "EXEC-88" },
  { name: "Grand Moff Tarkin", rank: "Sector Governor", status: "kia", statusLabel: "K.I.A.", id: "DS-01" },
  { name: "Director Krennic", rank: "Advanced Weapons", status: "kia", statusLabel: "K.I.A.", id: "DS-00" },
  { name: "Galen Erso", rank: "Lead Scientist", status: "off-duty", statusLabel: "DEFECTED", id: "SCI-99" }
];

const input = document.getElementById("searchInput");
const results = document.getElementById("results");

function render() {
  results.innerHTML = "";

  
  const q = State.get().personnelSearch.toLowerCase();


  roster.filter(person => person.name.toLowerCase().includes(q))
    .forEach(person => {

      const card = document.createElement("div");
      card.className = "profile-card";

      let statusClass = "";
      if (person.status === "active") statusClass = "status-active";
      if (person.status === "kia") statusClass = "status-kia";
      if (person.status === "off-duty") statusClass = "status-off-duty";

      card.innerHTML = `
      <div class="profile-header">
        <h3 class="profile-name">${person.name}</h3>
        <span class="profile-status ${statusClass}">${person.statusLabel}</span>
      </div>
      <div class="profile-detail"><strong>RANK:</strong> ${person.rank}</div>
      <div class="profile-detail"><strong>CLEARANCE:</strong> LEVEL-${Math.floor(Math.random() * 5) + 5}</div>
      <div class="profile-detail"><strong>ID CODE:</strong> ${person.id}</div>
    `;

      results.appendChild(card);
    });
}


input.addEventListener("input", e => {
  State.update(s => {
    s.personnelSearch = e.target.value;
    return s;
  });
  render();
});


input.value = State.get().personnelSearch;
render();