const STORAGE_KEY = "sars_final_v1";

const defaultState = {
  theme: "dark",
  directives: [],
  logistics: { fuel: 70, power: 60, supplies: 80 },
  comms: [],
  personnelSearch: ""
};

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : structuredClone(defaultState);
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

const State = {
  get() { return loadState(); },
  update(updater) {
    const current = loadState();
    const updated = updater(current);
    saveState(updated);
    return updated;
  }
};
