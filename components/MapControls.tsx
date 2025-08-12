"use client";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../store";
import { setFollowUser, clearFollowUser } from "../store/userSlice";

interface MapControlsProps {
  markerRefs: any;
}

export default function MapControls({ markerRefs }: MapControlsProps) {
  const dispatch = useDispatch();
  const { users, followUserId } = useSelector(
    (state: RootState) => state.users
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [open, setOpen] = useState(false);

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.id.toString().includes(searchTerm)
  );

  const handleFollow = (id: number) => {
    if (followUserId === id) {
      dispatch(clearFollowUser());
    } else {
      dispatch(setFollowUser(id));
      const marker = markerRefs.current[id];
      if (marker) {
        marker.openPopup();
      }
    }
  };

  return (
    <>
      <button
        className="fixed top-4 right-4 z-[10000] sm:hidden bg-black text-white px-3 py-2 rounded shadow"
        onClick={() => setOpen((prevState) => !prevState)}
      >
        {open ? "Close" : "Users"}
      </button>
      <div
        className={`leaflet-control leaflet-bar fixed !float-right bg-black shadow-md p-3 max-h-[90vh] overflow-y-auto z-[9999]
          transition-all duration-300
          w-full bottom-0 left-0 right-0 sm:w-64 sm:top-8 sm:right-8 sm:left-auto sm:bottom-auto
          ${open ? "block" : "hidden"} sm:block
          rounded-t-lg sm:rounded-lg
        `}
      >
        <h3 className="text-sm font-semibold text-gray-300 mb-2">
          Active Users
        </h3>
        <input
          type="text"
          placeholder="Search by name or ID"
          className="w-full border rounded px-2 py-1 mb-3 focus:outline-none focus:ring focus:border-blue-400"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <ul className="space-y-1 divide-y divide-gray-200">
          {filteredUsers.map((user) => (
            <li
              key={user.id}
              className="flex items-center justify-between py-2 px-1 hover:bg-gray-50 transition-colors cursor-pointer rounded"
              onClick={() => {
                dispatch(setFollowUser(user.id));
                const marker = markerRefs.current[user.id];
                if (marker) marker.openPopup();
                if (!window.matchMedia("(min-width: 640px)").matches)
                  setOpen(false);
              }}
            >
              <div>
                <p className="text-sm font-medium text-gray-300 hover:text-gray-700">
                  {user.name}
                </p>
                <p className="text-xs text-gray-500">
                  Lat: {user.lat.toFixed(5)}, Lng: {user.lng.toFixed(5)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
