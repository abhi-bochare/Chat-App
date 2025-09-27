const socket = io();
const messages = document.getElementById("messages");
const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("message");
const usernameInput = document.getElementById("username");

function formatTime(date) {
  const d = new Date(date);
  let hours = d.getHours();
  let minutes = d.getMinutes();
  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  minutes = minutes < 10 ? "0" + minutes : minutes;
  return `${hours}:${minutes} ${ampm}`;
}

function addMessage({ username, message, timestamp }) {
  const wrapper = document.createElement("div");
  wrapper.classList.add("message-wrapper");

  if (username === (usernameInput.value.trim() || "Anonymous")) {
    wrapper.classList.add("you");
  } else {
    wrapper.classList.add("other");
  }

  const userEl = document.createElement("div");
  userEl.classList.add("username");
  userEl.innerText = username;

  const msgEl = document.createElement("div");
  msgEl.classList.add("message");
  msgEl.innerText = message;

  const timeEl = document.createElement("div");
  timeEl.classList.add("timestamp");
  timeEl.innerText = formatTime(timestamp);

  wrapper.appendChild(userEl);
  wrapper.appendChild(msgEl);
  wrapper.appendChild(timeEl);

  messages.appendChild(wrapper);
  messages.scrollTop = messages.scrollHeight;
}

socket.on("loadMessages", (msgs) => {
  msgs.forEach((m) => addMessage(m));
});

socket.on("chatMessage", (msg) => {
  addMessage(msg);
});

sendBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim() || "Anonymous";
  const message = messageInput.value.trim();
  if (message) {
    socket.emit("chatMessage", { username, message });
    messageInput.value = "";
  }
});
