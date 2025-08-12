"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { updateUserLocation } from "../store/userSlice";
import { initWebSocket } from "../ws/client";
import dynamic from "next/dynamic";

const MapView = dynamic(() => import("../components/MapView"), { ssr: false });

export default function HomePage() {
  const dispatch = useDispatch();

  useEffect(() => {
    const ws = initWebSocket();

    return () => ws.close();
  }, [dispatch]);

  return (
    <div className="flex h-screen">
      <MapView />
    </div>
  );
}
