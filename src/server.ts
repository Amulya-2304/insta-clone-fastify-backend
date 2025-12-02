console.log("✅ Fastify project is starting...");

import Fastify from "fastify";
import * as fs from "fs";

const fastify = Fastify({
  logger: true,
});

console.log("⚙️ Fastify instance created");

fastify.get("/", async function (request, reply) {
  return { hello: "world" };
});

const port = 3001;

const start = async () => {
  try {
    console.log("🚀 Attempting to start server...");
    await fastify.listen({ port, host: "0.0.0.0" }); // <---- Important for Mac
    console.log(`✅ Server is now listening at http://localhost:${port}`);
  } catch (err) {
    console.error("❌ Error while starting server:");
    console.error(err);
    fs.writeFileSync("server_error.log", String(err)); // just in case
    process.exit(1);
  }
};

start();

// Keeps process alive for 1 minute just in case
setTimeout(() => {
  console.log("⏳ Still alive after 60s");
}, 60000);
