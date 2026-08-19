const { spawn, execSync } = require("child_process");
const path = require("path");

// 1. Port cleanup logic
try {
  let pid;
  if (process.platform === "win32") {
    const output = execSync("netstat -ano").toString();
    const lines = output.split("\n");
    for (const line of lines) {
      if (line.includes(":3000") && line.includes("LISTENING")) {
        const parts = line.trim().split(/\s+/);
        pid = parts[parts.length - 1];
        break;
      }
    }
  } else {
    try {
      pid = execSync("lsof -t -i:3000").toString().trim();
    } catch (e) {
      // lsof returns 1 if no process found
    }
  }

  if (pid) {
    pid = parseInt(pid, 10);
    if (!isNaN(pid) && pid !== process.pid) {
      console.log(`📡 [Cleanup] Found stale process on port 3000 (PID: ${pid}). Terminating...`);
      if (process.platform === "win32") {
        execSync(`taskkill /F /PID ${pid}`);
      } else {
        process.kill(pid, "SIGKILL");
      }
      console.log(`✅ [Cleanup] Stale process terminated.`);
    }
  } else {
    console.log("📡 [Cleanup] Port 3000 is clear.");
  }
} catch (error) {
  console.log("📡 [Cleanup] Note: Port 3000 check skipped.");
}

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
