 import type { Database } from "better-sqlite3";
import { CreatePostDto } from "src/modules/posts/posts.types";
import { Reel } from "src/modules/reels/reels.types";

/**
 * Factory function to create transaction helpers for posts, reels, and tagged.
 */
const createTransactionHelpers = (db: Database) => {
  // Posts
  const postStatements = {
    getPostById: db.prepare("SELECT * FROM posts WHERE id = ?"),
    getAllPosts: db.prepare("SELECT * FROM posts"),
    createPost: db.prepare(
      "INSERT INTO posts (img_url, caption) VALUES (@img_url, @caption) RETURNING *"
    ),
  };

  const posts = {
    getById: (id: number) => postStatements.getPostById.get(id),
    getAll: () => postStatements.getAllPosts.all(),
    create: (data: CreatePostDto) => postStatements.createPost.get(data),
  };

  // Reels
  const reelStatements = {
    getAllReels: db.prepare("SELECT * FROM reels"),
  };

  const reels = {
    getAll: (): Reel[] => reelStatements.getAllReels.all(),
  };

  // Tagged
  const tagged = {
    getAll: async () => {
      const rows = await db.all("SELECT * FROM tagged_posts");
      return rows;
    },
  };

  return {
    posts,
    reels,
    tagged, // ⬅️ Make sure to return it here
  };
};

export type TransactionHelpers = ReturnType<typeof createTransactionHelpers>;
export { createTransactionHelpers };