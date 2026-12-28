/**
 * Experiment 7: Dependency-Free MongoDB Port Connectivity Verifier
 *
 * Uses Node.js built-in `net` module to test whether MongoDB is reachable
 * on host:port (defaults to 127.0.0.1:27017) without installing npm packages.
 */

const net = require("node:net");

const host = process.env.MONGO_HOST || "127.0.0.1";
const port = Number(process.env.MONGO_PORT || 27017);
const timeoutMs = 3000;

const socket = new net.Socket();
socket.setTimeout(timeoutMs);

socket.once("connect", () => {
  console.log(`[OK] MongoDB TCP port is reachable at ${host}:${port}`);
  socket.destroy();
  process.exit(0);
});

socket.once("timeout", () => {
  console.error(`[FAIL] Timed out connecting to ${host}:${port} after ${timeoutMs}ms.`);
  socket.destroy();
  process.exit(1);
});

socket.once("error", (err) => {
  console.error(`[FAIL] Cannot reach MongoDB at ${host}:${port} (${err.message}).`);
  console.error("Tip: Start the MongoDB Windows service with: Start-Service MongoDB");
  socket.destroy();
  process.exit(1);
});

socket.connect(port, host);
