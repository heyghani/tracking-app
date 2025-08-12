# Real-Time User Tracking with WebSocket & Redux

A real-time user tracking web application built with **React**, **Redux**, **Leaflet**, and **WebSocket**.  
It displays active users on a map, supports live location updates, and allows users to click on user names to recenter the map and open their details.

---

## 🚀 Requirements

- Node.js **>= 18**
- npm **>= 9**
- Working WebSocket server (see `/server` folder if provided)

---

## 🛠 Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/heyghani/tracking-app.git
   cd tracking-app
   ```

---

2. **Install Dependencies**
   ```bash
   npm install
   ```

---

3. **Start Development Server**
   ```bash
   npm run dev
   ```

---

4. **Run the WebSocket Server**
   ```bash
   npm run server
   ```

---

## 📡 Architecture & Decisions

1. State Management with Redux

- All user data is stored in a users slice.

- Actions handle:

  - Adding/updating users on location updates.

  - Tracking the currently "followed" user.

2. Real-Time Communication

- WebSocket client subscribes to locationUpdate events.

- On message:

  - Dispatches updateUserLocation to Redux.

  - Map updates instantly without manual refresh.

3. Map Rendering

- Leaflet for lightweight, interactive maps.

- MapView renders markers for all users from Redux.

- Marker references (markerRefs) are stored to allow programmatic popup opening.

4. Follow Mode

- Clicking a user's name in the sidebar:

  - Sets followUserId in Redux.

  - Recenters the map to the user’s location.

  - Opens the user’s marker popup automatically.

5. UI & Styling

- TailwindCSS for fast styling.

- Sidebar uses leaflet-control style to stay overlayed on the map.
