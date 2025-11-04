const express = require("express");
const http = require("http");
const socket = require("socket.io");
const app = express();
const server = http.createServer(app);
const io = socket(server);

app.use(express.static("public"));

let players = {};

io.on("connection", (socket) => {
    players[socket.id] = { id: socket.id, x: 200, y: 200 };

    // ✅ 플레이어 준비되면 currentPlayers 전달
    socket.on("ready", () => {
        socket.emit("currentPlayers", players);
        socket.broadcast.emit("newPlayer", players[socket.id]);
    });

    socket.on("move", (pos) => {
        players[socket.id].x = pos.x;
        players[socket.id].y = pos.y;
        socket.broadcast.emit("playerMoved", players[socket.id]);
    });

    // ✅ 추가: 채팅 메시지 처리
    socket.on("chatMessage", (data) => {
        io.emit("chatMessage", { id: socket.id, message: data.message });
    });

    socket.on("disconnect", () => {
        delete players[socket.id];
        io.emit("disconnectPlayer", socket.id);
    });
});

server.listen(3000, () => console.log("✨ Cozy Room Server Running on :3000"));
