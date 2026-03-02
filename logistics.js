
function updateUI(resourceId, value) {
  const textEl = document.getElementById(`val-${resourceId}`);
  const barEl = document.getElementById(`bar-${resourceId}`);
  const cardEl = document.getElementById(`card-${resourceId}`);

  if (!textEl || !barEl || !cardEl) return;


  textEl.innerText = `${value}%`;
  barEl.style.width = `${value}%`;

 
  barEl.classList.remove('fill-red', 'fill-orange', 'fill-green');
  cardEl.classList.remove('critical', 'warning', 'stable');


  if (value < 30) {
    barEl.classList.add('fill-red');
    cardEl.classList.add('critical');
  } else if (value < 60) {
    barEl.classList.add('fill-orange');
    cardEl.classList.add('warning');
  } else {
    barEl.classList.add('fill-green');
    cardEl.classList.add('stable');
  }
}


function render() {
  const s = State.get();
  updateUI('fuel', s.logistics.fuel);
  updateUI('power', s.logistics.power);
  updateUI('supplies', s.logistics.supplies);
}


function resupply(resourceId, amountToAdd, btnElement) {

  
  State.update(s => {
    let newVal = s.logistics[resourceId] + amountToAdd;
    if (newVal > 100) newVal = 100; // Cap at 100%
    s.logistics[resourceId] = newVal;
    return s;
  });


  render();


  const originalText = btnElement.innerText;
  btnElement.innerText = "SUPPLIES EN ROUTE...";
  btnElement.style.color = "#00ff41";
  btnElement.style.borderColor = "#00ff41";
  btnElement.disabled = true;

  setTimeout(() => {
    const currentVal = State.get().logistics[resourceId];
    if (currentVal === 100) {
      btnElement.innerText = "MAX CAPACITY";
      btnElement.style.color = "#888";
      btnElement.style.borderColor = "#555";
    } else {
      btnElement.innerText = originalText;
      btnElement.style.color = "";
      btnElement.style.borderColor = "";
    }
    btnElement.disabled = false;
  }, 2000);
}


render();