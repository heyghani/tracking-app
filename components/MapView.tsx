"use client";

import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { useEffect, useRef } from "react";
import L from "leaflet";
import { setFollowUser } from "../store/userSlice";
import MapControls from "./MapControls";

function FollowUser() {
  const dispatch = useDispatch();

  const { users, followUserId } = useSelector(
    (state: RootState) => state.users
  );
  const map = useMap();

  useEffect(() => {
    if (followUserId !== null) {
      const user = users.find((u) => u.id === followUserId);
      if (user) {
        map.setView([user.lat, user.lng], 15, { animate: true });
        setTimeout(() => dispatch(setFollowUser(null)), 500);
      }
    }
  }, [users, followUserId, map]);

  return null;
}

export default function MapView() {
  const dispatch = useDispatch();

  const { users } = useSelector((state: RootState) => state.users);
  const markerRefs = useRef<{ [key: string]: L.Marker }>({});

  const center: [number, number] = users.length
    ? ([users[0].lat, users[0].lng] as [number, number])
    : [-6.2, 106.816666]; // Default to Jakarta

  return (
    <MapContainer
      center={center}
      zoom={13}
      style={{ height: "100vh", width: "100%" }}
      className="w-full h-screen"
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {users.map((user) => (
        <Marker
          key={user.id}
          position={[user.lat, user.lng]}
          icon={L.icon({
            iconUrl:
              "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
            iconSize: [25, 41],
            iconAnchor: [12, 41],
          })}
          eventHandlers={{
            click: () => dispatch(setFollowUser(user.id)),
          }}
          ref={(ref) => {
            if (ref) markerRefs.current[user.id] = ref;
          }}
        >
          <Popup>
            <div className="text-sm">
              <strong>{user.name}</strong> <br />
              ID: {user.id} <br />
              Lat: {user.lat.toFixed(4)} <br />
              Lng: {user.lng.toFixed(4)}
              <br />
              Speed: {user.speed ? user.speed.toFixed(2) + " km/h" : "N/A"}{" "}
              <br />
            </div>
          </Popup>
        </Marker>
      ))}
      <FollowUser />
      <MapControls markerRefs={markerRefs} />
    </MapContainer>
  );
}
