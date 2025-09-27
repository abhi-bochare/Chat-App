const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mysql = require("mysql2");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1234",
  database: "chatdb",
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL Connected...");
});

app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("New user connected");

  db.query("SELECT * FROM messages ORDER BY timestamp ASC", (err, rows) => {
    if (!err) {
      socket.emit("loadMessages", rows);
    }
  });

  socket.on("chatMessage", ({ username, message }) => {
    const query = "INSERT INTO messages (username, message) VALUES (?, ?)";
    db.query(query, [username, message], (err) => {
      if (err) throw err;

      io.emit("chatMessage", {
        username,
        message,
        timestamp: new Date(),
      });
    });
  });

  socket.on("disconnect", () => {
    console.log("User disconnected...!");
  });
});

server.listen(3000, () =>
  console.log("Server running on http://localhost:3000")
);
