console.log("✅ Hello from TSX");

// Force Node to flush output and wait
setTimeout(() => {
  process.exit(0);
}, 100);

import * as fs from "fs";

fs.writeFileSync("output.txt", "✅ Hello written to file!");
