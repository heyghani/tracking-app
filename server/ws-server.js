// mock-ws-server.js
import WebSocket, { WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 3001 });

function randomNearby(lat, lng, scale = 0.002) {
  return {
    lat: lat + (Math.random() - 0.5) * scale,
    lng: lng + (Math.random() - 0.5) * scale,
  };
}

const users = Array.from({ length: 120 }, (_, i) => {
  const lat = -6.2 + (Math.random() - 0.5) * 0.1;
  const lng = 106.816 + (Math.random() - 0.5) * 0.1;
  return {
    id: i + 1,
    name: `User ${i + 1}`,
    lat,
    lng,
    speed: +(Math.random() * 5).toFixed(2),
    targetLat: lat,
    targetLng: lng,
  };
});

wss.on("connection", (ws) => {
  console.log("✅ Client connected");

  ws.send(JSON.stringify({ type: "init", payload: users }));

  const interval = setInterval(() => {
    for (let i = 0; i < users.length; i++) {
      if (Math.random() < 0.05) {
        const target = randomNearby(users[i].lat, users[i].lng, 0.02);
        users[i].targetLat = target.lat;
        users[i].targetLng = target.lng;
      }
    }

    const updates = [];
    for (const u of users) {
      const dx = u.targetLat - u.lat;
      const dy = u.targetLng - u.lng;

      const step = 0.0005 * (0.5 + Math.random()) * (u.speed / 2 + 1);
      if (Math.abs(dx) < 1e-6 && Math.abs(dy) < 1e-6) continue;
      u.lat += dx * step;
      u.lng += dy * step;
      u.lastSeen = Date.now();
      updates.push({
        id: u.id,
        name: u.name,
        lat: u.lat,
        lng: u.lng,
        speed: u.speed,
        lastSeen: u.lastSeen,
      });
    }
    if (updates.length) {
      const batchSize = 20;
      for (let i = 0; i < updates.length; i += batchSize) {
        const chunk = updates.slice(i, i + batchSize);
        wss.clients.forEach((client) => {
          if (client.readyState === WebSocket.OPEN)
            client.send(JSON.stringify({ type: "update", payload: chunk }));
        });
      }
    }
  }, 1000);

  ws.on("close", () => clearInterval(interval));
});

console.log("✅ Mock WS server running on ws://localhost:3001");
