import { z } from "zod";

/**
 * Zod schema for the user who tagged you.
 */
export const userSchema = z.object({
  id: z.string(),
  username: z.string(),
  avatar: z.string().url(),
});

/**
 * Zod schema for a tagged post.
 */
export const taggedPostSchema = z.object({
  id: z.string(),
  image: z.string().url(),
  caption: z.string(),
  user: userSchema,
});

/**
 * TypeScript type inferred from the Zod schema.
 */
export type TaggedPost = z.infer<typeof taggedPostSchema>;