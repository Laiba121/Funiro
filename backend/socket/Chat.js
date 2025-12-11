import Message from "../models/Message.js";

export default function chatSocket(io) {
  io.on("connection", (socket) => {
    const username = socket.handshake.query.username;
    console.log(`${username} connected`);

    // Send chat history from DB
    Message.find()
      .sort({ createdAt: 1 })
      .limit(50)
      .then((msgs) => socket.emit("chatHistory", msgs));

    // When user sends a message
    socket.on("sendMessage", async (msg) => {
      try {
        const newMsg = new Message({
          username: msg.username,
          text: msg.text,
        });
        await newMsg.save();

        // Broadcast to all connected users
        io.emit("message", newMsg);
      } catch (err) {
        console.error("Error saving message:", err);
      }
    });

    // When user disconnects
    socket.on("disconnect", () => {
      console.log(`${username} disconnected`);
    });
  });
}
