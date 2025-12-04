import { FastifyInstance } from "fastify";
import { getAllTaggedPosts } from "./tagged.service";

/**
 * Registers the /tagged/grid route to fetch all tagged posts.
 */
export async function taggedRoutes(app: FastifyInstance) {
  app.get("/tagged/grid", async (request, reply) => {
    const taggedPosts = await getAllTaggedPosts(app);
    return reply.send(taggedPosts);
  });
}