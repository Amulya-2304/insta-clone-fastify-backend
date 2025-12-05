import Fastify from "fastify";
import { databasePlugin } from "./core/database/database.plugin";
import { postsRoutes } from "./modules/posts/posts.routes";
import { reelsRoutes } from "./modules/reels/reels.routes";
import { taggedRoutes } from "./modules/tagged/tagged.routes";
import fastifyStatic from '@fastify/static';
import multipart from "@fastify/multipart";
import path from "path";
import fs from "fs/promises";
import { randomUUID } from "crypto";

const fastify = Fastify({
  logger: true,
});

// Register plugins and routes
fastify.register(multipart);

fastify.register(databasePlugin);
fastify.register(postsRoutes);
fastify.register(reelsRoutes);
fastify.register(taggedRoutes);

// Serve static files (e.g. /uploads/image.png)
fastify.register(fastifyStatic, {
  root: path.join(process.cwd(), 'public/uploads'),
  prefix: '/uploads/',
});

// Default route
fastify.get("/", function (request, reply) {
  reply.send({ hello: "world" });
});

// Start server AFTER everything is registered
const port = 3000;
fastify.listen({ port }, function (err, address) {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }
});