const chatWindow = document.getElementById("chatWindow");
const msgInput = document.getElementById("msgInput");
const transmitBtn = document.getElementById("transmitBtn");


const systemResponses = [
  "Affirmative, Commander. Transmission relayed to the Devastator fleet.",
  "Order received. Rerouting power to the forward deflector shields.",
  "Negative. Sector 4 is currently experiencing heavy Rebel interference.",
  "Understood. Dispatching a squadron of TIE Interceptors to your coordinates immediately.",
  "Encryption protocol verified. Standby for data packet download..."
];

function render() {
  chatWindow.innerHTML = "";
  const state = State.get();


  if (state.comms.length === 0) {
    chatWindow.innerHTML = `
            <div class="message system-msg">
                <span class="sender">[SYSTEM]</span> Secure channel established with Interdictor Fleet. Awaiting command directive...
            </div>
        `;
  }

  state.comms.forEach(m => {
    const isCommander = m.sender === "commander";
    const msgClass = isCommander ? "commander-msg" : "system-msg";
    const senderName = isCommander ? "[COMMANDER]" : "[SYSTEM]";

    const div = document.createElement("div");
    div.className = `message ${msgClass}`;
    div.innerHTML = `<span class="sender">${senderName}</span> ${m.text}`;

    chatWindow.appendChild(div);
  });

 
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function sendMessage() {
  const text = msgInput.value.trim();
  if (!text) return; 

  
  State.update(s => {
    s.comms.push({ sender: "commander", text: text });
    return s;
  });

  msgInput.value = "";
  msgInput.disabled = true;
  transmitBtn.disabled = true;
  render();


  const typingIndicator = document.createElement("div");
  typingIndicator.className = "typing-indicator";
  typingIndicator.id = "typing";
  typingIndicator.innerText = "Incoming encrypted transmission...";
  chatWindow.appendChild(typingIndicator);
  chatWindow.scrollTop = chatWindow.scrollHeight;

  setTimeout(() => {
    const randomReply = systemResponses[Math.floor(Math.random() * systemResponses.length)];

    State.update(s => {
      s.comms.push({ sender: "system", text: randomReply });
      return s;
    });

 
    msgInput.disabled = false;
    transmitBtn.disabled = false;
    msgInput.focus();
    render();
  }, 1500);
}


msgInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    sendMessage();
  }
});

render();