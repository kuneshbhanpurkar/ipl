import { io } from 'socket.io-client';

// In production, this would be the actual URL of the deployed backend
const SOCKET_URL = import.meta.env.VITE_WEBSOCKET_URL || 'http://localhost:3000';

export const socket = io(SOCKET_URL, {
  autoConnect: false, // Don't connect until we explicitly call socket.connect()
});
