const { spawn, execSync } = require("child_process");
const path = require("path");
const net = require("net");

function isPortInUse(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.once("error", (err) => {
      if (err.code === "EADDRINUSE") {
        resolve(true);
      } else {
        resolve(false);
      }
    });
    server.once("listening", () => {
      server.close();
      resolve(false);
    });
    server.listen(port);
  });
}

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
    }
  } catch (error) {
    // Port clear skipped
  }
}

async function startDev() {
  clearPort(3000);

  const port5000InUse = await isPortInUse(5000);
  let backend = null;

  if (port5000InUse) {
    console.log("📡 Express backend server is already running on port 5000.");
  } else {
    const backendPath = path.resolve(__dirname, "../../server/server.js");
    console.log(`🚀 Starting Express backend server... (${backendPath})`);
    backend = spawn("node", [backendPath], {
      stdio: "inherit",
      shell: false,
    });

    backend.on("error", (err) => {
      console.error("❌ Backend server failed to start:", err.message);
    });
  }

  console.log("🚀 Starting Next.js development server on port 3000 (Webpack mode)...");
  const nextDev = spawn("node", ["node_modules/next/dist/bin/next", "dev", "--webpack"], {
    stdio: "inherit",
    shell: true,
  });

  nextDev.on("close", (code) => {
    if (backend) backend.kill();
    process.exit(code);
  });

  process.on("SIGINT", () => {
    if (backend) backend.kill();
    nextDev.kill();
    process.exit(0);
  });
}

startDev();

