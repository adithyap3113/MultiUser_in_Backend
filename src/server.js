require("dotenv").config();
const http = require("http");
const { Server } = require("socket.io");
const app = require("./app");
const sequelize = require("./config/db");
const socketHandler = require("./sockets/socket");

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*"
  }
});

// Attach socket logic
socketHandler(io);

const PORT = process.env.PORT || 3000;

sequelize.sync().then(() => {
  console.log("Database connected");
  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
