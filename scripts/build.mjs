// Build the site. If TinaCMS credentials are configured, also build the visual editor (/admin) first.
// Without credentials the editor is simply skipped and the site builds exactly as before.
import { spawnSync } from "node:child_process";

const run = (cmd, args) => {
  const r = spawnSync(cmd, args, { stdio: "inherit", shell: true });
  if (r.status !== 0) process.exit(r.status ?? 1);
};

const hasTina = Boolean(process.env.NEXT_PUBLIC_TINA_CLIENT_ID && process.env.TINA_TOKEN);

if (hasTina) {
  console.log("[build] Tina credentials found: building the visual editor (/admin)");
  run("npx", ["tinacms", "build", "--noTelemetry"]);
} else {
  console.log("[build] Tina credentials not set: skipping the visual editor, building the site only");
}
run("npx", ["next", "build"]);
