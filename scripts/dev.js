const { spawn, execSync } = require("child_process");
const path = require("path");

// Function to kill process listening on a given port
function clearPort(port) {
  try {
    let pid;
    if (process.platform === "win32") {
      const output = execSync("netstat -ano").toString();
      const lines = output.split("\n");
      for (const line of lines) {
        if (line.includes(`:${port}`) && line.includes("LISTENING")) {
          const parts = line.trim().split(/\s+/);
          pid = parts[parts.length - 1];
          break;
        }
      }
    } else {
      try {
        pid = execSync(`lsof -t -i:${port}`).toString().trim();
      } catch (e) {}
    }

    if (pid) {
      pid = parseInt(pid, 10);
      if (!isNaN(pid) && pid !== process.pid) {
        console.log(`📡 [Cleanup] Terminating process on port ${port} (PID: ${pid})...`);
        if (process.platform === "win32") {
          execSync(`taskkill /F /PID ${pid}`);
        } else {
          process.kill(pid, "SIGKILL");
        }
        console.log(`✅ [Cleanup] Port ${port} cleared.`);
      }
    } else {
      console.log(`📡 [Cleanup] Port ${port} is clear.`);
    }
  } catch (error) {
    console.log(`📡 [Cleanup] Port ${port} check skipped.`);
  }
}

// 1. Clean up ports 3000 and 5000 to prevent EADDRINUSE errors
clearPort(3000);
clearPort(5000);

// 2. Spawn Express backend server (from ../server/server.js)
const backendPath = path.resolve(__dirname, "../../server/server.js");
console.log(`🚀 Starting Express backend server... (${backendPath})`);

const backend = spawn("node", [backendPath], {
  stdio: "inherit",
  shell: false,
});

backend.on("error", (err) => {
  console.error("❌ Backend server failed to start:", err.message);
});

// 3. Spawn Next.js development server
console.log("🚀 Starting Next.js development server on port 3000...");
const nextDev = spawn("node", ["node_modules/next/dist/bin/next", "dev"], {
  stdio: "inherit",
  shell: true,
});

nextDev.on("close", (code) => {
  backend.kill();
  process.exit(code);
});

process.on("SIGINT", () => {
  backend.kill();
  nextDev.kill();
  process.exit(0);
});
