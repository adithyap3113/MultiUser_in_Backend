module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    // Join project room
    socket.on("join-project", ({ projectId, userEmail }) => {
      socket.join(projectId);
      socket.to(projectId).emit("user-joined", {
        message: `${userEmail} joined the project`
      });
    });

    // Activity update (mock)
    socket.on("activity", ({ projectId, activity }) => {
      socket.to(projectId).emit("activity-update", activity);
    });

    // Leave project
    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};
