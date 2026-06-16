const { spawn, execSync } = require("child_process");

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

// 2. Spawn Next.js development server
console.log("🚀 Starting Next.js development server...");
const nextDev = spawn("node", ["node_modules/next/dist/bin/next", "dev"], {
  stdio: "inherit",
  shell: true,
});

nextDev.on("close", (code) => {
  process.exit(code);
});
