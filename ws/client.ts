// wsClient.ts
import { setUsers, updateUserLocation } from '../store/userSlice';
import { store } from '../store';

export function initWebSocket() {
    const ws = new WebSocket('ws://localhost:3001');

    ws.onopen = () => {
        console.log('✅ Connected to WebSocket');
    };

    ws.onmessage = (event) => {
        const { type, payload } = JSON.parse(event.data);

        if (type === 'init') {
            store.dispatch(setUsers(payload));
        }
        if (type === 'update') {
            store.dispatch(
                updateUserLocation(payload)
            );
        }
    };

    ws.onerror = (err) => {
        console.error('❌ WS Error', err);
    };

    ws.onclose = () => {
        console.log('🔌 WS Disconnected');
    };
}
