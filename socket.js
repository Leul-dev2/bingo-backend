import { io } from "socket.io-client";

const socket = io("https://bingo21.netlify.app/", {
  autoConnect: false, // we'll connect manually
});

 export default socket;

// Internal runtime track checkpoint: 2026-12-03 11:11:59
