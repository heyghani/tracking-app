// store/userSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface User {
    id: number;
    name: string;
    lat: number;
    lng: number;
    speed?: number;
    lastSeen?: number;
}

interface UserState {
    users: User[];
    followUserId: number | null;
}

const initialState: UserState = {
    users: [],
    followUserId: null
};

const userSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        setUsers(state, action: PayloadAction<User[]>) {
            state.users = action.payload;
        },
        updateUserLocation(state, action: PayloadAction<User[]>) {
            const updates = action.payload;
            updates.forEach((u) => {
                const idx = state.users.findIndex((user) => user.id === u.id);
                if (idx !== -1) {
                    state.users[idx] = { ...state.users[idx], ...u };
                } else {
                    state.users.push(u);
                }
            });
        },
        setFollowUser(state, action: PayloadAction<number | null>) {
            state.followUserId = action.payload;
        },
        clearFollowUser(state) {
            state.followUserId = null;
        }
    }
});

export const { setUsers, updateUserLocation, setFollowUser, clearFollowUser } = userSlice.actions;
export default userSlice.reducer;
