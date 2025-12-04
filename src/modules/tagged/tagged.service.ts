import { FastifyInstance } from "fastify";
import { TaggedPost } from "./tagged.types";

/**
 * Service to fetch all tagged posts from the database.
 */
export async function getAllTaggedPosts(app: FastifyInstance): Promise<TaggedPost[]> {
  const rows = await app.transactions.tagged.getAll();

  // This assumes your database rows have a 'user' JSON string field
  return rows.map((row: any) => ({
    id: row.id.toString(),
    image: row.img_url,
    caption: row.caption,
    user: JSON.parse(row.user),
  }));
}